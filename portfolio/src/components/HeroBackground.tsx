import { useEffect, useRef } from "react";
import { motion } from "framer-motion";
import { useTheme } from "../hooks";

type RGB = [number, number, number];

const SPACING = 26;
const MOUSE_RADIUS = 170;
const RIPPLE_SPEED = 420;
const RIPPLE_LIFETIME = 2.2;

const readBrandPalette = (): RGB[] => {
  const styles = getComputedStyle(document.body);
  const read = (name: string) =>
    styles.getPropertyValue(name).split(",").map((n) => Number(n.trim()) || 0) as RGB;
  const brand = read("--hero-rgb");
  return [brand, read("--hero-2-rgb"), read("--hero-3-rgb"), brand];
};

const samplePalette = (palette: RGB[], value: number): RGB => {
  const v = ((value % 1) + 1) % 1;
  const scaled = v * (palette.length - 1);
  const i = Math.floor(scaled);
  const f = scaled - i;
  const a = palette[i];
  const b = palette[i + 1];
  return [
    a[0] + (b[0] - a[0]) * f,
    a[1] + (b[1] - a[1]) * f,
    a[2] + (b[2] - a[2]) * f,
  ];
};

const HeroBackground = () => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const { theme } = useTheme();
  const isDark = theme === "dark";

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !ctx) return;

    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const baseAlpha = isDark ? 0.45 : 0.35;

    let width = 0;
    let height = 0;
    let frame = 0;
    let visible = true;
    const start = performance.now();
    const mouse = { x: -9999, y: -9999, strength: 0, target: 0 };
    const ripples: { x: number; y: number; born: number }[] = [];
    let palette = readBrandPalette();

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = rect.width;
      height = rect.height;
      canvas.width = width * dpr;
      canvas.height = height * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    const draw = (now: number) => {
      const t = (now - start) / 1000;
      ctx.clearRect(0, 0, width, height);

      mouse.strength += (mouse.target - mouse.strength) * 0.08;

      for (let i = ripples.length - 1; i >= 0; i--) {
        if (t - ripples[i].born > RIPPLE_LIFETIME) ripples.splice(i, 1);
      }

      const cols = Math.ceil(width / SPACING) + 1;
      const rows = Math.ceil(height / SPACING) + 1;
      const offsetX = (width - (cols - 1) * SPACING) / 2;
      const offsetY = (height - (rows - 1) * SPACING) / 2;

      for (let r = 0; r < rows; r++) {
        for (let c = 0; c < cols; c++) {
          const bx = offsetX + c * SPACING;
          const by = offsetY + r * SPACING;

          const wave =
            Math.sin(bx * 0.011 + t * 0.7) * Math.cos(by * 0.014 - t * 0.5) +
            0.6 * Math.sin((bx + by) * 0.007 - t * 0.9);

          let x = bx;
          let y = by + wave * 7;
          let boost = 0;

          const dx = x - mouse.x;
          const dy = y - mouse.y;
          const dist = Math.hypot(dx, dy);
          if (dist < MOUSE_RADIUS && mouse.strength > 0.01) {
            const k = (1 - dist / MOUSE_RADIUS) ** 2 * mouse.strength;
            const push = k * 14;
            x += (dx / (dist || 1)) * push;
            y += (dy / (dist || 1)) * push;
            boost += k;
          }

          for (const ripple of ripples) {
            const age = t - ripple.born;
            const radius = age * RIPPLE_SPEED;
            const d = Math.hypot(bx - ripple.x, by - ripple.y);
            const band = 1 - Math.abs(d - radius) / 40;
            if (band > 0) boost += band * (1 - age / RIPPLE_LIFETIME);
          }

          const intensity = (wave + 1.6) / 3.2;
          const [red, green, blue] = samplePalette(palette, bx / width * 0.8 + wave * 0.12 + t * 0.04);
          const alpha = Math.min(baseAlpha * (0.35 + intensity) + boost * 0.75, 1);
          const size = 0.7 + intensity * 1.1 + boost * 2.2;

          ctx.fillStyle = `rgba(${red | 0}, ${green | 0}, ${blue | 0}, ${alpha})`;
          ctx.beginPath();
          ctx.arc(x, y, size, 0, Math.PI * 2);
          ctx.fill();
        }
      }
    };

    const loop = (now: number) => {
      draw(now);
      if (visible && !document.hidden) frame = requestAnimationFrame(loop);
    };

    const startLoop = () => {
      cancelAnimationFrame(frame);
      if (reduceMotion) draw(start);
      else frame = requestAnimationFrame(loop);
    };

    const onPointerMove = (event: PointerEvent) => {
      const rect = canvas.getBoundingClientRect();
      mouse.x = event.clientX - rect.left;
      mouse.y = event.clientY - rect.top;
      mouse.target = mouse.y >= 0 && mouse.y <= rect.height ? 1 : 0;
    };

    const onPointerLeave = () => {
      mouse.target = 0;
    };

    const onPointerDown = (event: PointerEvent) => {
      if (reduceMotion) return;
      const rect = canvas.getBoundingClientRect();
      const y = event.clientY - rect.top;
      if (y < 0 || y > rect.height) return;
      ripples.push({ x: event.clientX - rect.left, y, born: (performance.now() - start) / 1000 });
    };

    const onVisibility = () => {
      if (!document.hidden && visible) startLoop();
    };

    const resizeObserver = new ResizeObserver(() => {
      resize();
      if (reduceMotion) draw(start);
    });
    resizeObserver.observe(canvas);

    const intersectionObserver = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      if (visible) startLoop();
    });
    intersectionObserver.observe(canvas);

    const themeObserver = new MutationObserver(() => {
      palette = readBrandPalette();
      if (reduceMotion) draw(start);
    });
    themeObserver.observe(document.body, { attributes: true, attributeFilter: ["class", "style"] });

    window.addEventListener("pointermove", onPointerMove);
    window.addEventListener("pointerdown", onPointerDown);
    document.addEventListener("pointerleave", onPointerLeave);
    document.addEventListener("visibilitychange", onVisibility);

    resize();
    startLoop();

    return () => {
      cancelAnimationFrame(frame);
      resizeObserver.disconnect();
      intersectionObserver.disconnect();
      themeObserver.disconnect();
      window.removeEventListener("pointermove", onPointerMove);
      window.removeEventListener("pointerdown", onPointerDown);
      document.removeEventListener("pointerleave", onPointerLeave);
      document.removeEventListener("visibilitychange", onVisibility);
    };
  }, [isDark]);

  return (
    <div
      aria-hidden
      className="pointer-events-none absolute inset-y-0 left-1/2 -z-10 w-screen -translate-x-1/2 overflow-hidden"
    >
      <motion.div
        className="absolute -top-32 -left-24 size-[28rem] rounded-full bg-hero/20 blur-3xl"
        animate={{ x: [0, 80, -20, 0], y: [0, 40, 90, 0], scale: [1, 1.15, 0.95, 1] }}
        transition={{ duration: 22, repeat: Infinity, ease: "easeInOut" }}
      />
      <motion.div
        className={`absolute -right-24 bottom-0 size-[32rem] rounded-full blur-3xl ${isDark ? "bg-hero-3/15" : "bg-hero-3/20"}`}
        animate={{ x: [0, -90, 30, 0], y: [0, -60, -10, 0], scale: [1, 0.9, 1.1, 1] }}
        transition={{ duration: 26, repeat: Infinity, ease: "easeInOut" }}
      />
      <canvas
        ref={canvasRef}
        className="absolute inset-0 size-full [mask-image:radial-gradient(ellipse_75%_70%_at_50%_45%,black_30%,transparent_100%)]"
      />
      <div className="absolute inset-x-0 bottom-0 h-32 bg-linear-to-b from-transparent to-background" />
    </div>
  );
};

export default HeroBackground;
