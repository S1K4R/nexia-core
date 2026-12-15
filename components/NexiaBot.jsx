"use client";
import { useEffect, useRef, useState } from "react";
import { Bot, X, Send, UserRound } from "lucide-react";

const SALUDO = {
  rol: "bot",
  texto: "Hola, soy NexiaBot, el asistente virtual de Nexia Core. ¿En qué puedo ayudarle hoy?",
};

const SUGERENCIAS = [
  "¿Qué hace Nexia Core?",
  "¿Cómo predicen las fallas?",
  "¿Cómo funciona la calculadora?",
  "Quiero una cotización",
];

export default function NexiaBot() {
  const [abierto, setAbierto] = useState(false);
  const [mensajes, setMensajes] = useState([SALUDO]);
  const [texto, setTexto] = useState("");
  const [cargando, setCargando] = useState(false);
  const fin = useRef(null);
  const entrada = useRef(null);

  useEffect(() => { fin.current?.scrollIntoView({ behavior: "smooth" }); }, [mensajes, cargando]);
  useEffect(() => { if (abierto) entrada.current?.focus(); }, [abierto]);
  useEffect(() => {
    const esc = (e) => e.key === "Escape" && setAbierto(false);
    window.addEventListener("keydown", esc);
    return () => window.removeEventListener("keydown", esc);
  }, []);

  const enviar = async (pregunta) => {
    const q = (pregunta ?? texto).trim();
    if (!q || cargando) return;
    setTexto("");
    const nuevos = [...mensajes, { rol: "usuario", texto: q }];
    setMensajes(nuevos);
    setCargando(true);
    try {
      const r = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        // El saludo no se envía: solo la conversación real.
        body: JSON.stringify({ mensajes: nuevos.slice(1).map(({ rol, texto }) => ({ rol, texto })) }),
      });
      const j = await r.json().catch(() => ({}));
      setMensajes((m) => [...m, { rol: "bot", texto: j.texto || "No pude responder. Inténtelo de nuevo.", fuentes: j.fuentes || [], derivadoA: j.derivadoA }]);
    } catch {
      setMensajes((m) => [...m, { rol: "bot", texto: "No hay conexión en este momento. Inténtelo de nuevo." }]);
    } finally {
      setCargando(false);
    }
  };

  return (
    <>
      {abierto && (
        <section
          role="dialog"
          aria-label="Chat con NexiaBot"
          className="fixed inset-x-2 bottom-36 z-50 flex max-h-[calc(100dvh-10rem)] flex-col overflow-hidden rounded-xl border border-estructura bg-white shadow-2xl sm:inset-x-auto sm:right-6 sm:bottom-40 sm:h-[34rem] sm:w-96"
        >
          <header className="flex items-center gap-3 bg-carbon px-4 py-3 text-white">
            <span className="flex h-9 w-9 items-center justify-center rounded-full bg-amarillo text-carbon"><Bot size={20} aria-hidden="true" /></span>
            <div className="flex-1">
              <p className="font-titulo font-bold leading-tight">NexiaBot</p>
              <p className="text-xs text-white/70">Asistente virtual · responde con la base de conocimiento de Nexia Core</p>
            </div>
            <button onClick={() => setAbierto(false)} aria-label="Cerrar chat" className="rounded p-1 hover:bg-white/10"><X size={20} /></button>
          </header>

          <div className="flex-1 space-y-3 overflow-y-auto bg-estructura/40 px-3 py-4" aria-live="polite">
            {mensajes.map((m, i) => (
              <div key={i} className={m.rol === "usuario" ? "flex justify-end" : "flex justify-start"}>
                <div className={`max-w-[85%] whitespace-pre-line rounded-lg px-3 py-2 text-sm ${m.rol === "usuario" ? "bg-carbon text-white" : "border border-estructura bg-white"}`}>
                  {m.texto}
                  {m.derivadoA && (
                    <p className="mt-2 flex items-center gap-1 rounded bg-amarillo/20 px-2 py-1 text-xs font-semibold text-carbon">
                      <UserRound size={14} aria-hidden="true" /> Derivación simulada (prototipo): no se envió ningún aviso real.
                    </p>
                  )}
                  {m.fuentes?.length > 0 && (
                    <p className="mt-2 border-t border-estructura pt-1 text-[11px] text-carbon/60">
                      Fuentes: {m.fuentes.map((f) => f.nota + (f.origen === "simulado" ? " (caso de ejemplo)" : "")).join(" · ")}
                    </p>
                  )}
                </div>
              </div>
            ))}
            {mensajes.length === 1 && (
              <div className="flex flex-wrap gap-2 pt-1">
                {SUGERENCIAS.map((s) => (
                  <button key={s} onClick={() => enviar(s)} className="rounded-full border border-carbon/30 bg-white px-3 py-1 text-xs hover:border-amarillo hover:bg-amarillo/10">{s}</button>
                ))}
              </div>
            )}
            {cargando && <p className="text-xs text-carbon/60">NexiaBot está escribiendo…</p>}
            <div ref={fin} />
          </div>

          <form onSubmit={(e) => { e.preventDefault(); enviar(); }} className="flex gap-2 border-t border-estructura p-2">
            <label htmlFor="nexiabot-texto" className="sr-only">Escriba su pregunta</label>
            <input
              id="nexiabot-texto"
              ref={entrada}
              value={texto}
              onChange={(e) => setTexto(e.target.value)}
              maxLength={600}
              placeholder="Escriba su pregunta…"
              className="flex-1 rounded border-2 border-estructura px-3 py-2 text-sm focus:border-carbon"
            />
            <button type="submit" disabled={cargando || !texto.trim()} aria-label="Enviar" className="rounded bg-amarillo px-3 text-carbon disabled:opacity-50"><Send size={18} /></button>
          </form>
          <p className="px-3 pb-2 text-[10px] text-carbon/60">Prototipo académico. No guardamos su conversación. Los casos de clientes son ejemplos.</p>
        </section>
      )}

      <button
        onClick={() => setAbierto((a) => !a)}
        aria-label={abierto ? "Cerrar NexiaBot" : "Abrir NexiaBot, asistente virtual"}
        title="Pregúntale a NexiaBot"
        className="group fixed bottom-20 right-4 z-50 flex h-14 w-14 items-center justify-center rounded-full bg-amarillo text-carbon shadow-lg transition hover:scale-105 sm:bottom-24 sm:right-6"
      >
        {abierto ? <X size={26} aria-hidden="true" /> : <Bot size={28} aria-hidden="true" />}
        {!abierto && (
          <span className="pointer-events-none absolute right-16 hidden whitespace-nowrap rounded bg-carbon px-3 py-1.5 text-sm text-white opacity-0 transition group-hover:opacity-100 group-focus-visible:opacity-100 sm:block">
            Pregúntale a NexiaBot
          </span>
        )}
      </button>
    </>
  );
}
