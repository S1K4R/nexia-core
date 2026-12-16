import Link from "next/link";
import { Plug, Tags, Archive, BellRing, ArrowRight, MessageCircle, TrendingDown, Clock, ShieldCheck, Wrench } from "lucide-react";
import LogoFull from "@/components/LogoFull";
import Reveal from "@/components/Reveal";
import Calculadora from "@/components/Calculadora";
import WhatsAppButton from "@/components/WhatsAppButton";
import NexiaBot from "@/components/NexiaBot";
import { config, waLink } from "@/lib/config";

export const metadata = {
  title: "Nexia Core para su planta | Vista simple",
  description:
    "Evite paradas no planificadas: sus máquinas le avisan antes de fallar. Explicado en 30 segundos. Proyecto académico (empresa ficticia).",
  alternates: { canonical: "/clientes" },
};

// Los 4 pasos en lenguaje de negocio (fuente: bóveda, 20-Soluciones-4.0/Arquitectura_4_Pasos)
const pasos = [
  { icon: Plug, verbo: "Ver", titulo: "Conectamos sus máquinas", texto: "Leemos lo que pasa en su planta, segundo a segundo, sin detener la producción ni llenar formatos a mano." },
  { icon: Tags, verbo: "Entender", titulo: "Ordenamos la información", texto: "Cada dato queda ligado a su línea, turno y lote, para saber dónde y cuándo ocurre cada problema." },
  { icon: Archive, verbo: "Recordar", titulo: "Guardamos la memoria de la planta", texto: "Años de operación a la mano para comparar turnos, encontrar causas y responder auditorías." },
  { icon: BellRing, verbo: "Adelantarse", titulo: "Le avisamos antes de la falla", texto: "Detectamos las señales que aparecen antes de una avería, para que usted programe el arreglo y no lo sufra." },
];

const beneficios = [
  { icon: TrendingDown, titulo: "Menos paradas no planificadas", texto: "Repare en la fecha que usted elige, no cuando la máquina se detiene." },
  { icon: Clock, titulo: "Decisiones más rápidas", texto: "Lo que pasa en planta, visible el mismo día para gerencia." },
  { icon: Wrench, titulo: "Mantenimiento cuando hace falta", texto: "Según el estado real del equipo, no solo por calendario." },
  { icon: ShieldCheck, titulo: "Sin riesgo para su operación", texto: "Solo leemos datos: no tocamos el control de sus máquinas." },
];

// Casos de ejemplo (fuente: bóveda, 30-Clientes-Y-Feedback/Caso_Exito_*). Cifras ilustrativas.
const casos = [
  {
    sector: "Ensambladora de equipos electrónicos",
    antes: "Los defectos se descubrían al final del día, cuando ya no había nada que hacer.",
    resultados: ["≈30 % menos productos reprocesados", "≈20 % menos paradas no planificadas"],
    cita: "Ahora la línea nos avisa en el momento.",
  },
  {
    sector: "Laboratorio farmacéutico",
    antes: "Registros en papel y una semana de trabajo para preparar cada auditoría.",
    resultados: ["Auditorías listas en menos de 1 día (antes ≈5)", "≈40 % menos lotes con desviaciones"],
    cita: "La auditoría ahora se resuelve con un reporte.",
  },
  {
    sector: "Centro de datos corporativo",
    antes: "Fallas de aire acondicionado que ponían en riesgo los servidores.",
    resultados: ["Cero caídas por falla de enfriamiento", "≈12 % menos consumo de energía en enfriamiento"],
    cita: "Supimos que un equipo iba a fallar dos semanas antes.",
  },
];

function Encabezado() {
  return (
    <header className="sticky top-0 z-50 bg-carbon/95 text-white backdrop-blur">
      <nav aria-label="Principal" className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-3 px-5">
        <Link href="/clientes" aria-label="Nexia Core, vista simple" className="flex items-center rounded bg-white px-2 py-1 shadow-sm">
          <LogoFull height={36} className="h-9 w-auto" />
        </Link>
        <Link href="/" className="inline-flex min-h-11 items-center rounded border border-white/30 px-3 text-sm font-medium hover:border-amarillo hover:text-amarillo">
          Ver versión técnica
        </Link>
      </nav>
    </header>
  );
}

export default function Clientes() {
  return (
    <>
      <Encabezado />
      <main>
        {/* 1. Promesa de valor */}
        <section className="grid-bg pb-16 pt-14 md:pb-20 md:pt-20">
          <div className="mx-auto max-w-4xl px-5 text-center">
            <p className="mb-4 inline-flex rounded-full bg-carbon px-3 py-1 text-xs font-semibold tracking-wide text-amarillo">PARA GERENTES DE PLANTA</p>
            <h1 className="text-4xl font-extrabold leading-tight sm:text-5xl">
              Sus máquinas le avisan <span className="bg-amarillo px-2 [box-decoration-break:clone]">antes de fallar</span>
            </h1>
            <p className="mx-auto mt-5 max-w-2xl text-lg leading-relaxed text-carbon/85">
              Evite paradas no planificadas y tome decisiones con datos reales de su planta, sin cambiar sus máquinas actuales.
            </p>
            <div className="mt-8 flex flex-wrap justify-center gap-3">
              <a href="#calculadora" className="btn-accent inline-flex min-h-12 items-center gap-2 rounded bg-amarillo px-6 font-bold text-carbon">
                Calcule cuánto pierde hoy <ArrowRight size={18} />
              </a>
              <a href={waLink(config.mensajeDemo)} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-12 items-center gap-2 rounded border-2 border-carbon px-6 font-bold transition hover:bg-carbon hover:text-white">
                <MessageCircle size={18} /> Solicitar una demo
              </a>
            </div>
          </div>
        </section>

        {/* 2. Cómo funciona: 4 pasos */}
        <section aria-labelledby="como" className="bg-white py-16">
          <div className="mx-auto max-w-6xl px-5">
            <Reveal>
              <p className="text-sm font-bold uppercase tracking-widest text-carbon/70">Cómo funciona</p>
              <h2 id="como" className="mt-2 text-3xl font-extrabold sm:text-4xl">Cuatro pasos: ver, entender, recordar y adelantarse</h2>
            </Reveal>
            <ol className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
              {pasos.map((p, i) => (
                <li key={p.verbo}>
                  <Reveal delay={i * 0.1} className="flex h-full flex-col rounded-lg border border-estructura bg-white p-5 shadow-sm">
                    <div className="flex items-center gap-3">
                      <span className="flex h-12 w-12 items-center justify-center rounded-full bg-amarillo">
                        <p.icon size={24} aria-hidden="true" />
                      </span>
                      <span className="font-titulo text-sm font-bold uppercase tracking-widest text-carbon/70">{i + 1}. {p.verbo}</span>
                    </div>
                    <h3 className="mt-4 text-lg font-bold">{p.titulo}</h3>
                    <p className="mt-2 text-sm leading-relaxed text-carbon/85">{p.texto}</p>
                  </Reveal>
                </li>
              ))}
            </ol>
          </div>
        </section>

        {/* 3. Qué gana usted */}
        <section aria-labelledby="gana" className="grid-bg bg-estructura/40 py-16">
          <div className="mx-auto max-w-6xl px-5">
            <Reveal>
              <p className="text-sm font-bold uppercase tracking-widest text-carbon/70">Resultado esperado</p>
              <h2 id="gana" className="mt-2 text-3xl font-extrabold sm:text-4xl">Qué gana su planta</h2>
            </Reveal>
            <ul className="mt-10 grid gap-5 sm:grid-cols-2">
              {beneficios.map((b, i) => (
                <li key={b.titulo}>
                  <Reveal delay={i * 0.08} className="flex h-full gap-4 rounded-lg border-l-8 border-amarillo bg-white p-5">
                    <b.icon className="mt-1 shrink-0" size={26} aria-hidden="true" />
                    <div>
                      <h3 className="text-lg font-bold">{b.titulo}</h3>
                      <p className="mt-1 text-carbon/85">{b.texto}</p>
                    </div>
                  </Reveal>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* 4. Casos de ejemplo */}
        <section aria-labelledby="casos" className="bg-white py-16">
          <div className="mx-auto max-w-6xl px-5">
            <Reveal>
              <p className="text-sm font-bold uppercase tracking-widest text-carbon/70">Casos de ejemplo</p>
              <h2 id="casos" className="mt-2 text-3xl font-extrabold sm:text-4xl">Plantas como la suya, a los 6 meses</h2>
            </Reveal>
            <div className="mt-10 grid gap-5 lg:grid-cols-3">
              {casos.map((c, i) => (
                <Reveal key={c.sector} delay={i * 0.1} className="h-full">
                  <article className="flex h-full flex-col rounded-lg border border-estructura bg-white p-6 shadow-sm">
                    <h3 className="text-lg font-bold">{c.sector}</h3>
                    <p className="mt-3 text-sm text-carbon/75"><strong className="text-carbon">Antes:</strong> {c.antes}</p>
                    <ul className="mt-4 space-y-2">
                      {c.resultados.map((r) => (
                        <li key={r} className="rounded bg-amarillo/20 px-3 py-2 font-semibold">{r}</li>
                      ))}
                    </ul>
                    <blockquote className="mt-auto pt-5 text-sm italic text-carbon/80">“{c.cita}”</blockquote>
                  </article>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        {/* 5. Llamada a la acción: calculadora + NexiaBot */}
        <section id="calculadora" aria-labelledby="calc" className="bg-estructura/40 py-16">
          <div className="mx-auto max-w-6xl px-5">
            <Reveal>
              <p className="text-sm font-bold uppercase tracking-widest text-carbon/70">Siguiente paso</p>
              <h2 id="calc" className="mt-2 text-3xl font-extrabold sm:text-4xl">¿Cuánto le cuesta hoy una parada?</h2>
              <p className="mt-3 max-w-3xl text-lg text-carbon/85">Ingrese unos pocos datos de su planta y vea su pérdida estimada en segundos. Si tiene dudas, pregúntele a NexiaBot, el asistente del botón amarillo de abajo a la derecha.</p>
            </Reveal>
            <div className="mt-10"><Reveal><Calculadora /></Reveal></div>
          </div>
        </section>

        {/* 6. Puente a la vista técnica */}
        <section className="bg-carbon py-14 text-white">
          <div className="mx-auto flex max-w-6xl flex-col items-start gap-5 px-5 md:flex-row md:items-center md:justify-between">
            <div>
              <h2 className="text-2xl font-extrabold">¿Su equipo técnico quiere el detalle?</h2>
              <p className="mt-2 text-white/80">Protocolos, herramientas y arquitectura completa en la versión técnica.</p>
            </div>
            <Link href="/#fases" className="btn-accent inline-flex min-h-12 items-center gap-2 rounded bg-amarillo px-6 font-bold text-carbon">
              Ver versión técnica <ArrowRight size={18} />
            </Link>
          </div>
        </section>
      </main>
      <footer className="bg-carbon pb-24 text-white/80">
        <div className="mx-auto flex max-w-6xl flex-col gap-2 border-t border-white/10 px-5 pt-6 text-sm sm:flex-row sm:justify-between">
          <span>© 2026 Nexia Core · {config.correo} · {config.telefono}</span>
          <span>Casos y cifras ilustrativos. Proyecto académico, empresa ficticia.</span>
        </div>
      </footer>
      <WhatsAppButton />
      <NexiaBot />
    </>
  );
}
