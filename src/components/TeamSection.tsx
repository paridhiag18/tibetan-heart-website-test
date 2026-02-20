
import React from 'react';

interface TeamMember {
  id: number;
  name: string;
  role: string;
  image: string;
  bio: string;
}

const TeamSection = () => {
  // Sample team members data
  const team: TeamMember[] = [
    {
      id: 1,
      name: "Tenzin Dorje",
      role: "Founder & Creative Director",
      image: "https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&w=300",
      bio: "With a background in traditional Tibetan arts and modern design, Tenzin founded Tibetan Tradition to bridge cultural heritage with contemporary aesthetics."
    },
    {
      id: 2,
      name: "Pema Yangchen",
      role: "Master Artisan",
      image: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=300",
      bio: "Pema brings over 20 years of experience in traditional Tibetan craftsmanship, ensuring every product meets authentic standards."
    },
    {
      id: 3,
      name: "Karma Rinchen",
      role: "Cultural Consultant",
      image: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&w=300",
      bio: "An expert in Tibetan cultural history, Karma ensures that our designs respect and accurately represent Tibetan heritage."
    }
  ];

  return (
    <section id="team" className="py-20 bg-gray-50 relative overflow-hidden">
      <div className="absolute inset-0 z-0 opacity-10">
        <div className="absolute top-0 left-0 w-60 h-60 border-2 border-tibet-yellow rounded-full"></div>
        <div className="absolute bottom-20 right-20 w-40 h-40 border-2 border-tibet-green rounded-full"></div>
      </div>
      
      <div className="container mx-auto px-4 relative z-10">
        <div className="max-w-3xl mx-auto text-center mb-16 animate-fade-in" style={{ animationDelay: '0.1s' }}>
          <span className="inline-block bg-tibet-green/10 text-tibet-green px-4 py-1 rounded-full font-inter text-sm mb-4">Our People</span>
          <h2 className="font-playfair text-3xl md:text-4xl font-bold mb-6">Meet Our Team</h2>
          <div className="w-24 h-1 bg-tibet-red mx-auto mb-6"></div>
          <p className="text-gray-600 font-inter max-w-2xl mx-auto">
            The passionate individuals behind Tibetan Tradition who bring together expertise in Tibetan culture, craftsmanship, and design
          </p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
          {team.map((member, index) => (
            <div 
              key={member.id} 
              className="flex flex-col items-center text-center animate-fade-in"
              style={{ animationDelay: `${0.2 + index * 0.1}s` }}
            >
              <div className="mb-6 relative">
                <div className="w-40 h-40 rounded-full overflow-hidden border-4 border-white shadow-lg">
                  <img 
                    src={member.image} 
                    alt={member.name} 
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="absolute -bottom-2 left-1/2 transform -translate-x-1/2 h-4 w-20 bg-tibet-red/20 blur-md"></div>
              </div>
              <h3 className="font-playfair text-xl font-bold mb-1 text-tibet-red">{member.name}</h3>
              <p className="text-gray-600 font-inter mb-4">{member.role}</p>
              <p className="text-gray-700 font-inter">{member.bio}</p>
            </div>
          ))}
        </div>
        
        <div className="mt-16 bg-white p-8 rounded-xl shadow-sm animate-fade-in" style={{ animationDelay: '0.5s' }}>
          <div className="flex flex-col md:flex-row items-center">
            <div className="md:w-1/3 mb-6 md:mb-0">
              <div className="flex items-center justify-center">
                <div className="w-20 h-20 bg-tibet-red/10 rounded-full flex items-center justify-center">
                  <svg className="w-10 h-10 text-tibet-red" viewBox="0 0 24 24" fill="none">
                    <path d="M12 16V12M12 8H12.01M22 12C22 17.5228 17.5228 22 12 22C6.47715 22 2 17.5228 2 12C2 6.47715 6.47715 2 12 2C17.5228 2 22 6.47715 22 12Z" 
                          stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </div>
              </div>
            </div>
            <div className="md:w-2/3 md:pl-8">
              <h4 className="font-playfair text-xl font-bold mb-3">Our Mission</h4>
              <p className="text-gray-700 font-inter mb-4">
                At Tibetan Tradition, we are dedicated to preserving and sharing authentic Tibetan cultural heritage through thoughtfully crafted products. We work directly with artisans to ensure traditional techniques are maintained while providing sustainable livelihoods.
              </p>
              <p className="text-gray-700 font-inter">
                Every item in our collection represents a connection to Tibet's rich spiritual tradition and artistic legacy, bringing mindfulness and beauty into everyday life.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default TeamSection;
