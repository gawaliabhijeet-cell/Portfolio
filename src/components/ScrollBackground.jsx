import { useEffect, useRef } from "react";

const FRAME_COUNT = 192;
const PRELOAD_CONCURRENCY = 10;
const DAMPING_SPEED = 14;
const MAX_DPR = 2;

function clamp(value, min, max) {
  return Math.min(Math.max(value, min), max);
}

function frameUrl(index) {
  const frameNumber = String(index + 1).padStart(4, "0");
  return `/frames/frame_${frameNumber}.png`;
}

function buildLoadOrder(total) {
  const order = [];
  const seen = new Uint8Array(total);
  const add = (idx) => {
    if (idx >= 0 && idx < total && !seen[idx]) {
      seen[idx] = 1;
      order.push(idx);
    }
  };

  add(0);
  add(total - 1);

  for (const step of [16, 8, 4, 2, 1]) {
    for (let i = 0; i < total; i += step) {
      add(i);
    }
  }

  return order;
}

async function decodeViaBitmap(url) {
  const response = await fetch(url);
  if (!response.ok) {
    throw new Error(`HTTP ${response.status} for ${url}`);
  }
  const blob = await response.blob();
  return createImageBitmap(blob);
}

function decodeViaImage(url) {
  return new Promise((resolve, reject) => {
    const img = new Image();
    img.decoding = "async";
    img.onload = async () => {
      try {
        if (typeof img.decode === "function") {
          await img.decode();
        }
      } catch {
        // Fallback if decode rejects on already-loaded image
      }
      resolve(img);
    };
    img.onerror = () => reject(new Error(`Failed to load ${url}`));
    img.src = url;
  });
}

export default function ScrollBackground({ heroRef }) {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d", { alpha: false });
    if (!ctx) return;

    const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    const frames = new Array(FRAME_COUNT).fill(null);
    const loadedFlags = new Uint8Array(FRAME_COUNT);

    let isDisposed = false;
    let targetFrame = 0;
    let currentFrame = 0;
    let targetDim = 0.06;
    let currentDim = 0.06;
    let lastDrawnIndex = -1;
    let lastAppliedDim = -1;
    let needsRedraw = true;
    let rafId = 0;
    let lastTimestamp = 0;
    let canvasWidth = 0;
    let canvasHeight = 0;

    function findNearestLoadedIndex(desiredIndex) {
      if (loadedFlags[desiredIndex]) return desiredIndex;

      for (let offset = 1; offset < FRAME_COUNT; offset++) {
        const forward = desiredIndex + offset;
        if (forward < FRAME_COUNT && loadedFlags[forward]) return forward;

        const backward = desiredIndex - offset;
        if (backward >= 0 && loadedFlags[backward]) return backward;
      }

      return -1;
    }

    function resizeCanvas() {
      const dpr = Math.min(window.devicePixelRatio || 1, MAX_DPR);
      const nextWidth = Math.max(1, Math.round(window.innerWidth * dpr));
      const nextHeight = Math.max(1, Math.round(window.innerHeight * dpr));

      if (nextWidth !== canvasWidth || nextHeight !== canvasHeight) {
        canvasWidth = nextWidth;
        canvasHeight = nextHeight;
        canvas.width = nextWidth;
        canvas.height = nextHeight;
        needsRedraw = true;
        scheduleTick();
      }
    }

    function drawCoverFrame(asset) {
      const sourceWidth = asset.width;
      const sourceHeight = asset.height;
      if (!sourceWidth || !sourceHeight || !canvasWidth || !canvasHeight) return;

      const scale = Math.max(canvasWidth / sourceWidth, canvasHeight / sourceHeight);
      const drawWidth = sourceWidth * scale;
      const drawHeight = sourceHeight * scale;
      const offsetX = (canvasWidth - drawWidth) * 0.5;
      const offsetY = (canvasHeight - drawHeight) * 0.42;

      ctx.fillStyle = "#0c0603";
      ctx.fillRect(0, 0, canvasWidth, canvasHeight);
      ctx.drawImage(asset, offsetX, offsetY, drawWidth, drawHeight);
    }

    function updateScrollTargets() {
      const maxScroll = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
      const scrollY = window.scrollY || window.pageYOffset || 0;
      const pageProgress = clamp(scrollY / maxScroll, 0, 1);

      targetFrame = pageProgress * (FRAME_COUNT - 1);

      const heroHeight = heroRef?.current?.offsetHeight || window.innerHeight * 1.5;
      const heroExit = Math.max(240, heroHeight - window.innerHeight * 0.55);
      const dimProgress = clamp((scrollY - heroExit * 0.45) / (heroExit * 0.85), 0, 1);
      targetDim = 0.06 + dimProgress * 0.78;
    }

    function tick(timestamp) {
      rafId = 0;
      if (isDisposed) return;

      if (!lastTimestamp) {
        lastTimestamp = timestamp;
      }
      const dt = Math.min((timestamp - lastTimestamp) / 1000, 0.05);
      lastTimestamp = timestamp;

      const frameDiff = targetFrame - currentFrame;
      const dimDiff = targetDim - currentDim;

      if (
        prefersReducedMotion.matches ||
        (Math.abs(frameDiff) < 0.005 && Math.abs(dimDiff) < 0.002)
      ) {
        currentFrame = targetFrame;
        currentDim = targetDim;
      } else {
        const alpha = 1 - Math.exp(-DAMPING_SPEED * dt);
        currentFrame += frameDiff * alpha;
        currentDim += dimDiff * alpha;
      }

      if (Math.abs(currentDim - lastAppliedDim) > 0.002) {
        document.documentElement.style.setProperty("--bg-dim", currentDim.toFixed(3));
        lastAppliedDim = currentDim;
      }

      const desiredIndex = clamp(Math.round(currentFrame), 0, FRAME_COUNT - 1);
      const renderIndex = findNearestLoadedIndex(desiredIndex);

      if (renderIndex !== -1 && (renderIndex !== lastDrawnIndex || needsRedraw)) {
        const asset = frames[renderIndex];
        if (asset) {
          drawCoverFrame(asset);
          lastDrawnIndex = renderIndex;
          needsRedraw = false;
        }
      }

      if (
        Math.abs(targetFrame - currentFrame) >= 0.005 ||
        Math.abs(targetDim - currentDim) >= 0.002
      ) {
        scheduleTick();
      } else {
        lastTimestamp = 0;
      }
    }

    function scheduleTick() {
      if (!rafId && !isDisposed) {
        rafId = window.requestAnimationFrame(tick);
      }
    }

    async function loadFrame(index) {
      if (loadedFlags[index] || isDisposed) return;
      const url = frameUrl(index);
      const canUseBitmap =
        typeof fetch === "function" &&
        typeof createImageBitmap === "function" &&
        window.location.protocol !== "file:";

      let asset;
      if (canUseBitmap) {
        try {
          asset = await decodeViaBitmap(url);
        } catch {
          asset = await decodeViaImage(url);
        }
      } else {
        asset = await decodeViaImage(url);
      }

      if (isDisposed) {
        if (asset && typeof asset.close === "function") asset.close();
        return;
      }

      frames[index] = asset;
      loadedFlags[index] = 1;

      if (index === 0 || Math.abs(index - Math.round(currentFrame)) <= 16) {
        needsRedraw = true;
        scheduleTick();
      }
    }

    async function preloadAllFrames() {
      const queue = buildLoadOrder(FRAME_COUNT);
      const firstIndex = queue.shift();
      if (firstIndex !== undefined) {
        try {
          await loadFrame(firstIndex);
        } catch (err) {
          console.error(err);
        }
      }

      let cursor = 0;
      const workerCount = Math.min(PRELOAD_CONCURRENCY, queue.length);
      const workers = Array.from({ length: workerCount }, async () => {
        while (cursor < queue.length && !isDisposed) {
          const idx = queue[cursor++];
          try {
            await loadFrame(idx);
          } catch (err) {
            console.error(err);
          }
        }
      });

      await Promise.all(workers);
    }

    const onScroll = () => {
      updateScrollTargets();
      scheduleTick();
    };

    const onResize = () => {
      resizeCanvas();
      updateScrollTargets();
      scheduleTick();
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onResize);

    resizeCanvas();
    updateScrollTargets();
    currentFrame = targetFrame;
    currentDim = targetDim;
    scheduleTick();
    preloadAllFrames();

    return () => {
      isDisposed = true;
      if (rafId) window.cancelAnimationFrame(rafId);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onResize);
      frames.forEach((asset) => {
        if (asset && typeof asset.close === "function") {
          asset.close();
        }
      });
    };
  }, [heroRef]);

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden bg-[#0c0603]"
    >
      <canvas ref={canvasRef} className="block h-full w-full" />
      <div
        className="absolute inset-0 transition-colors duration-75"
        style={{
          background:
            "radial-gradient(circle at 50% 22%, rgba(235, 94, 30, 0.14), transparent 58%), rgba(12, 6, 3, var(--bg-dim))",
        }}
      />
      <div
        className="absolute inset-0"
        style={{
          background:
            "linear-gradient(180deg, rgba(12, 6, 3, 0.45) 0%, transparent 18%, transparent 56%, rgba(12, 6, 3, 0.92) 100%), radial-gradient(ellipse at center, transparent 54%, rgba(12, 6, 3, 0.58) 100%)",
        }}
      />
    </div>
  );
}
