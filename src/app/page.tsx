import Hero from "@/components/Hero";
import Philosophy from "@/components/Philosophy";
import SelectedWork from "@/components/SelectedWork";
import TechnicalMastery from "@/components/TechnicalMastery";
import Experience from "@/components/Experience";
import Contact from "@/components/Contact";

export default function Home() {
  return (
    <main className="min-h-screen bg-[var(--background)]">
      <Hero />
      <Philosophy />
      <SelectedWork />
      <TechnicalMastery />
      <Experience />
      <Contact />
    </main>
  );
}
