"use client";
import { useState } from "react";
import { Gauge, MessageCircle } from "lucide-react";
import { waLink } from "@/lib/config";
import { registrarUso } from "@/lib/registro";

const preguntas = [
  { q: "¿Cómo registran las paradas de máquina?", ops: ["En papel o no se registran", "En hojas de Excel", "Automáticamente desde las máquinas"] },
  { q: "¿Las máquinas y PLC están conectados a una red?", ops: ["No, funcionan aisladas", "Algunas líneas sí", "Sí, todas reportan datos"] },
  { q: "¿Dónde se guardan los datos de producción?", ops: ["En una PC local o en papel", "En un servidor de la planta", "En un historiador o en la nube, con acceso remoto"] },
  { q: "¿Tienen copias de seguridad y la red de planta separada de la red de oficina?", ops: ["No", "Solo una de las dos", "Sí, ambas"] },
  { q: "¿Usan los datos para anticipar fallas?", ops: ["No", "Revisamos reportes después de la falla", "Sí, recibimos alertas antes de que fallen"] },
];

const niveles = [
  { max: 3, nombre: "Básico", texto: "Los datos todavía no salen de la máquina. Lo primero es conectarla y capturar datos de forma segura.", fase: "Fase 1: Adquisición de datos" },
  { max: 7, nombre: "Conectado", texto: "Ya tienes datos, pero están dispersos. El siguiente paso es ordenarlos y guardarlos en un historial confiable.", fase: "Fases 2 y 3: Contextualización e Historización" },
  { max: 10, nombre: "Predictivo", texto: "Tu planta está lista para anticipar fallas con analítica avanzada.", fase: "Fase 4: Predicción" },
];

export default function TestMadurez() {
  const [resp, setResp] = useState(Array(preguntas.length).fill(null));
  const [nivel, setNivel] = useState(null);
  const completo = resp.every((r) => r !== null);

  const evaluar = (ev) => {
    ev.preventDefault();
    if (!completo) return;
    const puntos = resp.reduce((a, b) => a + b, 0);
    const n = niveles.find((x) => puntos <= x.max);
    setNivel({ ...n, puntos });
    registrarUso({ tipo: "test-madurez", nivel: n.nombre, puntos });
  };

  return (
    <form onSubmit={evaluar} className="rounded-lg border border-estructura bg-white p-6 shadow-sm">
      <h3 className="flex items-center gap-2 text-xl font-bold"><Gauge size={22} aria-hidden="true" /> Test de madurez digital (1 minuto)</h3>
      <p className="mt-1 text-sm text-carbon/75">Responde 5 preguntas y te decimos por qué fase de Nexia Core empezar.</p>
      <div className="mt-4 grid gap-5 md:grid-cols-2">
        {preguntas.map((p, i) => (
          <fieldset key={p.q}>
            <legend className="text-sm font-semibold">{i + 1}. {p.q}</legend>
            <div className="mt-2 space-y-1">
              {p.ops.map((op, v) => (
                <label key={op} className="flex min-h-11 cursor-pointer items-center gap-2 rounded px-2 hover:bg-estructura/60">
                  <input type="radio" name={`p${i}`} checked={resp[i] === v} onChange={() => { const r = [...resp]; r[i] = v; setResp(r); setNivel(null); }} className="h-4 w-4 accent-carbon" />
                  <span className="text-sm">{op}</span>
                </label>
              ))}
            </div>
          </fieldset>
        ))}
      </div>
      <button type="submit" disabled={!completo} className="mt-5 inline-flex min-h-12 items-center gap-2 rounded bg-amarillo px-6 font-bold text-carbon disabled:opacity-50">
        <Gauge size={18} aria-hidden="true" /> Ver mi nivel
      </button>
      {!completo && <p className="mt-2 text-xs text-carbon/60">Responde las 5 preguntas para ver tu nivel.</p>}
      <div aria-live="polite">
        {nivel && (
          <div className="mt-5 rounded-lg border-l-8 border-amarillo bg-estructura/60 p-5">
            <p className="text-sm text-carbon/75">Tu nivel ({nivel.puntos} de 10 puntos)</p>
            <p className="font-titulo text-3xl font-extrabold">{nivel.nombre}</p>
            <p className="mt-2 text-carbon/85">{nivel.texto}</p>
            <p className="mt-2 font-semibold">Te recomendamos empezar por: {nivel.fase}</p>
            <a href={waLink(`Hola, hice el test de madurez de Nexia Core y salí en nivel ${nivel.nombre}. Quiero saber cómo empezar.`)} target="_blank" rel="noopener noreferrer" className="mt-4 inline-flex min-h-12 items-center gap-2 rounded bg-carbon px-6 font-bold text-white">
              <MessageCircle size={18} aria-hidden="true" /> Conversar con el equipo
            </a>
          </div>
        )}
      </div>
    </form>
  );
}
