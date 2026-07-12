import { readdir, readFile } from "node:fs/promises";
import path from "node:path";

export type Chunk = { id: string; source: string; heading: string; text: string };

let chunksCache: Chunk[] | null = null;

/** Load all markdown files in content/knowledge and split into heading-scoped chunks. */
export async function loadChunks(): Promise<Chunk[]> {
  if (chunksCache) return chunksCache;
  const dir = path.join(process.cwd(), "content", "knowledge");
  const files = (await readdir(dir)).filter((f) => f.endsWith(".md"));
  const chunks: Chunk[] = [];
  for (const file of files) {
    const raw = await readFile(path.join(dir, file), "utf8");
    const sections = raw.split(/^##\s+/m);
    for (const section of sections) {
      const lines = section.trim().split("\n");
      const heading = lines[0]?.replace(/^#\s*/, "").trim() ?? "";
      const body = lines.slice(1).join("\n").trim();
      if (!body) continue;
      // Split long sections into per-bullet chunks, keeping the heading for context
      const bullets = body.split(/\n(?=- )/).map((b) => b.trim()).filter(Boolean);
      const parts = bullets.length > 1 ? bullets : [body];
      parts.forEach((text, i) =>
        chunks.push({ id: `${file}#${heading}#${i}`, source: file, heading, text }),
      );
    }
  }
  chunksCache = chunks;
  return chunks;
}

const tokenize = (s: string): string[] =>
  s.toLowerCase().replace(/[^a-z0-9+#. ]/g, " ").split(/\s+/).filter((t) => t.length > 1);

/** BM25 ranking over the chunk corpus. */
export async function retrieve(query: string, k = 6): Promise<Chunk[]> {
  const chunks = await loadChunks();
  const docs = chunks.map((c) => tokenize(`${c.heading} ${c.text}`));
  const avgLen = docs.reduce((a, d) => a + d.length, 0) / docs.length;
  const N = docs.length;
  const df = new Map<string, number>();
  for (const d of docs) for (const t of new Set(d)) df.set(t, (df.get(t) ?? 0) + 1);

  const k1 = 1.5, b = 0.75;
  const qTerms = tokenize(query);
  const scored = chunks.map((c, i) => {
    const d = docs[i];
    const tf = new Map<string, number>();
    for (const t of d) tf.set(t, (tf.get(t) ?? 0) + 1);
    let score = 0;
    for (const q of qTerms) {
      const f = tf.get(q) ?? 0;
      if (!f) continue;
      const idf = Math.log(1 + (N - (df.get(q) ?? 0) + 0.5) / ((df.get(q) ?? 0) + 0.5));
      score += idf * ((f * (k1 + 1)) / (f + k1 * (1 - b + b * (d.length / avgLen))));
    }
    return { c, score };
  });
  return scored
    .filter((s) => s.score > 0)
    .sort((a, b2) => b2.score - a.score)
    .slice(0, k)
    .map((s) => s.c);
}
