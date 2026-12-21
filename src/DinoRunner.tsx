import { useEffect, useRef, useState } from "react";
import { Pause, Play, RotateCcw } from "lucide-react";

type Mode = "demo" | "playing" | "over";
const storageKey = "rasadhi.runner.best.v1";

// Pixel contour based on the supplied portfolio screenshot. The feet move independently.
const body =
  "M12 0H19V1H20V5H16V6H18V7H14V9H13V10H15V12H14V11H13V13H12V14H11V15H10V16H8V17H4V16H3V15H2V14H1V13H0V8H1V10H2V11H3V12H5V11H6V10H7V9H9V8H10V2H11V1H12Z";
const bug = [
  "0100010",
  "0011100",
  "1011101",
  "0111110",
  "1101011",
  "0111110",
  "1011101",
];

export function DinoRunner() {
  const canvas = useRef<HTMLCanvasElement>(null);
  const control = useRef<(action: "jump" | "pause") => void>(() => {});
  const [mode, setMode] = useState<Mode>("demo");
  const [paused, setPaused] = useState(false);
  const [score, setScore] = useState(0);
  const [best, setBest] = useState(0);

  useEffect(() => {
    const el = canvas.current!;
    const ctx = el.getContext("2d")!;
    const shape = new Path2D(body);
    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    let stopped = motion.matches,
      visible = false,
      frame = 0,
      last = 0;
    let state: Mode = "demo",
      points = 0,
      record = 0,
      distance = 0,
      x = 465,
      jump = -1,
      cleared = false;
    try {
      record = Number(localStorage.getItem(storageKey)) || 0;
    } catch {}
    setBest(record);
    setPaused(stopped);
    const speed = () => 215 + Math.min(125, points * 8);
    const height = () =>
      jump < 0 ? 0 : Math.max(0, 520 * jump - 540 * jump * jump);
    function draw() {
      ctx.clearRect(0, 0, 480, 260);
      ctx.fillStyle = "#000";
      const rect = (a: number, b: number, w: number, h: number) =>
        ctx.fillRect(Math.round(a), Math.round(b), w, h);
      ctx.globalAlpha = 0.38;
      rect(0, 229, 480, 2);
      for (let i = 0; i < 26; i++)
        rect(
          ((((i * 47 - distance) % 510) + 510) % 510) - 15,
          236 + ((i * 7) % 13),
          3 + (i % 8),
          2,
        );
      ctx.globalAlpha = 0.2;
      for (let i = 0; i < 4; i++) {
        const a = ((((i * 157 - distance * 0.16) % 560) + 560) % 560) - 44,
          b = 27 + i * 37;
        rect(a, b, 26, 2);
        rect(a + 9, b - 5, 11, 5);
        rect(a + 28, b, 6, 2);
      }
      ctx.globalAlpha = 1;
      const running = jump < 0 && state !== "over";
      const stride = Math.floor(distance / 23) % 2;
      ctx.save();
      ctx.translate(
        43,
        129 - Math.round(height()) + (running && stride ? 1 : 0),
      );
      ctx.scale(5, 5);
      ctx.fill(shape);
      ctx.clearRect(13, 2, 1, 1);
      // Two alternating weight-bearing poses and a tucked airborne pose.
      for (let i = 0; i < 2; i++) {
        const a = i ? 8 : 4,
          tucked = jump >= 0 || (running && stride === i);
        rect(a, 16, 2, tucked ? 2 : 3);
        rect(a + (tucked ? -1 : 0), tucked ? 18 : 19, 3, 1);
      }
      ctx.restore();
      bug.forEach((row, j) =>
        [...row].forEach((pixel, i) => {
          if (pixel === "1") rect(x + i * 5, 194 + j * 5, 5, 5);
        }),
      );
    }
    function advance(dt: number) {
      const v = speed();
      distance += v * dt;
      x -= v * dt;
      if (state === "demo" && jump < 0 && !cleared && x < 74 + v * 0.48)
        jump = 0;
      if (jump >= 0) {
        jump += dt;
        if (jump >= 0.96) jump = -1;
      }
      if (state === "playing" && x < 111 && x + 35 > 63 && height() < 32) {
        state = "over";
        setMode(state);
        return;
      }
      if (!cleared && x + 35 < 63) {
        cleared = true;
        if (state === "playing") {
          points++;
          setScore(points);
          if (points > record) {
            record = points;
            setBest(record);
            try {
              localStorage.setItem(storageKey, String(record));
            } catch {}
          }
        }
      }
      if (x < -36) {
        x = 495 + Math.random() * 115;
        cleared = false;
      }
    }
    function tick(now: number) {
      const dt = last ? Math.min((now - last) / 1000, 0.05) : 0;
      last = now;
      advance(dt);
      draw();
      if (state !== "over") frame = requestAnimationFrame(tick);
    }
    function sync() {
      cancelAnimationFrame(frame);
      last = 0;
      draw();
      if (visible && !document.hidden && !stopped && state !== "over")
        frame = requestAnimationFrame(tick);
    }
    control.current = (action) => {
      if (action === "pause") {
        if (state === "over") return;
        stopped = !stopped;
      } else {
        if (state !== "playing") {
          state = "playing";
          setMode(state);
          points = 0;
          setScore(0);
          x = 465;
          cleared = false;
          jump = -1;
        }
        stopped = false;
        if (jump < 0) jump = 0;
      }
      setPaused(stopped);
      sync();
    };
    function key(e: KeyboardEvent) {
      if (
        !visible ||
        e.defaultPrevented ||
        e.altKey ||
        e.ctrlKey ||
        e.metaKey ||
        !["Space", "ArrowUp"].includes(e.code)
      )
        return;
      const target = e.target as HTMLElement;
      if (
        target.isContentEditable ||
        target.closest("input,textarea,select,a,button:not([data-runner])") ||
        document.querySelector(
          '[aria-controls="mobile-nav"][aria-expanded="true"]',
        )
      )
        return;
      e.preventDefault();
      if (!e.repeat) control.current("jump");
    }
    function reduce() {
      if (motion.matches) {
        stopped = true;
        setPaused(true);
        sync();
      }
    }
    const observer = new IntersectionObserver(
      ([entry]) => {
        visible = entry.intersectionRatio >= 0.6;
        sync();
      },
      { threshold: [0, 0.6] },
    );
    observer.observe(el);
    document.addEventListener("visibilitychange", sync);
    window.addEventListener("keydown", key);
    motion.addEventListener("change", reduce);
    sync();
    return () => {
      cancelAnimationFrame(frame);
      observer.disconnect();
      document.removeEventListener("visibilitychange", sync);
      window.removeEventListener("keydown", key);
      motion.removeEventListener("change", reduce);
    };
  }, []);
  const over = mode === "over";
  return (
    <div
      className="relative w-full max-w-96 self-center lg:w-[44%] lg:max-w-none"
      role="group"
      aria-label="Dinosaur runner"
    >
      <div className="relative z-10 flex h-10 items-center justify-between font-mono text-xs tracking-widest text-muted-foreground">
        <span>
          {mode === "demo" ? "" : "SCORE " + String(score).padStart(3, "0")}
          {best > 0 && "  BEST " + String(best).padStart(3, "0")}
        </span>
        {!over && (
          <button
            type="button"
            aria-label={paused ? "Resume runner" : "Pause runner"}
            className="p-3 hover:text-foreground"
            onClick={() => control.current("pause")}
          >
            {paused ? <Play size={16} /> : <Pause size={16} />}
          </button>
        )}
      </div>
      <button
        type="button"
        data-runner=""
        aria-label={
          over
            ? "Restart dinosaur runner"
            : "Jump over the bugs. Press Space, Arrow Up or tap."
        }
        className="block w-full touch-manipulation rounded-lg focus-visible:outline-2"
        onClick={() => control.current("jump")}
      >
        <canvas
          ref={canvas}
          width={480}
          height={260}
          aria-hidden="true"
          className="block w-full dark:invert"
          style={{ imageRendering: "pixelated" }}
        />
        <span
          aria-live="polite"
          className="inline-flex items-center gap-2 py-2 font-mono text-[11px] tracking-widest uppercase text-muted-foreground"
        >
          {over ? (
            <>
              <RotateCcw size={13} /> Game over · Play again
            </>
          ) : paused ? (
            "Paused · Tap to play"
          ) : (
            <>
              <span className="hidden sm:inline">Space or click to jump</span>
              <span className="sm:hidden">Tap to jump</span>
            </>
          )}
        </span>
      </button>
    </div>
  );
}
