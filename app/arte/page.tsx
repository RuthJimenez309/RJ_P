import type { Metadata } from "next";
import { Gallery } from "@/components/gallery";
import { RoomShell } from "@/components/room-shell";
import { Sketchpad } from "@/components/sketchpad";
import { readGallery } from "@/lib/gallery";

export const metadata: Metadata = { title: "Arte" };

export default function Page() {
  return (
    <RoomShell slug="arte" intro="Aquí el lápiz lo tienes tú. Dibuja algo y llévatelo.">
      <Sketchpad />
      <Gallery title="Mis obras" pictures={readGallery("arte")} empty="La pintura todavía está fresca. Muy pronto colgaré aquí mis obras." />
    </RoomShell>
  );
}
