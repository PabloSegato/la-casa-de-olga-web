import "../styles/globals.css";

import { Navbar }      from "./layout/Navbar";
import { Footer }      from "./layout/Footer";
import { Hero }        from "./sections/Hero";
import { LaCasa }      from "./sections/LaCasa";
import { Galeria }     from "./sections/Galeria";
import { Experiencia } from "./sections/Experiencia";
import { Testimonios } from "./sections/Testimonios";
import { FAQ }         from "./sections/FAQ";
import { Contacto }    from "./sections/Contacto";

export default function App() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <LaCasa />
        <Galeria />
        <Experiencia />
        <Testimonios />
        <FAQ />
        <Contacto />
      </main>
      <Footer />
    </>
  );
}
