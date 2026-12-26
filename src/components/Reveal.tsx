"use client";

import { useEffect, useRef, useState } from "react";

const W = 1200;
const H = 800;

type Point = [number, number];

/** Erase a soft-edged stroke from the photo, showing the picture beneath the canvas. */
function wipe(ctx: CanvasRenderingContext2D, from: Point, to: Point) {
  const r = W * 0.09;
  ctx.globalCompositeOperation = "destination-out";
  const steps = Math.max(1, Math.ceil(Math.hypot(to[0] - from[0], to[1] - from[1]) / (r / 4)));
  for (let i = 1; i <= steps; i++) {
    const x = from[0] + ((to[0] - from[0]) * i) / steps;
    const y = from[1] + ((to[1] - from[1]) * i) / steps;
    const g = ctx.createRadialGradient(x, y, r * 0.4, x, y, r);
    g.addColorStop(0, "rgba(0,0,0,1)");
    g.addColorStop(1, "rgba(0,0,0,0)");
    ctx.fillStyle = g;
    ctx.fillRect(x - r, y - r, r * 2, r * 2);
  }
}

/** The path of the opening stroke, which shows visitors that the photo can be wiped. */
const demo = (t: number): Point => [W * (0.04 + 0.86 * t), H * (0.37 - 0.03 * Math.sin(t * Math.PI))];

/**
 * A photo with a real message hidden in it by the Hide In Hue engine. Dragging wipes the photo
 * away to show which pixels were changed. See docs/images.md for how the pair was made.
 */
export function Reveal() {
  const canvas = useRef<HTMLCanvasElement>(null);
  const photo = useRef<HTMLImageElement>(null);
  const last = useRef<Point | null>(null);
  const frame = useRef(0);
  const [ready, setReady] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const img = photo.current;
    const ctx = canvas.current?.getContext("2d");
    if (!img || !ctx) return;
    let live = true;
    img
      .decode()
      .then(() => {
        if (!live) return;
        ctx.globalCompositeOperation = "source-over";
        ctx.drawImage(img, 0, 0, W, H);
        setReady(true);
        const still = matchMedia("(prefers-reduced-motion: reduce)").matches;
        const start = performance.now() + (still ? 0 : 500);
        let prev = demo(0);
        const step = (now: number) => {
          const t = still ? 1 : Math.min(1, Math.max(0, (now - start) / 1400));
          if (still) for (let i = 0; i < 20; i++) wipe(ctx, demo(i / 20), demo((i + 1) / 20));
          else if (t > 0) wipe(ctx, prev, demo(t));
          prev = demo(t);
          if (t < 1) frame.current = requestAnimationFrame(step);
        };
        frame.current = requestAnimationFrame(step);
      })
      .catch(() => {
        // The plain photo stays in place if it can't be decoded for the canvas.
      });
    return () => {
      live = false;
      cancelAnimationFrame(frame.current);
    };
  }, []);

  const at = (e: React.PointerEvent<HTMLCanvasElement>): Point => {
    const b = e.currentTarget.getBoundingClientRect();
    return [((e.clientX - b.left) / b.width) * W, ((e.clientY - b.top) / b.height) * H];
  };

  const toggle = () => {
    const ctx = canvas.current?.getContext("2d");
    if (!ctx || !photo.current) return;
    cancelAnimationFrame(frame.current);
    if (open) {
      ctx.globalCompositeOperation = "source-over";
      ctx.drawImage(photo.current, 0, 0, W, H);
    } else {
      ctx.clearRect(0, 0, W, H);
    }
    setOpen(!open);
  };

  return (
    <figure>
      <div
        className="relative aspect-[3/2] overflow-hidden rounded-sm bg-black bg-cover"
        style={ready ? { backgroundImage: "url(/work/hero-hidden.webp)" } : undefined}
      >
        {/* eslint-disable-next-line @next/next/no-img-element -- drawn onto the canvas */}
        <img
          ref={photo}
          src="/work/hero-photo.webp"
          alt="A cup of espresso on a red saucer. Hidden in its pixels: “I'm available for full-time and freelance work.”"
          width={W}
          height={H}
          fetchPriority="high"
          className={`absolute inset-0 h-full w-full ${ready ? "opacity-0" : ""}`}
        />
        <canvas
          ref={canvas}
          width={W}
          height={H}
          aria-hidden="true"
          className="absolute inset-0 h-full w-full cursor-crosshair touch-pan-y"
          onPointerDown={(e) => {
            e.currentTarget.setPointerCapture(e.pointerId);
            cancelAnimationFrame(frame.current);
            last.current = at(e);
          }}
          onPointerMove={(e) => {
            const ctx = e.currentTarget.getContext("2d");
            if (!last.current || !ctx) return;
            const p = at(e);
            wipe(ctx, last.current, p);
            last.current = p;
          }}
          onPointerUp={() => (last.current = null)}
          onPointerCancel={() => (last.current = null)}
        />
      </div>
      <figcaption className="mt-4 flex flex-col gap-2 text-on-surface-variant">
        <p className="text-on-surface">
          There&apos;s a message in this photo. Drag across it, or{" "}
          <button type="button" onClick={toggle} className="link">
            {open ? "cover it again" : "show the message"}
          </button>
          .
        </p>
        <p className="text-sm leading-relaxed">
          It&apos;s really in there, put there by my app Hide In Hue. To check,{" "}
          <a href="/work/hidden-message.png" download className="underline underline-offset-4 hover:text-on-surface">
            download the photo
          </a>{" "}
          and{" "}
          <a
            href="https://hideinhue.onrender.com/local/open"
            target="_blank"
            rel="noreferrer"
            className="underline underline-offset-4 hover:text-on-surface"
          >
            open it here
          </a>{" "}
          with the passphrase <strong className="text-on-surface">hire-abhay</strong>.
        </p>
      </figcaption>
    </figure>
  );
}
