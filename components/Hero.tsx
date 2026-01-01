import React from 'react';

const Hero: React.FC = () => {
  return (
    <section id="hero" className="relative h-screen w-full flex items-center justify-center overflow-hidden">
      {/* Background Image with Overlay */}
      <div className="absolute inset-0 z-0">
        <img 
          src="https://images.unsplash.com/photo-1504194951167-1721df2a433f?q=80&w=2070&auto=format&fit=crop" 
          alt="Goya Atmosphere" 
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-goya-900/60 mix-blend-multiply"></div>
        <div className="absolute inset-0 bg-black/20"></div>
      </div>

      {/* Content */}
      <div className="relative z-10 text-center px-4 max-w-4xl mx-auto text-stone-100">
        <span className="block text-gold-500 text-sm md:text-base tracking-[0.3em] uppercase mb-4 animate-fade-in-up">
          Doğanın Kalbinde
        </span>
        <h1 className="text-5xl md:text-7xl lg:text-8xl font-serif font-bold mb-6 tracking-tight animate-fade-in-up delay-100">
          GOYA
        </h1>
        <p className="text-lg md:text-xl font-light text-stone-200 mb-10 max-w-2xl mx-auto leading-relaxed animate-fade-in-up delay-200">
          Zamanın yavaşladığı, kahvenin en saf halinin doğayla buluştuğu yer. 
          Kendine has lezzetlerimizle ruhunuzu besleyin.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center animate-fade-in-up delay-300">
          <a 
            href="#menu" 
            className="px-8 py-3 bg-gold-500 text-goya-900 font-bold rounded-sm hover:bg-stone-100 transition-all duration-300 border border-transparent"
          >
            Menüyü Keşfet
          </a>
          <a 
            href="#ai-barista" 
            className="px-8 py-3 bg-transparent border border-stone-100 text-stone-100 font-medium rounded-sm hover:bg-stone-100 hover:text-goya-900 transition-all duration-300"
          >
            AI Barista'ya Sor
          </a>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-10 left-1/2 transform -translate-x-1/2 animate-bounce text-stone-300">
        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
        </svg>
      </div>
    </section>
  );
};

export default Hero;