import { Button } from './ui/button';
import { useEffect, useRef } from "react";

// Native canvas pad: emits a PNG data URL after each stroke, "" when cleared.
export function SignaturePad({ onChange, label }: { onChange: (value: string) => void; label: string }) {
  const ref = useRef<HTMLCanvasElement>(null);
  const drawing = useRef(false);
  const dirty = useRef(false);

  useEffect(() => {
    const c = ref.current;
    const ctx = c?.getContext("2d");
    if (!c || !ctx) return;
    c.width = 600; c.height = 200;
    ctx.lineWidth = 3; ctx.lineCap = "round"; ctx.lineJoin = "round"; ctx.strokeStyle = getComputedStyle(c).color;
  }, []);

  const point = (e: React.PointerEvent<HTMLCanvasElement>) => {
    const c = e.currentTarget, r = c.getBoundingClientRect();
    return { x: ((e.clientX - r.left) / r.width) * c.width, y: ((e.clientY - r.top) / r.height) * c.height };
  };
  const start = (e: React.PointerEvent<HTMLCanvasElement>) => {
    const ctx = e.currentTarget.getContext("2d"); if (!ctx) return;
    e.currentTarget.setPointerCapture(e.pointerId);
    drawing.current = true;
    const p = point(e); ctx.beginPath(); ctx.moveTo(p.x, p.y); ctx.lineTo(p.x + 0.1, p.y + 0.1); ctx.stroke();
  };
  const move = (e: React.PointerEvent<HTMLCanvasElement>) => {
    if (!drawing.current) return;
    const ctx = e.currentTarget.getContext("2d"); if (!ctx) return;
    const p = point(e); ctx.lineTo(p.x, p.y); ctx.stroke(); dirty.current = true;
  };
  const end = () => {
    if (!drawing.current) return;
    drawing.current = false;
    if (dirty.current && ref.current) onChange(ref.current.toDataURL("image/png"));
  };
  const clear = () => {
    const c = ref.current; c?.getContext("2d")?.clearRect(0, 0, c.width, c.height);
    dirty.current = false; onChange("");
  };

  return (
    <div className="grid gap-1">
      <canvas ref={ref} aria-label={label} className="h-40 w-full touch-none rounded-md border border-input bg-background" onPointerDown={start} onPointerMove={move} onPointerUp={end} onPointerLeave={end} />
      <Button variant="link" type="button" className="justify-self-start" onClick={clear}>Effacer et recommencer</Button>
    </div>
  );
}
