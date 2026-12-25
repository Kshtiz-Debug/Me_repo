import { useCallback, useEffect, useRef } from "react";

/**
 * Pointer-driven 3D tilt. Returns handlers to spread on the element and a style
 * object carrying rotation + spotlight position as CSS variables.
 */
export function useTilt(max = 7) {
  const ref = useRef<HTMLDivElement | null>(null);
  const frame = useRef<number | null>(null);

  useEffect(() => () => {
    if (frame.current !== null) cancelAnimationFrame(frame.current);
  }, []);

  const onPointerMove = useCallback(
    (event: React.PointerEvent<HTMLDivElement>) => {
      const el = ref.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      const px = (event.clientX - rect.left) / rect.width;
      const py = (event.clientY - rect.top) / rect.height;
      if (frame.current !== null) cancelAnimationFrame(frame.current);
      frame.current = requestAnimationFrame(() => {
        el.style.setProperty("--tilt-rx", `${(0.5 - py) * max * 2}deg`);
        el.style.setProperty("--tilt-ry", `${(px - 0.5) * max * 2}deg`);
        el.style.setProperty("--spot-x", `${px * 100}%`);
        el.style.setProperty("--spot-y", `${py * 100}%`);
      });
    },
    [max],
  );

  const onPointerLeave = useCallback(() => {
    const el = ref.current;
    if (!el) return;
    el.style.setProperty("--tilt-rx", "0deg");
    el.style.setProperty("--tilt-ry", "0deg");
    el.style.setProperty("--spot-x", "50%");
    el.style.setProperty("--spot-y", "50%");
  }, []);

  return {
    ref,
    handlers: { onPointerMove, onPointerLeave },
    style: {
      "--tilt-rx": "0deg",
      "--tilt-ry": "0deg",
      "--spot-x": "50%",
      "--spot-y": "50%",
    } as React.CSSProperties,
  };
}
