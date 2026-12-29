import type { Metadata } from "next";
import { Gallery } from "@/components/gallery";
import { RoomShell } from "@/components/room-shell";
import { Viewfinder } from "@/components/viewfinder";
import { readGallery } from "@/lib/gallery";

export const metadata: Metadata = { title: "Fotografía" };

export default function Page() {
  return (
    <RoomShell slug="fotografia" intro="Luz, encuadre y paciencia. Toma la cámara y haz tu propia foto.">
      <Viewfinder />
      <Gallery title="Mis fotografías" pictures={readGallery("fotografia")} empty="Estoy revelando el rollo. Muy pronto colgaré aquí mis fotografías." />
    </RoomShell>
  );
}
