
import React, { useState } from 'react';
import Header from '../components/Header';
import Footer from '../components/Footer';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

interface Product {
  id: number;
  name: string;
  category: string;
  price: string;
  image: string;
  description: string;
  isNew?: boolean;
  isBestseller?: boolean;
}

const Shop = () => {
  const [activeTab, setActiveTab] = useState("all");

  const products: Product[] = [
    {
      id: 1,
      name: "Traditional Prayer Flags",
      category: "Flags",
      price: "$24.99",
      image: "https://images.unsplash.com/photo-1509316975850-ff9c5deb0cd9?auto=format&fit=crop&w=500&h=400",
      description: "Authentic Tibetan prayer flags blessed by monks",
      isNew: true
    },
    {
      id: 2,
      name: "Bhutani Khaada",
      category: "Khaadas",
      price: "$19.99",
      image: "https://images.unsplash.com/photo-1466442929976-97f336a657be?auto=format&fit=crop&w=500&h=400",
      description: "Traditional white ceremonial scarf from Bhutan",
      isBestseller: true
    },
    {
      id: 3,
      name: "Lungdar",
      category: "Flags",
      price: "$34.99",
      image: "https://images.unsplash.com/photo-1473177104440-ffee2f376098?auto=format&fit=crop&w=500&h=400",
      description: "Wind horse prayer flags for spiritual protection"
    },
    {
      id: 4,
      name: "Buddhist Flag",
      category: "Flags",
      price: "$29.99",
      image: "https://images.unsplash.com/photo-1487958449943-2429e8be8625?auto=format&fit=crop&w=500&h=400",
      description: "Sacred Buddhist flag with symbolic colors"
    },
    {
      id: 5,
      name: "Nepali Khaada",
      category: "Khaadas",
      price: "$18.99",
      image: "https://images.unsplash.com/photo-1500673922987-e212871fec22?auto=format&fit=crop&w=500&h=400",
      description: "Traditional Nepali ceremonial scarf"
    },
    {
      id: 6,
      name: "Tibetan Curtain",
      category: "Decor",
      price: "$49.99",
      image: "https://images.unsplash.com/photo-1472396961693-142e6e269027?auto=format&fit=crop&w=500&h=400",
      description: "Handwoven curtain with traditional patterns"
    },
    {
      id: 7,
      name: "Shambu",
      category: "Decor",
      price: "$39.99",
      image: "https://images.unsplash.com/photo-1426604966848-d7adac402bff?auto=format&fit=crop&w=500&h=400",
      description: "Traditional Tibetan decorative item",
      isNew: true
    },
    {
      id: 8,
      name: "Lungta",
      category: "Flags",
      price: "$19.99",
      image: "https://images.unsplash.com/photo-1501854140801-50d01698950b?auto=format&fit=crop&w=500&h=400",
      description: "Wind horse flags for good fortune"
    },
    {
      id: 9,
      name: "Ghyasar",
      category: "Decor",
      price: "$44.99",
      image: "https://images.unsplash.com/photo-1523712999610-f77fbcfc3843?auto=format&fit=crop&w=500&h=400",
      description: "Traditional Tibetan decorative ornament"
    },
    {
      id: 10,
      name: "Lepcha",
      category: "Decor",
      price: "$54.99",
      image: "https://images.unsplash.com/photo-1482938289607-e9573fc25ebb?auto=format&fit=crop&w=500&h=400",
      description: "Authentic Lepcha cultural artifact",
      isBestseller: true
    },
    {
      id: 11,
      name: "Bamboo Flag",
      category: "Flags",
      price: "$34.99",
      image: "https://images.unsplash.com/photo-1473177104440-ffee2f376098?auto=format&fit=crop&w=500&h=400",
      description: "Eco-friendly bamboo prayer flags"
    }
  ];

  const filteredProducts = activeTab === "all" 
    ? products 
    : products.filter(product => product.category.toLowerCase() === activeTab);

  return (
    <div className="min-h-screen bg-white">
      <Header />
      <main className="pt-24">
        {/* Hero Section */}
        <section className="py-20 bg-gradient-to-br from-tibet-blue/5 via-white to-tibet-yellow/5">
          <div className="container mx-auto px-4 text-center">
            <h1 className="font-playfair text-4xl md:text-5xl font-bold mb-6">Our Collection</h1>
            <p className="text-gray-600 font-inter text-lg max-w-2xl mx-auto">
              Discover authentic Tibetan spiritual and cultural products, each piece carrying the wisdom of centuries-old traditions
            </p>
          </div>
        </section>

        {/* Products Section */}
        <section className="py-20">
          <div className="container mx-auto px-4">
            <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
              <div className="flex justify-center mb-12">
                <TabsList className="bg-gray-100">
                  <TabsTrigger 
                    value="all" 
                    className="data-[state=active]:bg-tibet-red data-[state=active]:text-white"
                  >
                    All Products
                  </TabsTrigger>
                  <TabsTrigger 
                    value="flags" 
                    className="data-[state=active]:bg-tibet-red data-[state=active]:text-white"
                  >
                    Flags
                  </TabsTrigger>
                  <TabsTrigger 
                    value="khaadas" 
                    className="data-[state=active]:bg-tibet-red data-[state=active]:text-white"
                  >
                    Khaadas
                  </TabsTrigger>
                  <TabsTrigger 
                    value="decor" 
                    className="data-[state=active]:bg-tibet-red data-[state=active]:text-white"
                  >
                    Decor
                  </TabsTrigger>
                </TabsList>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
                {filteredProducts.map((product) => (
                  <Card key={product.id} className="group bg-white border border-gray-100 rounded-xl overflow-hidden shadow-sm hover:shadow-md transition-all">
                    <div className="relative overflow-hidden">
                      <div className="aspect-[4/3]">
                        <img 
                          src={product.image} 
                          alt={product.name}
                          className="w-full h-full object-cover transform group-hover:scale-105 transition-transform duration-500"
                        />
                      </div>
                      {product.isNew && (
                        <span className="absolute top-3 left-3 bg-tibet-blue text-white text-xs font-bold px-3 py-1 rounded-full">
                          New
                        </span>
                      )}
                      {product.isBestseller && (
                        <span className="absolute top-3 left-3 bg-tibet-red text-white text-xs font-bold px-3 py-1 rounded-full">
                          Best Seller
                        </span>
                      )}
                      <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all">
                        <Button className="bg-white text-tibet-red hover:bg-tibet-red hover:text-white transform translate-y-4 group-hover:translate-y-0 transition-all">
                          View Details
                        </Button>
                      </div>
                    </div>
                    
                    <CardContent className="p-4">
                      <div className="text-sm text-gray-500 mb-1 font-inter">{product.category}</div>
                      <h3 className="font-playfair text-lg font-semibold mb-2 group-hover:text-tibet-red transition-colors">
                        {product.name}
                      </h3>
                      <p className="text-gray-600 text-sm mb-3">{product.description}</p>
                      <div className="flex justify-between items-center">
                        <span className="font-inter font-semibold text-gray-900">{product.price}</span>
                        <Button variant="ghost" size="sm" className="text-tibet-red hover:text-white hover:bg-tibet-red">
                          Add to Cart
                        </Button>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </Tabs>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
};

export default Shop;
