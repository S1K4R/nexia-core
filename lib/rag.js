// "R" de RAG: búsqueda de los fragmentos más parecidos a la pregunta (BM25 simple).
// No usa base vectorial: la base de conocimiento es pequeña y así es fácil de explicar.
import fragmentos from "@/lib/conocimiento.json";

const VACIAS = new Set(("de la que el en y a los del se las por un para con no una su al lo como mas pero sus le ya o este si porque esta entre cuando muy sin sobre tambien me hasta hay donde quien desde todo nos durante todos uno les ni contra otros ese eso ante ellos e esto mi antes algunos que unos yo otro otras otra tanto esa estos mucho quienes nada muchos cual poco ella estar estas algunas algo nosotros es son fue ser han tiene tienen hace puede pueden cual cuales como cuanto cuanta hola usted ustedes quiero saber puedo").split(" "));

const normalizar = (t) => t.toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "");
// Raíz muy simple: quita plurales y terminaciones comunes para que "fallas" encuentre "falla".
const raiz = (p) => p.replace(/(ciones|cion|mente|es|s)$/, "");
export const tokens = (t) =>
  normalizar(t).split(/[^a-z0-9ñ.]+/).map((p) => p.replace(/\.$/, "")).filter((p) => p.length > 1 && !VACIAS.has(p)).map(raiz);

const docs = fragmentos.map((f) => ({ ...f, toks: tokens(`${f.titulo} ${f.titulo} ${f.texto}`) }));
const N = docs.length;
const prom = docs.reduce((a, d) => a + d.toks.length, 0) / N;
const df = new Map();
for (const d of docs) for (const t of new Set(d.toks)) df.set(t, (df.get(t) || 0) + 1);

export function buscar(pregunta, k = 4) {
  const q = [...new Set(tokens(pregunta))];
  // Pregunta muy general (o sin coincidencias): se usa la nota central de la metodología.
  const general = () => docs.filter((d) => d.nota === "Arquitectura 4 Pasos").slice(0, 3)
    .map((d) => ({ nota: d.nota, titulo: d.titulo, origen: d.origen, texto: d.texto, puntaje: 0 }));
  if (!q.length) return general();
  const k1 = 1.4, b = 0.75;
  const res = docs
    .map((d) => {
      let s = 0;
      for (const t of q) {
        const f = d.toks.filter((x) => x === t).length;
        if (!f) continue;
        const idf = Math.log(1 + (N - df.get(t) + 0.5) / (df.get(t) + 0.5));
        s += idf * ((f * (k1 + 1)) / (f + k1 * (1 - b + (b * d.toks.length) / prom)));
      }
      return { d, s };
    })
    .filter((x) => x.s > 0.5)
    .sort((a, b2) => b2.s - a.s)
    .filter((x, i, arr) => arr.slice(0, i).filter((y) => y.d.nota === x.d.nota).length < 2) // máx. 2 por nota
    .slice(0, k)
    .map(({ d, s }) => ({ nota: d.nota, titulo: d.titulo, origen: d.origen, texto: d.texto, puntaje: +s.toFixed(2) }));
  return res.length ? res : general();
}
