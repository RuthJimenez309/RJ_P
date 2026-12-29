"use client";

import { useState } from "react";
import { skillGroups } from "@/lib/profile";

export function SkillMap() {
  const [active, setActive] = useState(skillGroups[0].skills[0]);
  return (
    <div className="skills">
      <div>
        {skillGroups.map((g) => (
          <section key={g.group}>
            <h2>{g.group}</h2>
            <div className="chips">
              {g.skills.map((s) => (
                <button key={s.name} type="button" className={s.proof ? "proven" : ""} aria-pressed={active.name === s.name} onClick={() => setActive(s)}>{s.name}</button>
              ))}
            </div>
          </section>
        ))}
      </div>
      <aside aria-live="polite">
        <h2>{active.name}</h2>
        <p>{active.proof ?? "Forma parte de mis herramientas de trabajo."}</p>
        <small>Los botones turquesa muestran dónde lo he aplicado.</small>
      </aside>
    </div>
  );
}
