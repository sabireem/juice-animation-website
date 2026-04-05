import ScrollCanvas from "@/components/ScrollCanvas";
import Navbar from "@/components/Navbar";
import HighlightsSection from "@/components/HighlightsSection";
import HeritageSection from "@/components/HeritageSection";
import Footer from "@/components/Footer";
import ScrollProgress from "@/components/ScrollProgress";

export default function Home() {
  return (
    <main className="bg-[#050505] min-h-screen">
      <ScrollProgress />
      <Navbar />

      {/* Scroll-driven frame animation */}
      <ScrollCanvas />

      {/* Content sections */}
      <HighlightsSection />
      <HeritageSection />
      <Footer />
    </main>
  );
}
