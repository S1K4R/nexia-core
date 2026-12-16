import Reveal from "./Reveal";
import Calculadora from "./Calculadora";
import TestMadurez from "./TestMadurez";

export default function Herramientas() {
  return (
    <section id="calculadora" className="bg-estructura/40 py-20">
      <div className="mx-auto max-w-6xl px-5">
        <Reveal>
          <p className="text-sm font-bold uppercase tracking-widest text-carbon/70">Herramientas gratuitas</p>
          <h2 className="mt-2 text-3xl font-extrabold sm:text-4xl">¿Cuánto le cuestan las paradas de planta?</h2>
          <p className="mt-3 max-w-3xl text-lg text-carbon/85">Calcule su pérdida en segundos y descubra el nivel digital de su planta, antes de hablar con nosotros.</p>
        </Reveal>
        <div className="mt-10"><Reveal><Calculadora /></Reveal></div>
        <div className="mt-8"><Reveal><TestMadurez /></Reveal></div>
      </div>
    </section>
  );
}
