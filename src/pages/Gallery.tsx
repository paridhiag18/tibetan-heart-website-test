
import React, { useState } from 'react';
import Header from '../components/Header';
import Footer from '../components/Footer';
import { Card } from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

interface GalleryItem {
  id: number;
  title: string;
  category: string;
  image: string;
  description: string;
  location?: string;
}

const Gallery = () => {
  const [activeTab, setActiveTab] = useState("all");

  const galleryItems: GalleryItem[] = [
    {
      id: 1,
      title: "Prayer Flags in the Wind",
      category: "Culture",
      image: "https://images.unsplash.com/photo-1509316975850-ff9c5deb0cd9?auto=format&fit=crop&w=600&h=400",
      description: "Colorful prayer flags carrying blessings across the mountains",
      location: "Himalayan Peaks"
    },
    {
      id: 2,
      title: "Traditional Monastery Architecture",
      category: "Architecture",
      image: "https://images.unsplash.com/photo-1466442929976-97f336a657be?auto=format&fit=crop&w=600&h=400",
      description: "Ancient monastery showcasing traditional Tibetan architecture",
      location: "Tibet"
    },
    {
      id: 3,
      title: "Sacred Mountain Landscape",
      category: "Nature",
      image: "https://images.unsplash.com/photo-1470071459604-3b5ec3a7fe05?auto=format&fit=crop&w=600&h=400",
      description: "Majestic peaks that inspire spiritual contemplation",
      location: "Tibetan Plateau"
    },
    {
      id: 4,
      title: "Artisan at Work",
      category: "Craftsmanship",
      image: "https://images.unsplash.com/photo-1473177104440-ffee2f376098?auto=format&fit=crop&w=600&h=400",
      description: "Traditional craftsperson creating authentic cultural artifacts",
      location: "Artisan Workshop"
    },
    {
      id: 5,
      title: "Ceremonial Khaada Display",
      category: "Products",
      image: "https://images.unsplash.com/photo-1500673922987-e212871fec22?auto=format&fit=crop&w=600&h=400",
      description: "Beautiful arrangement of traditional ceremonial scarves",
      location: "Cultural Center"
    },
    {
      id: 6,
      title: "Buddhist Temple Interior",
      category: "Architecture",
      image: "https://images.unsplash.com/photo-1492321936769-b49830bc1d1e?auto=format&fit=crop&w=600&h=400",
      description: "Serene temple space for meditation and prayer",
      location: "Buddhist Temple"
    },
    {
      id: 7,
      title: "High Altitude Wildlife",
      category: "Nature",
      image: "https://images.unsplash.com/photo-1472396961693-142e6e269027?auto=format&fit=crop&w=600&h=400",
      description: "Wildlife thriving in the high Himalayan environment",
      location: "Tibetan Plateau"
    },
    {
      id: 8,
      title: "Traditional Patterns",
      category: "Culture",
      image: "https://images.unsplash.com/photo-1487958449943-2429e8be8625?auto=format&fit=crop&w=600&h=400",
      description: "Intricate patterns reflecting Tibetan artistic heritage",
      location: "Cultural Museum"
    },
    {
      id: 9,
      title: "Himalayan Sunset",
      category: "Nature",
      image: "https://images.unsplash.com/photo-1426604966848-d7adac402bff?auto=format&fit=crop&w=600&h=400",
      description: "Golden hour over the sacred mountains",
      location: "Himalayan Range"
    },
    {
      id: 10,
      title: "Festival Celebration",
      category: "Culture",
      image: "https://images.unsplash.com/photo-1523712999610-f77fbcfc3843?auto=format&fit=crop&w=600&h=400",
      description: "Traditional festival showcasing Tibetan culture",
      location: "Local Community"
    },
    {
      id: 11,
      title: "Handwoven Textiles",
      category: "Craftsmanship",
      image: "https://images.unsplash.com/photo-1482938289607-e9573fc25ebb?auto=format&fit=crop&w=600&h=400",
      description: "Beautiful textiles created using traditional techniques",
      location: "Weaving Workshop"
    },
    {
      id: 12,
      title: "Mountain Meditation",
      category: "Culture",
      image: "https://images.unsplash.com/photo-1501854140801-50d01698950b?auto=format&fit=crop&w=600&h=400",
      description: "Peaceful meditation in the sacred mountains",
      location: "Retreat Center"
    }
  ];

  const filteredItems = activeTab === "all" 
    ? galleryItems 
    : galleryItems.filter(item => item.category.toLowerCase() === activeTab);

  return (
    <div className="min-h-screen bg-white">
      <Header />
      <main className="pt-24">
        {/* Hero Section */}
        <section className="py-20 bg-gradient-to-br from-tibet-yellow/5 via-white to-tibet-green/5">
          <div className="container mx-auto px-4 text-center">
            <h1 className="font-playfair text-4xl md:text-5xl font-bold mb-6">Cultural Gallery</h1>
            <p className="text-gray-600 font-inter text-lg max-w-2xl mx-auto">
              Explore the beauty and richness of Tibetan culture through our curated collection of images showcasing 
              landscapes, architecture, traditions, and craftsmanship.
            </p>
          </div>
        </section>

        {/* Gallery Section */}
        <section className="py-20">
          <div className="container mx-auto px-4">
            <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
              <div className="flex justify-center mb-12">
                <TabsList className="bg-gray-100">
                  <TabsTrigger 
                    value="all" 
                    className="data-[state=active]:bg-tibet-red data-[state=active]:text-white"
                  >
                    All
                  </TabsTrigger>
                  <TabsTrigger 
                    value="culture" 
                    className="data-[state=active]:bg-tibet-red data-[state=active]:text-white"
                  >
                    Culture
                  </TabsTrigger>
                  <TabsTrigger 
                    value="nature" 
                    className="data-[state=active]:bg-tibet-red data-[state=active]:text-white"
                  >
                    Nature
                  </TabsTrigger>
                  <TabsTrigger 
                    value="architecture" 
                    className="data-[state=active]:bg-tibet-red data-[state=active]:text-white"
                  >
                    Architecture
                  </TabsTrigger>
                  <TabsTrigger 
                    value="craftsmanship" 
                    className="data-[state=active]:bg-tibet-red data-[state=active]:text-white"
                  >
                    Craftsmanship
                  </TabsTrigger>
                  <TabsTrigger 
                    value="products" 
                    className="data-[state=active]:bg-tibet-red data-[state=active]:text-white"
                  >
                    Products
                  </TabsTrigger>
                </TabsList>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                {filteredItems.map((item) => (
                  <Card key={item.id} className="group bg-white border border-gray-100 rounded-xl overflow-hidden shadow-sm hover:shadow-lg transition-all cursor-pointer">
                    <div className="relative overflow-hidden">
                      <div className="aspect-[4/3]">
                        <img 
                          src={item.image} 
                          alt={item.title}
                          className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-700"
                        />
                      </div>
                      <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                      <div className="absolute bottom-0 left-0 right-0 p-4 text-white transform translate-y-4 group-hover:translate-y-0 transition-transform duration-300 opacity-0 group-hover:opacity-100">
                        <span className="inline-block bg-tibet-red/80 text-xs font-medium px-2 py-1 rounded-full mb-2">
                          {item.category}
                        </span>
                        <h3 className="font-playfair text-lg font-semibold mb-1">{item.title}</h3>
                        <p className="text-sm opacity-90">{item.description}</p>
                        {item.location && (
                          <p className="text-xs opacity-75 mt-1">📍 {item.location}</p>
                        )}
                      </div>
                    </div>
                  </Card>
                ))}
              </div>
            </Tabs>
          </div>
        </section>

        {/* Quote Section */}
        <section className="py-20 bg-tibet-red text-white">
          <div className="container mx-auto px-4 text-center">
            <div className="max-w-3xl mx-auto">
              <blockquote className="font-playfair text-2xl md:text-3xl italic mb-6">
                "In every image lies a story, in every story lies wisdom, and in every act of preservation lies hope for future generations."
              </blockquote>
              <cite className="font-inter text-tibet-yellow">— Tibetan Tradition Philosophy</cite>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
};

export default Gallery;
