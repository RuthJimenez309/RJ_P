import assert from "node:assert/strict";
import { existsSync } from "node:fs";
import test from "node:test";
import { runCommand } from "../lib/terminal.ts";
import { getNeighbours, rooms } from "../lib/rooms.ts";

test("every room has a page and every piece has an image", () => {
  for (const room of rooms) {
    assert.ok(existsSync(`app/${room.slug}/page.tsx`), `missing page for ${room.slug}`);
    if (room.piece) assert.ok(existsSync(`public/cover/${room.piece}.webp`), `missing image for ${room.piece}`);
  }
});

test("room navigation wraps around", () => {
  assert.equal(getNeighbours(rooms[0].slug).previous.slug, rooms.at(-1)!.slug);
  assert.equal(getNeighbours(rooms.at(-1)!.slug).next.slug, rooms[0].slug);
});

test("terminal opens known rooms and rejects unknown ones", () => {
  assert.deepEqual(runCommand("  IR arte ").action, { type: "go", href: "/arte" });
  assert.equal(runCommand("ir //evil.com").action, undefined);
  assert.equal(runCommand("ir").action, undefined);
});

test("terminal clears, ignores empty input and reports unknown commands", () => {
  assert.deepEqual(runCommand("limpiar").action, { type: "clear" });
  assert.deepEqual(runCommand("   ").lines, []);
  assert.match(runCommand("constructor").lines[0], /no reconocido/);
});
