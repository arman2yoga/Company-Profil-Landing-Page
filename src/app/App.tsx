import { useState, useEffect } from "react";
import { Header } from "./components/Header";
import { Hero } from "./components/Hero";
import { TrustBanner } from "./components/TrustBanner";
import { Services } from "./components/Services";
import { Products } from "./components/Products";
import { AboutUs } from "./components/AboutUs";
import { QualityAssurance } from "./components/QualityAssurance";
import { Contact } from "./components/Contact";
import { Footer } from "./components/Footer";
import { WhatsAppWidget } from "./components/WhatsAppWidget";

const SECTIONS = ["home", "about", "products", "services", "quality", "contact"];

export default function App() {
  const [activeSection, setActiveSection] = useState("home");

  useEffect(() => {
    const observers: IntersectionObserver[] = [];

    SECTIONS.forEach((id) => {
      const el = document.getElementById(id);
      if (!el) return;
      const obs = new IntersectionObserver(
        ([entry]) => {
          if (entry.isIntersecting) setActiveSection(id);
        },
        { threshold: 0.3 }
      );
      obs.observe(el);
      observers.push(obs);
    });

    return () => observers.forEach((o) => o.disconnect());
  }, []);

  return (
    <div className="min-h-screen font-sans" style={{ fontFamily: "'Inter', 'Roboto', system-ui, sans-serif" }}>
      <Header activeSection={activeSection} />
      <main>
        <Hero />
        <TrustBanner />
        <Services />
        <Products />
        <AboutUs />
        <QualityAssurance />
        <Contact />
      </main>
      <Footer />
      <WhatsAppWidget />
    </div>
  );
}
