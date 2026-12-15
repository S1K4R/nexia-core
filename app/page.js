import Header from "@/components/Header";
import Hero from "@/components/Hero";
import About from "@/components/About";
import Phases from "@/components/Phases";
import Herramientas from "@/components/Herramientas";
import Results from "@/components/Results";
import Footer from "@/components/Footer";
import WhatsAppButton from "@/components/WhatsAppButton";
import NexiaBot from "@/components/NexiaBot";

export default function Home() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <About />
        <Phases />
        <Herramientas />
        <Results />
      </main>
      <Footer />
      <WhatsAppButton />
      <NexiaBot />
    </>
  );
}
