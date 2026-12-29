"use client";

import { useRouter } from "next/navigation";
import { useEffect, useRef, useState, type FormEvent, type KeyboardEvent } from "react";
import { runCommand } from "@/lib/terminal";

type Entry = { command: string; lines: string[] };

const start: Entry[] = [{ command: "whoami", lines: runCommand("whoami").lines }];

export function Terminal() {
  const router = useRouter();
  const screen = useRef<HTMLDivElement>(null);
  const [entries, setEntries] = useState(start);
  const [value, setValue] = useState("");
  const [history, setHistory] = useState<string[]>([]);
  const [cursor, setCursor] = useState(0);

  useEffect(() => {
    screen.current?.scrollTo({ top: screen.current.scrollHeight });
  }, [entries]);

  const execute = (command: string) => {
    const result = runCommand(command);
    if (command.trim()) {
      const nextHistory = [...history, command];
      setHistory(nextHistory);
      setCursor(nextHistory.length);
    }
    setValue("");
    if (result.action?.type === "clear") return setEntries([]);
    setEntries((all) => [...all, { command, lines: result.lines }]);
    if (result.action?.type === "go") router.push(result.action.href);
  };

  const submit = (event: FormEvent) => {
    event.preventDefault();
    execute(value);
  };

  const recall = (event: KeyboardEvent) => {
    const move = event.key === "ArrowUp" ? -1 : event.key === "ArrowDown" ? 1 : 0;
    if (!move) return;
    event.preventDefault();
    const next = Math.min(Math.max(cursor + move, 0), history.length);
    setCursor(next);
    setValue(history[next] ?? "");
  };

  return (
    <section className="terminal" aria-label="Terminal interactiva">
      <div className="terminal-screen" ref={screen} role="log" tabIndex={0}>
        {entries.map((entry, i) => (
          <div key={i}>
            <p><b>visita@ruth:~$</b> {entry.command}</p>
            {entry.lines.length > 0 && <pre>{entry.lines.join("\n")}</pre>}
          </div>
        ))}
      </div>
      <form onSubmit={submit}>
        <label htmlFor="command">visita@ruth:~$</label>
        <input id="command" value={value} onChange={(e) => setValue(e.target.value)} onKeyDown={recall} placeholder="escribe ayuda" autoComplete="off" autoCapitalize="none" spellCheck={false} />
        <button type="submit">Ejecutar</button>
      </form>
      <div className="terminal-keys">
        {["ayuda", "proyectos", "estudios", "ir arte"].map((command) => (
          <button key={command} type="button" onClick={() => execute(command)}>{command}</button>
        ))}
      </div>
    </section>
  );
}
