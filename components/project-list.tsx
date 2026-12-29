"use client";

import { useState } from "react";
import { projects, repoUrl, type Area } from "@/lib/profile";

const areas = [...new Set(projects.map((p) => p.area))];

export function ProjectList() {
  const [area, setArea] = useState<Area | null>(null);
  const shown = projects.filter((p) => !area || p.area === area);
  return (
    <>
      <div className="filters" role="group" aria-label="Filtrar por área">
        <button type="button" aria-pressed={!area} onClick={() => setArea(null)}>Todos</button>
        {areas.map((a) => (
          <button key={a} type="button" aria-pressed={area === a} onClick={() => setArea(a)}>{a}</button>
        ))}
      </div>
      <ul className="projects">
        {shown.map((p) => (
          <li key={p.repo}>
            <h2>{p.name}</h2>
            <p>{p.summary}</p>
            <p className="tech">{p.area}. {p.tech}</p>
            <a href={repoUrl(p.repo)} target="_blank" rel="noopener noreferrer">Ver código<span className="sr"> de {p.name} en GitHub</span></a>
          </li>
        ))}
      </ul>
    </>
  );
}
