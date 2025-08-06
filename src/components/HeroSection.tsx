'use client';

import { ChevronDown, Sparkles } from 'lucide-react';

export default function HeroSection() {
  const scrollToGenerator = () => {
    const generatorSection = document.getElementById('generator');
    if (generatorSection) {
      generatorSection.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section 
      id="home" 
      className="relative min-h-screen flex items-center justify-center overflow-hidden gradient-primary"
    >
      {/* Animated background elements */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-20 left-10 w-20 h-20 bg-white/10 rounded-full animate-pulse"></div>
        <div className="absolute top-1/3 right-20 w-32 h-32 bg-white/5 rounded-full animate-pulse"></div>
        <div className="absolute bottom-1/4 left-1/4 w-16 h-16 bg-white/10 rounded-full animate-pulse"></div>
        <div className="absolute top-1/2 right-1/3 w-24 h-24 bg-white/5 rounded-full animate-pulse"></div>
      </div>

      {/* Main content */}
      <div className="relative z-10 text-center px-4 sm:px-6 lg:px-8 max-w-4xl mx-auto">
        <div className="fade-in-up">
          <h1 className="text-5xl sm:text-6xl lg:text-7xl font-bold text-white mb-6 leading-tight">
            Random Pet
            <br />
            <span className="text-yellow-300">Image Generator</span>
          </h1>
          
          <p className="text-xl sm:text-2xl text-white/90 mb-8 max-w-2xl mx-auto leading-relaxed">
            Generate adorable dog and cat images with custom captions instantly.
            <br />
            Perfect for social media, presentations, or just for fun!
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <button
              onClick={scrollToGenerator}
              className="uiverse-btn text-lg px-8 py-4 flex items-center space-x-2"
            >
              <Sparkles size={20} />
              <span>Get Started</span>
            </button>
            
            <a
              href="#features"
              className="text-white hover:text-yellow-300 font-semibold transition-colors duration-200 text-lg"
            >
              Learn More →
            </a>
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 text-center">
        <button
          onClick={scrollToGenerator}
          className="text-white/70 hover:text-white transition-colors duration-200 animate-bounce"
          aria-label="Scroll to generator"
        >
          <ChevronDown size={32} />
        </button>
      </div>
    </section>
  );
}
