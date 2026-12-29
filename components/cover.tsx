"use client";

import Link from "next/link";
import { useEffect, useRef, useState, type CSSProperties, type PointerEvent } from "react";
import boxes from "@/lib/cover-boxes.json";
import { rooms, type Room } from "@/lib/rooms";
import { readVisited } from "@/lib/visited";
import { Waves } from "./waves";

type PieceName = keyof typeof boxes;

// Positions are percentages of the 324x535 cover picture.
const place = (name: PieceName): CSSProperties => {
  const b = boxes[name];
  return { left: `${(b.x / 324) * 100}%`, top: `${(b.y / 535) * 100}%`, width: `${(b.w / 324) * 100}%` };
};

const tagSlugs = ["experiencia", "sobre-mi", "habilidades", "contacto"];

function Layer({ name, className = "" }: { name: PieceName; className?: string }) {
  return <img className={`layer ${className}`} src={`/cover/${name}.webp`} alt="" style={place(name)} draggable={false} />;
}

function PieceLink({ room, piece }: { room: Room; piece: PieceName }) {
  return (
    <Link href={`/${room.slug}`} className={`piece piece-${piece}`} style={place(piece)}>
      <img src={`/cover/${piece}.webp`} alt="" draggable={false} />
      <span className="label">{room.title}</span>
    </Link>
  );
}

export function Cover() {
  const stage = useRef<HTMLDivElement>(null);
  const [open, setOpen] = useState(true);
  const [touched, setTouched] = useState(false);
  const [hints, setHints] = useState(false);
  const [popped, setPopped] = useState(false);
  const [visited, setVisited] = useState(0);

  useEffect(() => {
    const seen = readVisited();
    setVisited(rooms.filter((r) => seen.includes(r.slug)).length);
  }, []);

  useEffect(() => {
    if (!popped) return;
    const timer = setTimeout(() => setPopped(false), 1600);
    return () => clearTimeout(timer);
  }, [popped]);

  const toggleLid = () => {
    setTouched(true);
    setOpen((value) => !value);
  };

  const look = (event: PointerEvent) => {
    if (event.pointerType !== "mouse") return;
    const { innerWidth, innerHeight } = window;
    stage.current?.style.setProperty("--mx", (event.clientX / innerWidth - 0.5).toFixed(3));
    stage.current?.style.setProperty("--my", (event.clientY / innerHeight - 0.5).toFixed(3));
  };

  const byPiece = (piece: PieceName) => rooms.find((r) => r.piece === piece)!;

  return (
    <main className="cover" onPointerMove={look}>
      <Waves />
      <div className="intro">
        <h1>Ruth Ayala</h1>
        <p className="lead">Ingeniera en Sistemas apasionada por la ciberseguridad. También fotógrafa y artista. Aprendo algo nuevo cada día.</p>
        <p className="how">Cada objeto de esta cabeza abre una sala. Explora y haz clic.</p>
        <div className="actions">
          <button type="button" className="button" aria-pressed={hints} onClick={() => setHints(!hints)}>
            {hints ? "Ocultar pistas" : "Mostrar pistas"}
          </button>
          <p className="counter" aria-live="polite">{visited} de {rooms.length} salas visitadas</p>
        </div>
      </div>

      <div
        ref={stage}
        className={["stage", open ? "" : "closed", touched ? "" : "intro-play", hints ? "hints" : ""].join(" ")}
      >
        <div className="inside" inert={!open}>
          <Layer name="interior" />
          <PieceLink piece="monitor" room={byPiece("monitor")} />
          <PieceLink piece="trophy" room={byPiece("trophy")} />
          <PieceLink piece="camera" room={byPiece("camera")} />
        </div>
        <Layer name="face" className="face" />
        <button
          type="button"
          className={`bubble ${popped ? "popped" : ""}`}
          onClick={() => setPopped(true)}
          aria-label="Reventar la burbuja de chicle"
        />
        <button type="button" className="lid" style={place("lid")} onClick={toggleLid} aria-expanded={open} aria-label={open ? "Cerrar la cabeza" : "Abrir la cabeza"}>
          <img src="/cover/lid.webp" alt="" draggable={false} />
          <span className="plate">Museo creativo<br />de Ruth Ayala</span>
        </button>
        <PieceLink piece="headset" room={byPiece("headset")} />
        <PieceLink piece="pen" room={byPiece("pen")} />
        {tagSlugs.map((slug) => (
          <Link key={slug} href={`/${slug}`} className={`tag tag-${slug}`}>
            <span>{rooms.find((r) => r.slug === slug)!.title}</span>
          </Link>
        ))}
      </div>
    </main>
  );
}
