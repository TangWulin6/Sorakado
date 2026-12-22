const FIREFLIES = [
  { left: 6, top: 78, size: 5, delay: 0, duration: 16, drift: 30 },
  { left: 14, top: 30, size: 3, delay: 4, duration: 20, drift: -24 },
  { left: 22, top: 60, size: 4, delay: 7, duration: 15, drift: 36 },
  { left: 35, top: 86, size: 6, delay: 2, duration: 18, drift: -30 },
  { left: 46, top: 22, size: 3, delay: 9, duration: 17, drift: 28 },
  { left: 58, top: 70, size: 5, delay: 5, duration: 14, drift: -34 },
  { left: 69, top: 40, size: 4, delay: 1, duration: 19, drift: 26 },
  { left: 78, top: 82, size: 3, delay: 6, duration: 16, drift: -22 },
  { left: 88, top: 28, size: 5, delay: 3, duration: 15, drift: 32 },
  { left: 94, top: 62, size: 4, delay: 8, duration: 18, drift: -28 },
];

/** 夜色里的萤火（纯 CSS 动画） */
export function Fireflies() {
  return (
    <div aria-hidden className="pointer-events-none absolute inset-0 overflow-hidden opacity-55">
      {FIREFLIES.map((fly, i) => (
        <span
          key={i}
          className="animate-drift absolute rounded-full bg-sun-300 shadow-[0_0_14px_5px_rgba(255,204,122,0.55)]"
          style={
            {
              left: `${fly.left}%`,
              top: `${fly.top}%`,
              width: `${fly.size}px`,
              height: `${fly.size}px`,
              "--drift-delay": `${fly.delay}s`,
              "--drift-duration": `${fly.duration}s`,
              "--drift-x": `${fly.drift}px`,
            } as React.CSSProperties
          }
        />
      ))}
    </div>
  );
}
