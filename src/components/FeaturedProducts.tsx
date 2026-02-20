
import React from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';

// Define product type
interface Product {
  id: number;
  name: string;
  category: string;
  price: string;
  image: string;
  isNew?: boolean;
  isBestseller?: boolean;
}

const FeaturedProducts = () => {
  // Sample product data
  const products: Product[] = [
    {
      id: 1,
      name: "Traditional Prayer Flags",
      category: "Flags",
      price: "$24.99",
      image: "https://images.unsplash.com/photo-1509316975850-ff9c5deb0cd9?auto=format&fit=crop&w=500&h=400",
      isNew: true
    },
    {
      id: 2,
      name: "Bhutani Khaada",
      category: "Ceremonial",
      price: "$19.99",
      image: "https://images.unsplash.com/photo-1466442929976-97f336a657be?auto=format&fit=crop&w=500&h=400",
      isBestseller: true
    },
    {
      id: 3,
      name: "Lungdar",
      category: "Spiritual",
      price: "$34.99",
      image: "https://images.unsplash.com/photo-1473177104440-ffee2f376098?auto=format&fit=crop&w=500&h=400"
    },
    {
      id: 4,
      name: "Buddhist Flag",
      category: "Flags",
      price: "$29.99",
      image: "https://images.unsplash.com/photo-1487958449943-2429e8be8625?auto=format&fit=crop&w=500&h=400"
    }
  ];

  return (
    <section id="shop" className="py-20 bg-gray-50 relative overflow-hidden">
      {/* Background decorative elements */}
      <div className="absolute inset-0 z-0 opacity-10">
        <div className="absolute top-20 left-20 w-40 h-40 border-2 border-tibet-red rounded-full"></div>
        <div className="absolute bottom-20 right-20 w-60 h-60 border-2 border-tibet-blue rounded-full"></div>
      </div>
      
      <div className="container mx-auto px-4 relative z-10">
        <div className="max-w-3xl mx-auto text-center mb-16 animate-fade-in" style={{ animationDelay: '0.1s' }}>
          <span className="inline-block bg-tibet-yellow/10 text-tibet-red px-4 py-1 rounded-full font-inter text-sm mb-4">
            Our Collection
          </span>
          <h2 className="font-playfair text-3xl md:text-4xl font-bold mb-6">Featured Products</h2>
          <div className="w-24 h-1 bg-tibet-red mx-auto mb-6"></div>
          <p className="text-gray-600 font-inter">
            Discover our handpicked selection of authentic Tibetan spiritual and cultural artifacts
          </p>
        </div>
        
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {products.map((product, index) => (
            <Card 
              key={product.id}
              className="group bg-white border border-gray-100 rounded-xl overflow-hidden shadow-sm hover:shadow-md transition-all animate-fade-in"
              style={{ animationDelay: `${0.2 + index * 0.1}s` }}
            >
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
                <div className="flex justify-between items-center">
                  <span className="font-inter font-semibold text-gray-900">{product.price}</span>
                  <Button variant="ghost" size="sm" className="text-tibet-red hover:text-white hover:bg-tibet-red p-0 w-8 h-8 rounded-full">
                    <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none">
                      <path d="M3 6h18m-2 0v14a2 2 0 01-2 2H7a2 2 0 01-2-2V6m3 0V4a2 2 0 012-2h4a2 2 0 012 2v2" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                  </Button>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
        
        <div className="mt-12 text-center">
          <Button className="bg-tibet-red hover:bg-tibet-red/90 text-white px-8 py-6">
            View All Products
          </Button>
        </div>
      </div>
    </section>
  );
};

export default FeaturedProducts;
