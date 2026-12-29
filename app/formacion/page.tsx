import type { Metadata } from "next";
import { RoomShell } from "@/components/room-shell";
import { studies } from "@/lib/profile";

export const metadata: Metadata = { title: "Formación" };

export default function Page() {
  return (
    <RoomShell slug="formacion" intro="Lo que ya terminé y lo que sigo estudiando.">
      <ol className="studies">
        {studies.map((s) => (
          <li key={s.title} className={s.active ? "active" : ""}>
            <span className="period">{s.year}</span>
            <div><h2>{s.title}</h2>{s.place && <p>{s.place}</p>}</div>
          </li>
        ))}
      </ol>
    </RoomShell>
  );
}
