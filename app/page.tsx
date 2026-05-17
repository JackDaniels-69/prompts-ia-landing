"use client";
import Background from "./components/Background";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import TrustBar from "./components/TrustBar";
import Benefits from "./components/Benefits";
import PromptsSection from "./components/PromptsSection";
import LearnSection from "./components/LearnSection";
import Pricing from "./components/Pricing";
import FAQ from "./components/FAQ";
import FinalCTA from "./components/FinalCTA";
import Footer from "./components/Footer";
import RevealProvider from "./components/RevealProvider";

export default function Home() {
  return (
    <RevealProvider>
      <Background />
      <Navbar />
      <main>
        <Hero />
        <TrustBar />
        <Benefits />
        <PromptsSection />
        <LearnSection />
        <Pricing />
        <FAQ />
        <FinalCTA />
      </main>
      <Footer />
    </RevealProvider>
  );
}
