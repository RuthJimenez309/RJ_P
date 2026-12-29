import type { Metadata } from "next";
import { RoomShell } from "@/components/room-shell";
import { jobs } from "@/lib/profile";

export const metadata: Metadata = { title: "Experiencia" };

export default function Page() {
  return (
    <RoomShell slug="experiencia" intro="Desarrollo, pruebas, docencia y coordinación. Abre cada etiqueta.">
      <div className="jobs">
        {jobs.map((job, i) => (
          <details key={job.place} open={i === 0}>
            <summary>
              <span className="period">{job.period}</span>
              <span><strong>{job.role}</strong>{job.place}. {job.mode}</span>
            </summary>
            <ul>{job.points.map((p) => <li key={p}>{p}</li>)}</ul>
          </details>
        ))}
      </div>
    </RoomShell>
  );
}
