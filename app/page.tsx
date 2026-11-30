import React from "react";
import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import Capabilities from "@/components/Capabilities";
import Stats from "@/components/Stats";
import Portfolio from "@/components/Portfolio";
import CTA from "@/components/CTA";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <div className="min-h-screen flex flex-col bg-background-primary text-text-primary selection:bg-brand-primary selection:text-white">
      <Navbar />
      <main className="flex-1">
        <Hero />
        <Capabilities />
        <Stats />
        <Portfolio />
        <CTA />
      </main>
      <Footer />
    </div>
  );
}