import { HeroHeader } from "@/components/header";
import HeroSection from "@/components/hero-section";
import StickyFooter from "@/components/ui/sticky-footer";

export default function Home() {
  return (
    <>
      <main className="relative z-10 min-h-screen bg-background">
        <HeroHeader />
        <HeroSection />
      </main>
      <StickyFooter />
    </>
  );
}
