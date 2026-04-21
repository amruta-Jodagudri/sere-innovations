import Header from "@/components/Header";
import Hero from "@/components/sections/Hero";
import Problem from "@/components/sections/Problem";
import Solution from "@/components/sections/Solution";
import Features from "@/components/sections/Features";
import Benefits from "@/components/sections/Benefits";
import Trust from "@/components/sections/Trust";
import Audience from "@/components/sections/Audience";
import CTA from "@/components/sections/CTA";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <main className="min-h-screen bg-background">
      <Header />
      <Hero />
      <Problem />
      <Solution />
      <Features />
      <Benefits />
      <Trust />
      <Audience />
      <CTA />
      <Footer />
    </main>
  );
}
