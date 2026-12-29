import { profile, projects, studies } from "./profile.ts";
import { rooms } from "./rooms.ts";

export type TerminalResult = {
  lines: string[];
  action?: { type: "clear" } | { type: "go"; href: string };
};

export const commands = ["ayuda", "whoami", "salas", "ir", "proyectos", "estudios", "contacto", "limpiar"] as const;

// Commands are matched by name only: input is never evaluated.
export function runCommand(input: string): TerminalResult {
  const [command = "", ...args] = input.trim().toLowerCase().split(/\s+/);

  switch (command) {
    case "":
      return { lines: [] };
    case "ayuda":
    case "help":
      return {
        lines: [
          "whoami      quién soy",
          "salas       lista de salas del museo",
          "ir <sala>   abre una sala, por ejemplo: ir arte",
          "proyectos   mis laboratorios",
          "estudios    lo que estoy cursando",
          "contacto    cómo escribirme",
          "limpiar     borra la pantalla",
        ],
      };
    case "whoami":
      return { lines: [profile.fullName, "Ingeniera en Sistemas. Ciberseguridad, fotografía y arte.", "Estado: aprendiendo cada día."] };
    case "salas":
    case "ls":
      return { lines: rooms.map((r) => r.slug) };
    case "ir":
    case "cd": {
      const room = rooms.find((r) => r.slug === args[0]);
      return room
        ? { lines: [`Abriendo ${room.title}...`], action: { type: "go", href: `/${room.slug}` } }
        : { lines: ["No encuentro esa sala. Escribe salas para ver la lista."] };
    }
    case "proyectos":
      return { lines: projects.map((p) => `${p.name} (${p.area})`) };
    case "estudios":
      return { lines: studies.filter((s) => s.active).map((s) => `${s.title}: en curso`) };
    case "contacto":
      return { lines: [profile.email, profile.linkedin, profile.github] };
    case "limpiar":
    case "clear":
      return { lines: [], action: { type: "clear" } };
    case "sudo":
      return { lines: ["Permiso denegado. Aquí se respeta el mínimo privilegio."] };
    default:
      return { lines: [`Comando no reconocido: ${command}. Escribe ayuda.`] };
  }
}
