import type { Metadata } from "next";
import { RoomShell } from "@/components/room-shell";
import { SkillMap } from "@/components/skill-map";

export const metadata: Metadata = { title: "Habilidades" };

export default function Page() {
  return (
    <RoomShell slug="habilidades" intro="Elige una herramienta y te cuento dónde la he usado.">
      <SkillMap />
    </RoomShell>
  );
}
