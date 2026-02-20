
import React from 'react';
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";

// Blog interface
interface BlogPost {
  id: number;
  title: string;
  excerpt: string;
  category: string;
  date: string;
  image: string;
}

const BlogPreview = () => {
  // Sample blog posts data
  const blogs: BlogPost[] = [
    {
      id: 1,
      title: "The Significance of Prayer Flags in Tibetan Culture",
      excerpt: "Discover how prayer flags carry blessings on the wind and their deeper spiritual meaning in Tibetan traditions.",
      category: "Cultural Heritage",
      date: "April 12, 2025",
      image: "https://images.unsplash.com/photo-1509316975850-ff9c5deb0cd9?auto=format&fit=crop&w=500&h=320"
    },
    {
      id: 2,
      title: "Traditional Craftsmanship: Creating Authentic Khaadas",
      excerpt: "Explore the meticulous artisanship behind our hand-crafted ceremonial scarves and their cultural significance.",
      category: "Craftsmanship",
      date: "March 25, 2025",
      image: "https://images.unsplash.com/photo-1466442929976-97f336a657be?auto=format&fit=crop&w=500&h=320"
    },
    {
      id: 3,
      title: "Preserving Ancient Techniques in Modern Times",
      excerpt: "How our artisans maintain traditional methods while adapting to contemporary sustainable practices.",
      category: "Sustainability",
      date: "March 8, 2025",
      image: "https://images.unsplash.com/photo-1473177104440-ffee2f376098?auto=format&fit=crop&w=500&h=320"
    }
  ];

  return (
    <section id="blogs" className="py-20 bg-white relative overflow-hidden">
      <div className="absolute inset-0 z-0 opacity-10">
        <div className="absolute bottom-0 right-0 w-80 h-80 border-2 border-tibet-red rounded-full"></div>
        <div className="absolute top-40 left-20 w-40 h-40 border-2 border-tibet-blue rounded-full"></div>
      </div>
      
      <div className="container mx-auto px-4 relative z-10">
        <div className="max-w-3xl mx-auto text-center mb-16 animate-fade-in" style={{ animationDelay: '0.1s' }}>
          <span className="inline-block bg-tibet-blue/10 text-tibet-blue px-4 py-1 rounded-full font-inter text-sm mb-4">Latest Articles</span>
          <h2 className="font-playfair text-3xl md:text-4xl font-bold mb-6">Wisdom & Insights</h2>
          <div className="w-24 h-1 bg-tibet-red mx-auto mb-6"></div>
          <p className="text-gray-600 font-inter">
            Explore our collection of articles on Tibetan culture, spirituality, and craftsmanship
          </p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {blogs.map((blog, index) => (
            <Card 
              key={blog.id}
              className="bg-white border border-gray-100 rounded-xl overflow-hidden shadow-sm hover:shadow-md transition-all animate-fade-in"
              style={{ animationDelay: `${0.2 + index * 0.1}s` }}
            >
              <div className="relative overflow-hidden">
                <div className="aspect-[5/3]">
                  <img 
                    src={blog.image} 
                    alt={blog.title}
                    className="w-full h-full object-cover transform hover:scale-105 transition-transform duration-500"
                  />
                </div>
                <span className="absolute top-3 left-3 bg-tibet-red/90 text-white text-xs font-medium px-3 py-1 rounded-full">
                  {blog.category}
                </span>
              </div>
              
              <CardContent className="p-6">
                <div className="text-sm text-gray-500 mb-2 font-inter">{blog.date}</div>
                <h3 className="font-playfair text-xl font-semibold mb-3 line-clamp-2 hover:text-tibet-red transition-colors">
                  {blog.title}
                </h3>
                <p className="text-gray-600 mb-4 line-clamp-3">
                  {blog.excerpt}
                </p>
                <Button variant="ghost" className="text-tibet-red hover:text-white hover:bg-tibet-red p-0 h-auto font-inter">
                  Read More →
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>
        
        <div className="mt-12 text-center">
          <Button variant="outline" className="border-tibet-red text-tibet-red hover:bg-tibet-red/5">
            View All Articles
          </Button>
        </div>
      </div>
    </section>
  );
};

export default BlogPreview;
