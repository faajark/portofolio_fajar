import { Sidebar } from "@/components/ui/sidebar";
import { MouseGlow } from "@/components/ui/mouse-glow";
import { Hero } from "@/components/ui/hero";
import { AboutSection } from "@/components/ui/about";
import { ExperienceSection } from "@/components/ui/experience";
import { ContactSection } from "@/components/ui/contact";
import { Footer } from "@/components/ui/footer";

export default function Home() {
  return (
    <main className="relative min-h-screen bg-background text-foreground">
      <MouseGlow />
      <Sidebar />

      <div className="lg:pl-24">
        <Hero />
        <AboutSection />
        <ExperienceSection />
        <ContactSection />
        <Footer />
      </div>
    </main>
  );
}