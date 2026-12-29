import type { Metadata } from "next";
import { ProjectList } from "@/components/project-list";
import { RoomShell } from "@/components/room-shell";
import { profile } from "@/lib/profile";

export const metadata: Metadata = { title: "Proyectos" };

export default function Page() {
  return (
    <RoomShell slug="proyectos" intro="Laboratorios donde practico ataque, defensa y gobierno de la seguridad.">
      <ProjectList />
      <p><a href={profile.github} target="_blank" rel="noopener noreferrer">Ver todos mis repositorios en GitHub</a></p>
    </RoomShell>
  );
}
