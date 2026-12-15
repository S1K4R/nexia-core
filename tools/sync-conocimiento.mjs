// Copia a la web SOLO las notas públicas de la bóveda que usa NexiaBot.
// Uso: node tools/sync-conocimiento.mjs ../nexia-core-boveda
// Resultado: lib/conocimiento.json (fragmentos que el bot puede consultar).
import fs from "node:fs";
import path from "node:path";

const boveda = path.resolve(process.argv[2] || "../nexia-core-boveda");
// Carpetas permitidas. 40-Conocimiento-Base (notas internas y personales) NUNCA entra.
const PERMITIDAS = ["20-Soluciones-4.0", "30-Clientes-Y-Feedback"];
const PROHIBIDAS = ["40-Conocimiento-Base", "00-Inbox"];
const EXTRA = path.resolve("conocimiento"); // notas propias de la web (calculadora y test)

const leerCarpeta = (dir) =>
  fs.readdirSync(dir, { withFileTypes: true }).flatMap((e) => {
    const p = path.join(dir, e.name);
    if (e.isDirectory()) return leerCarpeta(p);
    return e.name.endsWith(".md") ? [p] : [];
  });

const limpiar = (texto) =>
  texto
    .replace(/^---[\s\S]*?\n---\n/, "") // frontmatter
    .replace(/> \[!tip\] Explícalo con tus palabras[\s\S]*?(\n(?!>)|$)/g, "\n") // ayuda de estudio interna
    .replace(/^> \[!\w+\]\s*/gm, "")
    .replace(/^>\s?/gm, "")
    .replace(/\[\[([^\]|]+)\|([^\]]+)\]\]/g, "$2")
    .replace(/\[\[([^\]]+)\]\]/g, (_, n) => n.replace(/_/g, " "))
    .replace(/^Pertenencia:.*$/gm, "")
    .replace(/^-{3,}$/gm, "")
    .replace(/\n{3,}/g, "\n\n")
    .trim();

// Los casos de clientes (feedback y casos de éxito) son ejemplos del prototipo académico:
// el bot los presenta como "casos de ejemplo", aunque la nota no lo diga.
const origenDe = (texto) =>
  /^tipo:\s*(caso-de-exito|comentario_cliente)/m.test(texto)
    ? "simulado"
    : (texto.match(/^origen:\s*(\w+)/m) || [])[1] || "real";

const fragmentos = [];
const archivos = [
  ...PERMITIDAS.flatMap((c) => leerCarpeta(path.join(boveda, c))),
  ...(fs.existsSync(EXTRA) ? leerCarpeta(EXTRA) : []),
];
for (const archivo of archivos) {
  if (PROHIBIDAS.some((c) => archivo.includes(`${path.sep}${c}${path.sep}`))) continue;
  const crudo = fs.readFileSync(archivo, "utf8");
  const nota = path.basename(archivo, ".md").replace(/_/g, " ");
  const origen = origenDe(crudo);
  const cuerpo = limpiar(crudo);
  // Un fragmento por sección "## ..." para que la búsqueda sea más precisa.
  const secciones = cuerpo.split(/\n(?=## )/);
  const titulo = (cuerpo.match(/^# (.+)$/m) || [])[1] || nota;
  secciones.forEach((s, i) => {
    const texto = s.trim();
    if (texto.length < 40) return;
    fragmentos.push({ id: `${nota}#${i}`, nota, titulo: titulo.replace(/[^\p{L}\p{N}\s.:()-]/gu, "").trim(), origen, texto: texto.slice(0, 2500) });
  });
}

fs.writeFileSync("lib/conocimiento.json", JSON.stringify(fragmentos, null, 1));
console.log(`OK: ${archivos.length} notas → ${fragmentos.length} fragmentos en lib/conocimiento.json`);
