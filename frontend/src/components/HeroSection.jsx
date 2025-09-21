import React from 'react';
import { ArrowDown, Sparkles } from 'lucide-react';

const HeroSection = ({ data }) => {
  const scrollToAbout = () => {
    document.getElementById('about').scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section id="hero" className="hero-section min-h-screen flex items-center justify-center relative">
      <div 
        className="hero-bg absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{ backgroundImage: `url(${data.profile.bannerImage})` }}
      >
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-[#FAEDCB]/20 to-[#C9E4DE]/30"></div>
      </div>
      
      <div className="relative z-10 text-center max-w-4xl mx-auto px-6">
        <div className="glass-card p-8 rounded-3xl mb-8">
          <div className="flex items-center justify-center mb-6">
            <img 
              src={data.profile.logo} 
              alt="Kerry Leigh du Plessis Logo" 
              className="w-32 h-32 rounded-full shadow-lg"
            />
          </div>
          
          <div className="flex items-center justify-center mb-4">
            <Sparkles className="w-8 h-8 text-[#DBCDF0] mr-2 animate-pulse" />
            <h1 className="text-5xl md:text-6xl font-bold bg-gradient-to-r from-[#DBCDF0] to-[#F2C6DE] bg-clip-text text-transparent">
              {data.profile.name}
            </h1>
            <Sparkles className="w-8 h-8 text-[#F2C6DE] ml-2 animate-pulse" />
          </div>
          
          <h2 className="text-2xl md:text-3xl font-semibold text-gray-700 mb-4">
            {data.profile.title}
          </h2>
          
          <p className="text-lg text-gray-600 mb-6 italic">
            {data.profile.tagline}
          </p>
          
          <div className="fun-fact-bubble inline-block p-4 rounded-full bg-[#C6DEF1]/30 backdrop-blur-sm border border-[#C6DEF1]/50">
            <p className="text-sm text-gray-700">
              🧠 Currently collecting hats: AI Generalist is the newest addition!
            </p>
          </div>
        </div>
        
        <button 
          onClick={scrollToAbout}
          className="scroll-button group"
          aria-label="Scroll to about section"
        >
          <ArrowDown className="w-6 h-6 group-hover:translate-y-1 transition-transform" />
        </button>
      </div>
      
      {/* Floating bubbles */}
      <div className="floating-bubbles">
        <div className="bubble bubble-1"></div>
        <div className="bubble bubble-2"></div>
        <div className="bubble bubble-3"></div>
        <div className="bubble bubble-4"></div>
        <div className="bubble bubble-5"></div>
      </div>
    </section>
  );
};

export default HeroSection;