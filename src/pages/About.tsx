
import React from 'react';
import Header from '../components/Header';
import Footer from '../components/Footer';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';

const About = () => {
  const teamMembers = [
    {
      name: "Tenzin Norbu",
      role: "Founder & Cultural Director",
      image: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&w=400&h=400",
      bio: "Born in Tibet, Tenzin brings authentic cultural knowledge and deep spiritual understanding to every product."
    },
    {
      name: "Sarah Chen",
      role: "Design & Operations",
      image: "https://images.unsplash.com/photo-1494790108755-2616b612b786?auto=format&fit=crop&w=400&h=400",
      bio: "With a background in sustainable design, Sarah ensures our products meet modern quality standards."
    },
    {
      name: "Lobsang Dolma",
      role: "Artisan Relations",
      image: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?auto=format&fit=crop&w=400&h=400",
      bio: "Lobsang maintains relationships with traditional artisans across the Himalayan region."
    }
  ];

  const values = [
    {
      title: "Authenticity",
      description: "Every product is sourced directly from traditional artisans using centuries-old techniques.",
      icon: "🏔️"
    },
    {
      title: "Spirituality",
      description: "We honor the sacred traditions and spiritual significance behind each cultural artifact.",
      icon: "🙏"
    },
    {
      title: "Sustainability",
      description: "Supporting local communities while preserving traditional craftsmanship for future generations.",
      icon: "🌱"
    },
    {
      title: "Quality",
      description: "Each piece is carefully inspected to ensure it meets our high standards of craftsmanship.",
      icon: "✨"
    }
  ];

  return (
    <div className="min-h-screen bg-white">
      <Header />
      <main className="pt-24">
        {/* Hero Section */}
        <section className="py-20 bg-gradient-to-br from-tibet-red/5 via-white to-tibet-blue/5">
          <div className="container mx-auto px-4">
            <div className="max-w-4xl mx-auto text-center">
              <h1 className="font-playfair text-4xl md:text-5xl font-bold mb-6">About Tibetan Tradition</h1>
              <p className="text-gray-600 font-inter text-lg leading-relaxed">
                Founded with a deep respect for Tibetan cultural heritage, we bridge ancient wisdom with modern accessibility, 
                bringing authentic spiritual and cultural artifacts to seekers around the world.
              </p>
            </div>
          </div>
        </section>

        {/* Story Section */}
        <section className="py-20">
          <div className="container mx-auto px-4">
            <div className="grid md:grid-cols-2 gap-12 items-center">
              <div>
                <h2 className="font-playfair text-3xl font-bold mb-6 text-tibet-red">Our Story</h2>
                <p className="text-gray-700 font-inter mb-6 leading-relaxed">
                  Tibetan Tradition was born from a journey through the high mountains of Tibet and Nepal, where our founder 
                  Tenzin Norbu witnessed the incredible artistry and spiritual devotion of local craftspeople. Seeing how 
                  these ancient traditions were at risk of being lost, he made it his mission to preserve and share them with the world.
                </p>
                <p className="text-gray-700 font-inter mb-6 leading-relaxed">
                  Since 2010, we have worked directly with artisan families, monasteries, and traditional craftspeople across 
                  the Himalayan region. Every purchase supports these communities and helps preserve their cultural heritage 
                  for future generations.
                </p>
                <Button className="bg-tibet-red hover:bg-tibet-red/90 text-white">
                  Learn More About Our Mission
                </Button>
              </div>
              <div className="relative">
                <div className="aspect-[4/3] rounded-xl overflow-hidden shadow-xl">
                  <img 
                    src="https://images.unsplash.com/photo-1470071459604-3b5ec3a7fe05?auto=format&fit=crop&w=800" 
                    alt="Tibetan monastery in mountains" 
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="absolute -bottom-6 -right-6 w-32 h-32 bg-tibet-yellow/20 rounded-xl -z-10"></div>
              </div>
            </div>
          </div>
        </section>

        {/* Values Section */}
        <section className="py-20 bg-gray-50">
          <div className="container mx-auto px-4">
            <div className="max-w-3xl mx-auto text-center mb-16">
              <h2 className="font-playfair text-3xl font-bold mb-6">Our Values</h2>
              <p className="text-gray-600 font-inter">
                These core principles guide everything we do, from sourcing to customer service.
              </p>
            </div>
            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
              {values.map((value, index) => (
                <Card key={index} className="bg-white border border-gray-100 rounded-xl overflow-hidden shadow-sm hover:shadow-md transition-all text-center p-6">
                  <CardContent className="p-0">
                    <div className="text-4xl mb-4">{value.icon}</div>
                    <h3 className="font-playfair text-xl font-semibold mb-3 text-tibet-red">{value.title}</h3>
                    <p className="text-gray-600 font-inter">{value.description}</p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* Team Section */}
        <section className="py-20">
          <div className="container mx-auto px-4">
            <div className="max-w-3xl mx-auto text-center mb-16">
              <h2 className="font-playfair text-3xl font-bold mb-6">Meet Our Team</h2>
              <p className="text-gray-600 font-inter">
                The passionate individuals dedicated to preserving and sharing Tibetan cultural heritage.
              </p>
            </div>
            <div className="grid md:grid-cols-3 gap-8">
              {teamMembers.map((member, index) => (
                <Card key={index} className="bg-white border border-gray-100 rounded-xl overflow-hidden shadow-sm hover:shadow-md transition-all text-center">
                  <div className="p-6">
                    <div className="w-32 h-32 mx-auto mb-4 rounded-full overflow-hidden">
                      <img 
                        src={member.image} 
                        alt={member.name}
                        className="w-full h-full object-cover"
                      />
                    </div>
                    <h3 className="font-playfair text-xl font-semibold mb-2 text-tibet-red">{member.name}</h3>
                    <p className="text-tibet-blue font-inter font-medium mb-3">{member.role}</p>
                    <p className="text-gray-600 font-inter text-sm">{member.bio}</p>
                  </div>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-20 bg-gradient-to-r from-tibet-red to-tibet-blue text-white">
          <div className="container mx-auto px-4 text-center">
            <h2 className="font-playfair text-3xl font-bold mb-6">Join Our Mission</h2>
            <p className="font-inter text-lg mb-8 max-w-2xl mx-auto">
              Every purchase helps preserve Tibetan culture and supports artisan communities. 
              Explore our collection and become part of this meaningful journey.
            </p>
            <Button className="bg-white text-tibet-red hover:bg-gray-100">
              Shop Our Collection
            </Button>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
};

export default About;
