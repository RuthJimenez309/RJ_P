"use client";

import { useState } from "react";

export function CopyButton({ text }: { text: string }) {
  const [status, setStatus] = useState("Copiar correo");
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(text);
      setStatus("Correo copiado");
    } catch {
      setStatus("No se pudo copiar");
    }
  };
  return <button type="button" className="button" onClick={copy} aria-live="polite">{status}</button>;
}
