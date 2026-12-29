import type { Metadata } from "next";
import Link from "next/link";
import { RoomShell } from "@/components/room-shell";
import { Terminal } from "@/components/terminal";

export const metadata: Metadata = { title: "Ciberseguridad" };

const areas = [
  { name: "Identidad y accesos", text: "Roles, perfiles y mínimo privilegio. Lo he aplicado en CityTours y en mi laboratorio AuthShield-JWT." },
  { name: "Seguridad de aplicaciones", text: "OWASP Top 10, validación de datos y pruebas con Burp Suite y Postman." },
  { name: "Redes y hardening", text: "Escaneo de puertos, detección de intrusos y configuración segura en Linux y Windows." },
  { name: "GRC y riesgo", text: "Evaluación de riesgos, controles y documentación con trazabilidad." },
];

export default function Page() {
  return (
    <RoomShell slug="ciberseguridad" intro="Mi pasión y mi camino profesional. Prueba la terminal.">
      <Terminal />
      <dl className="facts two">
        {areas.map((a) => <div key={a.name}><dt>{a.name}</dt><dd>{a.text}</dd></div>)}
      </dl>
      <p><Link href="/proyectos">Ver mis laboratorios en Proyectos</Link></p>
    </RoomShell>
  );
}
