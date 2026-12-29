export type RoomTone = "pink" | "orange" | "teal" | "rose";

export type Room = {
  slug: string;
  title: string;
  hint: string;
  tone: RoomTone;
  piece?: "monitor" | "camera" | "trophy" | "headset" | "pen";
};

// Order defines the museum route (previous / next links).
export const rooms: Room[] = [
  { slug: "sobre-mi", title: "Sobre mí", hint: "Quién soy", tone: "pink" },
  { slug: "ciberseguridad", title: "Ciberseguridad", hint: "Entra a la terminal", tone: "teal", piece: "headset" },
  { slug: "proyectos", title: "Proyectos", hint: "Laboratorios y código", tone: "orange", piece: "monitor" },
  { slug: "experiencia", title: "Experiencia", hint: "Dónde he trabajado", tone: "rose" },
  { slug: "habilidades", title: "Habilidades", hint: "Con qué trabajo", tone: "teal" },
  { slug: "formacion", title: "Formación", hint: "Lo que he estudiado", tone: "orange", piece: "trophy" },
  { slug: "fotografia", title: "Fotografía", hint: "Mira por el visor", tone: "pink", piece: "camera" },
  { slug: "arte", title: "Arte", hint: "Toma el lápiz", tone: "rose", piece: "pen" },
  { slug: "contacto", title: "Contacto", hint: "Escríbeme", tone: "teal" },
];

export function getRoom(slug: string): Room {
  const room = rooms.find((r) => r.slug === slug);
  if (!room) throw new Error(`Unknown room: ${slug}`);
  return room;
}

export function getNeighbours(slug: string): { previous: Room; next: Room } {
  const i = rooms.indexOf(getRoom(slug));
  return {
    previous: rooms[(i - 1 + rooms.length) % rooms.length],
    next: rooms[(i + 1) % rooms.length],
  };
}
