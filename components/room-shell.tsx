import Link from "next/link";
import type { ReactNode } from "react";
import { getNeighbours, getRoom, rooms } from "@/lib/rooms";
import { MarkVisited } from "./mark-visited";
import { Waves } from "./waves";

export function RoomShell({ slug, intro, children }: { slug: string; intro: string; children: ReactNode }) {
  const room = getRoom(slug);
  const { previous, next } = getNeighbours(slug);
  return (
    <div className={`room tone-${room.tone}`}>
      <MarkVisited slug={slug} />
      <header className="room-head">
        <Waves />
        <nav className="bar" aria-label="Navegación principal">
          <Link href="/" className="button">Volver a la portada</Link>
          <details className="index">
            <summary className="button">Salas</summary>
            <ul>
              {rooms.map((r) => (
                <li key={r.slug}>
                  <Link href={`/${r.slug}`} aria-current={r.slug === slug ? "page" : undefined}>{r.title}</Link>
                </li>
              ))}
            </ul>
          </details>
        </nav>
        <div className="room-title">
          <h1>{room.title}</h1>
          <p>{intro}</p>
        </div>
        {room.piece && <img className={`room-piece room-piece-${room.piece}`} src={`/cover/${room.piece}.webp`} alt="" />}
      </header>
      <main className="room-body">{children}</main>
      <nav className="room-foot" aria-label="Otras salas">
        <Link href={`/${previous.slug}`}><small>Sala anterior</small>{previous.title}</Link>
        <Link href={`/${next.slug}`}><small>Sala siguiente</small>{next.title}</Link>
      </nav>
    </div>
  );
}
