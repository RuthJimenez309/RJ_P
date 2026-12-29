"use client";

import { useState, type CSSProperties } from "react";
import { Waves } from "./waves";

const apertures = [2, 2.8, 4, 5.6, 8, 11, 16];
const shutters = [30, 60, 125, 250, 500, 1000];
const isos = [100, 200, 400, 800, 1600, 3200];

export function Viewfinder() {
  const [aperture, setAperture] = useState(1);
  const [shutter, setShutter] = useState(3);
  const [iso, setIso] = useState(1);
  const [shot, setShot] = useState(0);

  // One stop per step; f/2.8, 1/250 and ISO 200 is the balanced exposure.
  const stops = 1 - aperture + (3 - shutter) + (iso - 1);
  const verdict = stops > 1 ? "Sobreexpuesta: entra demasiada luz" : stops < -1 ? "Subexpuesta: falta luz" : "Bien expuesta";
  const look = {
    "--blur": `${(apertures.length - 1 - aperture) * 1.6}px`,
    "--light": Math.min(2.6, Math.max(0.16, 2 ** (stops * 0.45))),
    "--grain": iso * 0.09,
  } as CSSProperties;

  const dials = [
    { id: "aperture", name: "Apertura", value: aperture, set: setAperture, max: apertures.length - 1, text: `f/${apertures[aperture]}`, note: "Controla el desenfoque del fondo" },
    { id: "shutter", name: "Velocidad", value: shutter, set: setShutter, max: shutters.length - 1, text: `1/${shutters[shutter]} s`, note: "Controla cuánto tiempo entra la luz" },
    { id: "iso", name: "ISO", value: iso, set: setIso, max: isos.length - 1, text: `${isos[iso]}`, note: "Controla la sensibilidad y el grano" },
  ];

  return (
    <section className="camera" aria-label="Simulador de cámara">
      <div className="finder" style={look}>
        <div className="finder-scene">
          <Waves />
          <img src="/cover/face.webp" alt="Escultura de una cabeza frente a un fondo de ondas" />
        </div>
        <i className="finder-grain" />
        <i className="finder-frame" />
        {shot > 0 && <i key={shot} className="finder-flash" />}
        <p className="finder-info">f/{apertures[aperture]} · 1/{shutters[shutter]} · ISO {isos[iso]}</p>
      </div>
      <div className="dials">
        {dials.map((d) => (
          <div key={d.id} className="dial">
            <label htmlFor={d.id}>{d.name}<output>{d.text}</output></label>
            <input id={d.id} type="range" min={0} max={d.max} value={d.value} aria-valuetext={d.text} onChange={(e) => d.set(Number(e.target.value))} />
            <small>{d.note}</small>
          </div>
        ))}
        <button type="button" className="button solid" onClick={() => setShot(shot + 1)}>Disparar</button>
        <p className="verdict" role="status">{verdict}{shot > 0 && `. Fotos tomadas: ${shot}`}</p>
      </div>
    </section>
  );
}
