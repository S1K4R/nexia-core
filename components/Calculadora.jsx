"use client";
import { useState } from "react";
import { Calculator, MessageCircle } from "lucide-react";
import { waLink } from "@/lib/config";
import { registrarUso, rangoPerdida } from "@/lib/registro";

// Cifra ILUSTRATIVA: es la misma reducción de paradas que muestra la sección Resultados.
const REDUCCION = 0.15;

const sectores = ["Manufactura", "Minería", "Alimentos y bebidas", "Plásticos y químicos", "Textil", "Logística", "Energía", "Otro"];
const causas = [
  "Falla mecánica",
  "Falla eléctrica",
  "Caída de red, servidor o sistema (TI/OT)",
  "Falta de datos o registros manuales",
  "No lo sabemos",
];

const soles = (n) =>
  new Intl.NumberFormat("es-PE", { style: "currency", currency: "PEN", maximumFractionDigits: 0 }).format(n);

export default function Calculadora() {
  const [sector, setSector] = useState(sectores[0]);
  const [causa, setCausa] = useState(causas[0]);
  const [horas, setHoras] = useState("20");
  const [produccion, setProduccion] = useState("3000");
  const [fijo, setFijo] = useState("500");
  const [resultado, setResultado] = useState(null);
  const [error, setError] = useState("");

  const calcular = (ev) => {
    ev.preventDefault();
    const h = Number(horas), p = Number(produccion), f = Number(fijo);
    if (!(h > 0) || !(p >= 0) || !(f >= 0) || h > 744) {
      setError("Revise los números: las horas deben ser mayores que 0 (máximo 744 al mes) y los montos no pueden ser negativos.");
      setResultado(null);
      return;
    }
    setError("");
    const mensual = h * (p + f);
    const anual = mensual * 12;
    const ahorro = anual * REDUCCION;
    setResultado({ mensual, anual, ahorro });
    registrarUso({ tipo: "calculadora", sector, causa, horas_mes: h, rango_perdida_anual: rangoPerdida(anual) });
  };

  const mensajeWa = resultado
    ? `Hola, usé la calculadora de Nexia Core. Sector: ${sector}. Causa principal de paradas: ${causa}. ` +
      `Tenemos ${horas} h de paradas al mes y estimamos una pérdida de ${soles(resultado.anual)} al año. Quiero hablar con un ingeniero.`
    : "";

  const field = "mt-1 w-full rounded border-2 border-estructura bg-white px-3 py-3 text-base focus:border-carbon";

  return (
    <div className="grid gap-6 lg:grid-cols-2">
      <form onSubmit={calcular} noValidate className="rounded-lg border border-estructura bg-white p-6 shadow-sm">
        <h3 className="flex items-center gap-2 text-xl font-bold"><Calculator size={22} aria-hidden="true" /> Calculadora de pérdidas por paradas</h3>
        <p className="mt-1 text-sm text-carbon/75">¿Cuánto le cuesta a su planta cada hora que una máquina se detiene sin planearlo?</p>

        <div className="mt-4 grid gap-4 sm:grid-cols-2">
          <div>
            <label htmlFor="calc-sector" className="text-sm font-semibold">Sector</label>
            <select id="calc-sector" value={sector} onChange={(e) => setSector(e.target.value)} className={field}>
              {sectores.map((s) => <option key={s}>{s}</option>)}
            </select>
          </div>
          <div>
            <label htmlFor="calc-causa" className="text-sm font-semibold">Causa principal de las paradas</label>
            <select id="calc-causa" value={causa} onChange={(e) => setCausa(e.target.value)} className={field}>
              {causas.map((c) => <option key={c}>{c}</option>)}
            </select>
          </div>
        </div>
        <div className="mt-4">
          <label htmlFor="calc-horas" className="text-sm font-semibold">Horas de parada no planificada al mes</label>
          <input id="calc-horas" type="number" inputMode="decimal" min="0" value={horas} onChange={(e) => setHoras(e.target.value)} className={field} />
        </div>
        <div className="mt-4 grid gap-4 sm:grid-cols-2">
          <div>
            <label htmlFor="calc-prod" className="text-sm font-semibold">Producción por hora (S/)</label>
            <input id="calc-prod" type="number" inputMode="decimal" min="0" value={produccion} onChange={(e) => setProduccion(e.target.value)} className={field} />
            <p className="mt-1 text-xs text-carbon/70">Lo que la línea deja de vender en una hora.</p>
          </div>
          <div>
            <label htmlFor="calc-fijo" className="text-sm font-semibold">Personal y energía por hora (S/)</label>
            <input id="calc-fijo" type="number" inputMode="decimal" min="0" value={fijo} onChange={(e) => setFijo(e.target.value)} className={field} />
            <p className="mt-1 text-xs text-carbon/70">Lo que se sigue pagando aunque no se produzca.</p>
          </div>
        </div>
        {error && <p role="alert" className="mt-3 text-sm font-medium text-red-700">{error}</p>}
        <button type="submit" className="mt-5 inline-flex min-h-12 items-center gap-2 rounded bg-amarillo px-6 font-bold text-carbon">
          <Calculator size={18} aria-hidden="true" /> Calcular
        </button>
        <p className="mt-3 text-xs text-carbon/60">Guardamos de forma anónima el sector, la causa y un rango del resultado para mejorar el servicio. No pedimos nombres.</p>
      </form>

      <div aria-live="polite" className="rounded-lg bg-carbon p-6 text-white">
        {!resultado ? (
          <div>
            <p className="text-sm font-bold uppercase tracking-widest text-amarillo">Cómo se calcula</p>
            <p className="mt-3 text-white/85">Pérdida mensual = horas paradas × (producción por hora + personal y energía por hora).</p>
            <p className="mt-2 text-white/85">Ejemplo: 20 h × (S/ 3,000 + S/ 500) = <strong className="text-amarillo">S/ 70,000 al mes</strong>.</p>
            <p className="mt-6 text-white/70">Llene sus datos y pulse “Calcular”.</p>
          </div>
        ) : (
          <div>
            <p className="text-sm font-bold uppercase tracking-widest text-amarillo">Su resultado</p>
            <dl className="mt-4 space-y-4">
              <div><dt className="text-white/75">Pérdida al mes</dt><dd className="font-titulo text-3xl font-extrabold">{soles(resultado.mensual)}</dd></div>
              <div><dt className="text-white/75">Pérdida al año</dt><dd className="font-titulo text-4xl font-extrabold text-amarillo">{soles(resultado.anual)}</dd></div>
              <div><dt className="text-white/75">Ahorro posible al año con 15 % menos paradas*</dt><dd className="font-titulo text-3xl font-extrabold">{soles(resultado.ahorro)}</dd></div>
            </dl>
            <a href={waLink(mensajeWa)} target="_blank" rel="noopener noreferrer" className="mt-6 inline-flex min-h-12 items-center gap-2 rounded bg-amarillo px-6 font-bold text-carbon">
              <MessageCircle size={18} aria-hidden="true" /> Hablar con un ingeniero
            </a>
            <p className="mt-4 text-xs text-white/60">*El 15 % es una cifra ilustrativa (proyecto académico, empresa ficticia). El resultado real depende de cada planta.</p>
          </div>
        )}
      </div>
    </div>
  );
}
