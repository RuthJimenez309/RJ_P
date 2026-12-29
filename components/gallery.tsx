import type { Picture } from "@/lib/gallery";

export function Gallery({ title, pictures, empty }: { title: string; pictures: Picture[]; empty: string }) {
  return (
    <section className="gallery">
      <h2>{title}</h2>
      {pictures.length === 0 ? (
        <p className="empty">{empty}</p>
      ) : (
        <div className="pictures">
          {pictures.map((p) => (
            <figure key={p.src}>
              <a href={p.src} target="_blank" rel="noopener noreferrer"><img src={p.src} alt={p.caption} loading="lazy" /></a>
              <figcaption>{p.caption}</figcaption>
            </figure>
          ))}
        </div>
      )}
    </section>
  );
}
