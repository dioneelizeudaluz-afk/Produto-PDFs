import TopBar from './components/TopBar';
import Hero from './components/Hero';
import AlbumsShowcase from './components/AlbumsShowcase';
import EmotionalSection from './components/EmotionalSection';
import InteriorPages from './components/InteriorPages';
import HowItWorks from './components/HowItWorks';
import Benefits from './components/Benefits';
import Offer from './components/Offer';
import Trust from './components/Trust';
import FAQ from './components/FAQ';
import FinalCTA from './components/FinalCTA';
import Footer from './components/Footer';
import StickyMobileCTA from './components/StickyMobileCTA';

export default function App() {
  return (
    <div className="min-h-screen bg-cream text-ink font-sans">
      <TopBar />
      <main>
        <Hero />
        <AlbumsShowcase />
        <EmotionalSection />
        <InteriorPages />
        <HowItWorks />
        <Benefits />
        <Offer />
        <Trust />
        <FAQ />
        <FinalCTA />
      </main>
      <Footer />
      <StickyMobileCTA />
    </div>
  );
}