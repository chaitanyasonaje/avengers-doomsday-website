import Navbar from "./components/Navbar";
import Loader from "./components/Loader";
import SmoothScroll from "./components/SmoothScroll";
import FrameHero from "./components/FrameHero";
import OriginSection from "./components/OriginSection";
import DoomSanctum3D from "./components/three/DoomSanctum3D";
import CharactersSection from "./components/CharactersSection";
import SuitsSection from "./components/SuitsSection";
import PowersSection from "./components/PowersSection";
import GallerySection from "./components/GallerySection";
import VillainsSection from "./components/VillainsSection";
import CTASection from "./components/CTASection";
import TrailersSection from "./components/TrailersSection";
import QuoteSection from "./components/QuoteSection";

export default function Home() {
  return (
    <main className="grain" style={{ background: "#040608" }}>
      <SmoothScroll />
      <Loader />
      <Navbar />
      <FrameHero />
      <OriginSection />
      <DoomSanctum3D />
      <CharactersSection />
      <SuitsSection />
      <PowersSection />
      <GallerySection />
      <VillainsSection />
      <CTASection />
      <TrailersSection />
      <QuoteSection />
    </main>
  );
}
