import type { Metadata } from "next";
import { Facets } from "@/components/facets";
import { RoomShell } from "@/components/room-shell";
import { profile } from "@/lib/profile";

export const metadata: Metadata = { title: "Sobre mí" };

export default function Page() {
  return (
    <RoomShell slug="sobre-mi" intro="Una mente curiosa entre la seguridad, la cámara y el lápiz.">
      <p className="big">Soy {profile.fullName}, ingeniera en Sistemas de {profile.city}. He desarrollado software, coordinado proyectos y enseñado programación. Hoy curso una maestría en Ciberseguridad y sigo aprendiendo cada día.</p>
      <Facets />
      <dl className="facts">
        <div><dt>Me interesa</dt><dd>Information Security, Application Security, GRC e IT Risk</dd></div>
        <div><dt>Idiomas</dt><dd>Español nativo, inglés intermedio-avanzado</dd></div>
        <div><dt>Vivo en</dt><dd>{profile.city}</dd></div>
      </dl>
    </RoomShell>
  );
}
