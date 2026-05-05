import { createFileRoute } from "@tanstack/react-router";
import { Navbar } from "@/components/Navbar";
import { Hero } from "@/components/Hero";
import { Features } from "@/components/Features";
import { Showcase } from "@/components/Showcase";
import { Benefits } from "@/components/Benefits";
import { Reviews } from "@/components/Reviews";
import { CTA } from "@/components/CTA";
import { FAQ } from "@/components/FAQ";
import { Footer } from "@/components/Footer";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Aurevra — Intelligent commerce, premium by design" },
      { name: "description", content: "Aurevra blends market intelligence with luxury commerce design — see, sell and scale with the elegance of a premium product launch." },
      { property: "og:title", content: "Aurevra — Intelligent commerce, premium by design" },
      { property: "og:description", content: "See, sell and scale with the elegance of a luxury product launch." },
    ],
  }),
  component: Index,
});

function Index() {
  return (
    <main className="relative min-h-screen overflow-x-clip">
      <Navbar />
      <Hero />
      <Features />
      <Showcase />
      <Benefits />
      <Reviews />
      <CTA />
      <FAQ />
      <Footer />
    </main>
  );
}
