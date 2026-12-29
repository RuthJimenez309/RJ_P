"use client";

import { useEffect, useRef, useState, type PointerEvent } from "react";

const WIDTH = 1200;
const HEIGHT = 680;
const PAPER = "#fffaf4";
const inks = [
  { name: "Rosa", value: "#e4718a" },
  { name: "Naranja", value: "#ec980f" },
  { name: "Turquesa", value: "#2fb9af" },
  { name: "Negro", value: "#231d1b" },
  { name: "Borrador", value: PAPER },
];

export function Sketchpad() {
  const canvas = useRef<HTMLCanvasElement>(null);
  const last = useRef<{ x: number; y: number } | null>(null);
  const undo = useRef<ImageData[]>([]);
  const [ink, setInk] = useState(inks[0].value);
  const [size, setSize] = useState(14);
  const [mirror, setMirror] = useState(true);
  const [steps, setSteps] = useState(0);

  const context = () => canvas.current!.getContext("2d", { willReadFrequently: true })!;

  const line = (a: { x: number; y: number }, b: { x: number; y: number }, color: string, width: number, both: boolean) => {
    const c = context();
    c.strokeStyle = color;
    c.lineWidth = width;
    c.lineCap = "round";
    const draw = (x1: number, x2: number) => {
      c.beginPath();
      c.moveTo(x1, a.y);
      c.lineTo(x2, b.y);
      c.stroke();
    };
    draw(a.x, b.x);
    if (both) draw(WIDTH - a.x, WIDTH - b.x);
  };

  const wipe = () => {
    const c = context();
    c.fillStyle = PAPER;
    c.fillRect(0, 0, WIDTH, HEIGHT);
  };

  useEffect(wipe, []);

  const point = (event: PointerEvent) => {
    const box = canvas.current!.getBoundingClientRect();
    return { x: ((event.clientX - box.left) / box.width) * WIDTH, y: ((event.clientY - box.top) / box.height) * HEIGHT };
  };

  const save = () => {
    undo.current = [...undo.current.slice(-14), context().getImageData(0, 0, WIDTH, HEIGHT)];
    setSteps(undo.current.length);
  };

  const down = (event: PointerEvent) => {
    if (event.button !== 0) return;
    canvas.current!.setPointerCapture(event.pointerId);
    save();
    last.current = point(event);
    line(last.current, last.current, ink, size, mirror);
  };

  const move = (event: PointerEvent) => {
    if (!last.current) return;
    const now = point(event);
    line(last.current, now, ink, size, mirror);
    last.current = now;
  };

  const stop = () => {
    last.current = null;
  };

  const goBack = () => {
    const image = undo.current.pop();
    if (image) context().putImageData(image, 0, 0);
    setSteps(undo.current.length);
  };

  const download = () => {
    const link = document.createElement("a");
    link.href = canvas.current!.toDataURL("image/png");
    link.download = "mi-dibujo.png";
    link.click();
  };

  return (
    <section className="sketch" aria-label="Lienzo para dibujar">
      <div className="sketch-tools">
        <div className="inks" role="group" aria-label="Color">
          {inks.map((i) => (
            <button key={i.name} type="button" className="ink" style={{ background: i.value }} aria-label={i.name} title={i.name} aria-pressed={ink === i.value} onClick={() => setInk(i.value)} />
          ))}
        </div>
        <label htmlFor="size">Grosor <input id="size" type="range" min={3} max={60} value={size} onChange={(e) => setSize(Number(e.target.value))} /></label>
        <label htmlFor="mirror"><input id="mirror" type="checkbox" checked={mirror} onChange={(e) => setMirror(e.target.checked)} /> Espejo</label>
        <button type="button" className="button" disabled={steps === 0} onClick={goBack}>Deshacer</button>
        <button type="button" className="button" onClick={() => { save(); wipe(); }}>Limpiar</button>
        <button type="button" className="button" onClick={download}>Descargar</button>
      </div>
      <canvas ref={canvas} width={WIDTH} height={HEIGHT} onPointerDown={down} onPointerMove={move} onPointerUp={stop} onPointerCancel={stop} />
    </section>
  );
}
