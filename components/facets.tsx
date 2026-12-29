"use client";

import Link from "next/link";
import { useState } from "react";

const facets = [
  { name: "Ciberseguridad", href: "/ciberseguridad", text: "Me interesa entender cómo se rompen los sistemas para construirlos mejor. Trabajo con control de accesos, seguridad web y pruebas de aplicaciones, y practico en mis propios laboratorios." },
  { name: "Fotografía", href: "/fotografia", text: "La cámara me enseña a mirar con calma: esperar la luz, elegir el encuadre y notar el detalle que casi todos pasan por alto." },
  { name: "Arte", href: "/arte", text: "Dibujar es mi forma de probar ideas sin miedo a equivocarme. De ahí vienen el color y la curiosidad de este museo." },
];

export function Facets() {
  const [active, setActive] = useState(0);
  const facet = facets[active];
  return (
    <section className="facets">
      <div className="filters" role="group" aria-label="Mis facetas">
        {facets.map((f, i) => (
          <button key={f.name} type="button" aria-pressed={i === active} onClick={() => setActive(i)}>{f.name}</button>
        ))}
      </div>
      <div aria-live="polite">
        <p className="big">{facet.text}</p>
        <Link href={facet.href}>Ir a la sala {facet.name}</Link>
      </div>
    </section>
  );
}
