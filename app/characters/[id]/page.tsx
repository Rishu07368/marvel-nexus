import { notFound } from "next/navigation";
import { entities, claims, sources } from "../../../data/marvel-nexus-data";

export const generateStaticParams = () => entities.map((e) => ({ id: e.id }));

export default async function Page({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const entity = entities.find((e) => e.id === id);
  if (!entity) notFound();
  const own = claims.filter((c) => c.entityId === id);
  return (
    <main style={{ maxWidth: 720, margin: "auto" }}>
      <a href="/atlas.html" style={{ color: "#5cbcff" }}>← Atlas</a>
      <h1>{entity.name}</h1>
      <p>Unverified summary: {entity.unverified.summary}</p>
      {own.length === 0 && <p>No sourced claims yet.</p>}
      {own.map((c) => (
        <article key={c.id} style={{ borderTop: "1px solid #222b4a", padding: "12px 0" }}>
          {c.spoiler ? <details><summary>Spoiler</summary>{c.text}</details> : <p>{c.text}</p>}
          <small>
            {c.confidence} · Continuity: {c.continuity ?? "Marvel Comics"}
            {c.sourceIds.map((s) => (
              <span key={s} style={{ display: "block", marginTop: 6 }}>
                <a href={sources[s].url} style={{ color: "#5cbcff" }}>{sources[s].title}</a>
                {" — "}{sources[s].publication} · {sources[s].kind} · {sources[s].continuity}
              </span>
            ))}
          </small>
        </article>
      ))}
    </main>
  );
}
