import Header from '@/components/Header';
import HeroSection from '@/components/HeroSection';
import PawSnapGenerator from '@/components/PawSnapGenerator';
import StatsSection from '@/components/StatsSection';
import FeaturesSection from '@/components/FeaturesSection';
import Footer from '@/components/Footer';

export default function Home() {
  return (
    <main className="min-h-screen">
      <Header />
      <HeroSection />
      <PawSnapGenerator />
      <StatsSection />
      <FeaturesSection />
      <Footer />
    </main>
  );
}
