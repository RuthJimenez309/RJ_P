import Link from "next/link";

export default function NotFound() {
  return (
    <main className="lost">
      <h1>Esta sala no existe</h1>
      <Link className="button" href="/">Volver a la portada</Link>
    </main>
  );
}
