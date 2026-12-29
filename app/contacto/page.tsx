import type { Metadata } from "next";
import { CopyButton } from "@/components/copy-button";
import { RoomShell } from "@/components/room-shell";
import { hasResume } from "@/lib/gallery";
import { profile } from "@/lib/profile";

export const metadata: Metadata = { title: "Contacto" };

export default function Page() {
  return (
    <RoomShell slug="contacto" intro="¿Tienes un proyecto, una vacante o una idea? Conversemos.">
      <a className="email" href={`mailto:${profile.email}`}>{profile.email}</a>
      <div className="actions">
        <CopyButton text={profile.email} />
        <a className="button" href={profile.linkedin} target="_blank" rel="noopener noreferrer">LinkedIn</a>
        <a className="button" href={profile.github} target="_blank" rel="noopener noreferrer">GitHub</a>
        {hasResume() && <a className="button" href="/cv.pdf" download="CV_Ruth_Ayala.pdf">Descargar CV</a>}
      </div>
      <p>{profile.city}</p>
    </RoomShell>
  );
}
