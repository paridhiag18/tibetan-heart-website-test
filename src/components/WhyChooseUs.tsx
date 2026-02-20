
import React from 'react';

const WhyChooseUs = () => {
  // Feature items
  const features = [
    {
      title: "Authentic Sourcing",
      description: "Each product is sourced directly from artisans in Tibet, Nepal, and Bhutan, ensuring cultural authenticity.",
      icon: (
        <svg className="w-8 h-8 text-tibet-red" viewBox="0 0 24 24" fill="none">
          <path d="M9 12L11 14L15 10M21 12C21 16.9706 16.9706 21 12 21C7.02944 21 3 16.9706 3 12C3 7.02944 7.02944 3 12 3C16.9706 3 21 7.02944 21 12Z" 
                stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      )
    },
    {
      title: "Traditional Craftsmanship",
      description: "Our products are handcrafted using techniques passed down through generations of skilled artisans.",
      icon: (
        <svg className="w-8 h-8 text-tibet-red" viewBox="0 0 24 24" fill="none">
          <path d="M15.58,11.5C15.1,11.5 14.51,11.23 14.25,10.99L12.75,9.53C12.26,9.07 12,8.46 12,7.86C12,7.25 12.26,6.65 12.75,6.19L14.24,4.75C14.51,4.5 15.11,4.24 15.58,4.24C16.96,4.24 18.09,5.37 18.09,6.75C18.09,7.22 17.83,7.82 17.59,8.07L16.13,9.59C15.88,9.84 15.29,10.11 14.79,10.11C14.46,10.11 14.3,9.92 14.42,9.58C14.54,9.23 14.97,8.76 15.24,8.5L16.66,7.02C16.82,6.82 16.93,6.56 16.92,6.28C16.9,5.78 16.5,5.38 16,5.35C15.72,5.34 15.47,5.45 15.28,5.61L13.85,7.11C13.56,7.4 13.56,7.86 13.85,8.15L15.24,9.59C15.5,9.85 15.97,10.28 16.31,10.41C16.65,10.53 16.84,10.36 16.84,10.03C16.84,9.54 16.57,8.95 16.32,8.69L15.41,7.8L16.34,6.91C17.17,7.79 17.62,8.95 17.62,10.11C17.62,10.57 17.36,11.17 17.12,11.42L15.66,12.93C15.41,13.18 14.82,13.44 14.35,13.44C12.97,13.44 11.85,12.32 11.85,10.94C11.85,10.48 12.11,9.88 12.36,9.63L13.82,8.11C14.07,7.87 14.66,7.6 15.15,7.6C15.48,7.6 15.64,7.79 15.52,8.13C15.4,8.47 14.97,8.95 14.7,9.2L13.29,10.68C13.13,10.88 13.02,11.14 13.03,11.42C13.05,11.92 13.45,12.32 13.95,12.35C14.23,12.36 14.48,12.25 14.67,12.09L16.1,10.59C16.39,10.3 16.39,9.84 16.1,9.55L14.71,8.11C14.44,7.84 13.97,7.42 13.63,7.29C13.29,7.17 13.1,7.33 13.1,7.66C13.1,8.15 13.37,8.75 13.62,9L14.53,9.89L13.6,10.78C12.77,9.9 12.32,8.75 12.32,7.58C12.32,7.12 12.58,6.52 12.82,6.26L14.28,4.75C14.53,4.5 15.12,4.24 15.59,4.24M21.56,7.5C21.69,7.57 21.81,7.65 21.92,7.76C22.79,8.63 22.79,10.05 21.92,10.92C21.69,11.16 21.4,11.31 21.1,11.38C21.47,10.76 21.68,9.94 21.68,9.5C21.68,8.97 21.38,7.63 20.79,7.03C20.28,6.53 19.59,6.5 18.96,6.75C18.86,6.67 18.76,6.59 18.68,6.5C18.59,6.41 18.5,6.31 18.43,6.22C19.08,5.76 19.94,5.89 20.45,6.39C20.89,6.83 21.11,7.13 21.56,7.5M4.1,13.33C3.36,13.33 2.77,13.92 2.77,14.66C2.77,15.4 3.36,15.99 4.1,15.99H5.66L5.93,16.25C6.35,16.67 6.35,17.34 5.93,17.76L4.84,18.84C4.42,19.27 3.75,19.27 3.33,18.84L2.25,17.76C1.82,17.34 1.82,16.67 2.24,16.25L2.51,15.99H1.34C0.6,15.99 0.01,15.4 0.01,14.66C0.01,13.92 0.6,13.33 1.34,13.33H4.1M15.96,17.68L17.25,15.39C17.25,15.39 20.55,19.27 21.13,19.87C21.63,20.4 21.63,21.21 21.12,21.71C20.61,22.22 19.8,22.22 19.3,21.71L15.96,17.68Z" fill="currentColor"/>
        </svg>
      )
    },
    {
      title: "Spiritual Significance",
      description: "We provide detailed information about the spiritual importance and traditional use of each product.",
      icon: (
        <svg className="w-8 h-8 text-tibet-red" viewBox="0 0 24 24" fill="none">
          <path d="M12 6.25278V19.2528M12 6.25278C10.8321 5.47686 9.24649 5 7.5 5C5.75351 5 4.16789 5.47686 3 6.25278V19.2528C4.16789 18.4769 5.75351 18 7.5 18C9.24649 18 10.8321 18.4769 12 19.2528M12 6.25278C13.1679 5.47686 14.7535 5 16.5 5C18.2465 5 19.8321 5.47686 21 6.25278V19.2528C19.8321 18.4769 18.2465 18 16.5 18C14.7535 18 13.1679 18.4769 12 19.2528" 
                stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      )
    },
    {
      title: "Fair Trade Practices",
      description: "We ensure artisans receive fair compensation for their work, supporting sustainable livelihoods.",
      icon: (
        <svg className="w-8 h-8 text-tibet-red" viewBox="0 0 24 24" fill="none">
          <path d="M12 22C17.5228 22 22 17.5228 22 12C22 6.47715 17.5228 2 12 2C6.47715 2 2 6.47715 2 12C2 17.5228 6.47715 22 12 22Z" 
                stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M15 9C15 7.89543 13.6569 7 12 7C10.3431 7 9 7.89543 9 9C9 9.74028 9.4022 10.3866 10 10.7324M10 10.7324C9.4022 11.0783 9 11.7246 9 12.4648C9 13.5694 10.3431 14.4648 12 14.4648C13.6569 14.4648 15 13.5694 15 12.4648C15 11.7246 14.5978 11.0783 14 10.7324M10 10.7324C10.5978 10.3866 11.4022 10.1704 12 10.1704C12.5978 10.1704 13.4022 10.3866 14 10.7324M12 14.4648V17" 
                stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      )
    },
  ];

  return (
    <section className="py-20 bg-white overflow-hidden relative">
      {/* Background decorative element - endless knot */}
      <div className="absolute right-0 top-0 text-tibet-red/5 z-0">
        <svg viewBox="0 0 200 200" className="w-80 h-80">
          <path d="M60,60 L140,60 L140,140 L60,140 Z M40,40 L160,40 L160,160 L40,160 Z M80,80 L120,80 L120,120 L80,120 Z" 
                stroke="currentColor" 
                strokeWidth="6" 
                fill="none" />
        </svg>
      </div>
      
      <div className="container mx-auto px-4 relative z-10">
        <div className="max-w-3xl mx-auto text-center mb-16 animate-fade-in" style={{ animationDelay: '0.1s' }}>
          <span className="inline-block bg-tibet-green/10 text-tibet-green px-4 py-1 rounded-full font-inter text-sm mb-4">Our Promise</span>
          <h2 className="font-playfair text-3xl md:text-4xl font-bold mb-6">Why Choose Us</h2>
          <div className="w-24 h-1 bg-tibet-red mx-auto mb-6"></div>
          <p className="text-gray-600 font-inter">
            We are committed to cultural authenticity, exceptional quality, and mindful business practices
          </p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-5xl mx-auto">
          {features.map((feature, index) => (
            <div 
              key={index} 
              className="bg-gray-50 p-6 rounded-xl flex items-start gap-5 hover:shadow-md transition-shadow animate-fade-in"
              style={{ animationDelay: `${0.2 + index * 0.1}s` }}
            >
              <div className="bg-white p-3 rounded-full shadow-sm">
                {feature.icon}
              </div>
              <div>
                <h3 className="font-playfair font-bold text-xl mb-2">{feature.title}</h3>
                <p className="text-gray-600 font-inter leading-relaxed">
                  {feature.description}
                </p>
              </div>
            </div>
          ))}
        </div>
        
        <div className="mt-16 bg-gradient-to-r from-tibet-red to-tibet-red/80 text-white p-8 md:p-12 rounded-xl text-center max-w-4xl mx-auto animate-fade-in" style={{ animationDelay: '0.4s' }}>
          <h3 className="font-playfair text-2xl md:text-3xl font-bold mb-6">Experience Authentic Tibetan Tradition</h3>
          <p className="font-inter text-white/90 mb-8 max-w-2xl mx-auto">
            Each product carries with it centuries of wisdom, spirituality, and artistry from the heart of Tibet. 
            By choosing Tibetan Tradition, you're not just acquiring an item—you're embracing a piece of living cultural heritage.
          </p>
          <div className="flex justify-center">
            <a 
              href="#shop" 
              className="inline-block bg-white text-tibet-red font-inter font-medium px-8 py-3 rounded-full hover:bg-tibet-yellow hover:text-white transition-colors"
            >
              Browse Our Collection
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default WhyChooseUs;
