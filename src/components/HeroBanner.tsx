
import React from 'react';
import { Button } from "@/components/ui/button";

const HeroBanner = () => {
  return (
    <section className="pt-32 pb-20 md:pt-40 md:pb-32 relative overflow-hidden bg-gradient-to-br from-tibet-blue/5 via-white to-tibet-yellow/5">
      <div className="absolute inset-0 z-0 opacity-15">
        <div className="absolute top-0 right-0 w-60 h-60 bg-tibet-red rounded-full blur-3xl -translate-y-1/2 translate-x-1/4"></div>
        <div className="absolute bottom-0 left-0 w-80 h-80 bg-tibet-blue rounded-full blur-3xl translate-y-1/3 -translate-x-1/3"></div>
      </div>
      
      {/* Tibetan Pattern Overlay */}
      <div className="absolute inset-0 z-0 opacity-5 bg-repeat" style={{ backgroundImage: "url('https://images.unsplash.com/photo-1466442929976-97f336a657be?auto=format&fit=crop&q=5')", backgroundSize: "200px" }}></div>
      
      {/* Decorative Elements */}
      <div className="absolute top-40 right-10 w-32 h-32 border-2 border-tibet-yellow/30 rounded-full"></div>
      <div className="absolute bottom-20 left-10 w-20 h-20 border-2 border-tibet-blue/30 rounded-full"></div>
      
      <div className="container mx-auto px-4 relative z-10">
        <div className="flex flex-col md:flex-row items-center">
          <div className="md:w-1/2 text-center md:text-left mb-10 md:mb-0 animate-fade-in" style={{ animationDelay: '0.1s' }}>
            <span className="inline-block bg-tibet-red/10 text-tibet-red px-4 py-1 rounded-full font-inter text-sm mb-4">Authentic Tibetan Heritage</span>
            <h1 className="font-playfair text-4xl md:text-5xl lg:text-6xl font-bold mb-6 tracking-tight">
              <span className="text-tibet-red">Tibetan</span> Cultural <br />& Spiritual Treasures
            </h1>
            <p className="text-gray-600 font-inter text-lg mb-8 max-w-xl mx-auto md:mx-0">
              Authentic handcrafted products embodying centuries of tradition, spirituality, and Tibetan craftsmanship
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center md:justify-start">
              <Button className="bg-tibet-red hover:bg-tibet-red/90 text-white px-8 py-6">
                Explore Collection
              </Button>
              <Button variant="outline" className="border-tibet-red text-tibet-red hover:bg-tibet-red/5 px-8 py-6">
                Our Story
              </Button>
            </div>
          </div>
          
          <div className="md:w-1/2 relative animate-fade-in" style={{ animationDelay: '0.3s' }}>
            <div className="aspect-[4/3] relative z-10 rounded-xl overflow-hidden shadow-xl">
              <img 
                src="https://images.unsplash.com/photo-1470071459604-3b5ec3a7fe05?auto=format&fit=crop&w=800" 
                alt="Tibetan mountains with prayer flags" 
                className="w-full h-full object-cover"
              />
            </div>
            
            {/* Decorative elements */}
            <div className="absolute -bottom-4 -right-4 w-32 h-32 bg-tibet-yellow/20 rounded-xl -z-10"></div>
            <div className="absolute -top-4 -left-4 w-20 h-20 bg-tibet-red/20 rounded-xl -z-10"></div>
            
            {/* Endless knot symbol */}
            <div className="absolute -bottom-10 right-10 w-20 h-20 text-tibet-red/40 flex items-center justify-center">
              <svg viewBox="0 0 100 100" className="w-full h-full">
                <path d="M30,30 L70,30 L70,70 L30,70 Z M20,20 L80,20 L80,80 L20,80 Z M40,40 L60,40 L60,60 L40,60 Z" 
                      stroke="currentColor" 
                      strokeWidth="3" 
                      fill="none" />
              </svg>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroBanner;
