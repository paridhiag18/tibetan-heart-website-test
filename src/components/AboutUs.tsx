
import React from 'react';

const AboutUs = () => {
  return (
    <section id="about" className="py-20 bg-white relative overflow-hidden">
      <div className="container mx-auto px-4">
        <div className="max-w-3xl mx-auto text-center mb-16 animate-fade-in" style={{ animationDelay: '0.1s' }}>
          <span className="inline-block bg-tibet-blue/10 text-tibet-blue px-4 py-1 rounded-full font-inter text-sm mb-4">Our Story</span>
          <h2 className="font-playfair text-3xl md:text-4xl font-bold mb-6">Preserving Tibetan Heritage</h2>
          <div className="w-24 h-1 bg-tibet-red mx-auto mb-6"></div>
          <p className="text-gray-600 font-inter">
            Discover the rich cultural tapestry behind Tibetan Tradition and our commitment to authentic craftsmanship.
          </p>
        </div>
        
        <div className="flex flex-col md:flex-row items-center gap-12">
          <div className="md:w-1/2 animate-fade-in" style={{ animationDelay: '0.2s' }}>
            <div className="relative">
              <div className="aspect-square rounded-xl overflow-hidden shadow-lg">
                <img 
                  src="https://images.unsplash.com/photo-1470071459604-3b5ec3a7fe05?auto=format&fit=crop&w=800" 
                  alt="Tibetan monastery in mountains" 
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="absolute -bottom-4 -right-4 w-full h-full border-2 border-tibet-yellow rounded-xl -z-10"></div>
              
              {/* Decorative element */}
              <div className="absolute -top-6 -left-6 w-12 h-12 bg-tibet-red rounded-full flex items-center justify-center">
                <span className="text-white font-playfair font-bold">TT</span>
              </div>
            </div>
          </div>
          
          <div className="md:w-1/2 animate-fade-in" style={{ animationDelay: '0.3s' }}>
            <h3 className="font-playfair text-2xl font-bold text-tibet-red mb-4">Our Journey & Mission</h3>
            <p className="text-gray-700 font-inter mb-6 leading-relaxed">
              Founded in 2010, Tibetan Tradition was born from a profound respect for Tibetan cultural heritage and spirituality. Our founder, inspired by travels through the Himalayan region, established relationships with local artisans to bring authentic Tibetan craftsmanship to a global audience.
            </p>
            <p className="text-gray-700 font-inter mb-6 leading-relaxed">
              Each product in our collection is carefully sourced and crafted using traditional methods passed down through generations. From vibrant Prayer Flags to intricately designed Lungta, every item carries the spiritual essence of its origins.
            </p>
            <div className="flex flex-col sm:flex-row gap-6 mb-8">
              <div className="flex items-center">
                <div className="w-12 h-12 bg-tibet-blue/10 rounded-full flex items-center justify-center mr-4">
                  <svg className="w-6 h-6 text-tibet-blue" viewBox="0 0 24 24" fill="none">
                    <path d="M9 12L11 14L15 10M21 12C21 16.9706 16.9706 21 12 21C7.02944 21 3 16.9706 3 12C3 7.02944 7.02944 3 12 3C16.9706 3 21 7.02944 21 12Z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </div>
                <span className="font-inter text-gray-700">Authentic Sourcing</span>
              </div>
              <div className="flex items-center">
                <div className="w-12 h-12 bg-tibet-green/10 rounded-full flex items-center justify-center mr-4">
                  <svg className="w-6 h-6 text-tibet-green" viewBox="0 0 24 24" fill="none">
                    <path d="M9 12L11 14L15 10M21 12C21 16.9706 16.9706 21 12 21C7.02944 21 3 16.9706 3 12C3 7.02944 7.02944 3 12 3C16.9706 3 21 7.02944 21 12Z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </div>
                <span className="font-inter text-gray-700">Fair Trade Practices</span>
              </div>
            </div>
            <div className="p-4 bg-gray-50 border-l-4 border-tibet-red rounded">
              <p className="font-playfair italic text-gray-600">
                "Our mission is to preserve the spiritual wisdom and artistic traditions of Tibet while supporting the communities who keep these traditions alive."
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutUs;
