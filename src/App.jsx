import Hero from './components/Hero';
import AlbumGrid from './components/AlbumGrid';
import MiniStory from './components/MiniStory';
import OfferBlock from './components/OfferBlock';
import FAQ from './components/FAQ';
import Footer from './components/Footer';
import StickyCTA from './components/StickyCTA';

export default function App() {
  return (
    <div className="min-h-screen bg-cream text-ink font-sans">
      <main>
        <Hero />
        <AlbumGrid />
        <MiniStory />
        <OfferBlock />
        <FAQ />
      </main>
      <Footer />
      <StickyCTA />
    </div>
  );
}