import RevealInit from "./components/RevealInit";
import Nav from "./components/Nav";
import Hero from "./components/Hero";
import Aisles from "./components/Aisles";
import ValueLedger from "./components/ValueLedger";
import Visit from "./components/Visit";
import Footer from "./components/Footer";

export default function Page() {
  return (
    <>
      <RevealInit />
      <Nav />
      <main>
        <Hero />
        <Aisles />
        <ValueLedger />
        <Visit />
      </main>
      <Footer />
    </>
  );
}
