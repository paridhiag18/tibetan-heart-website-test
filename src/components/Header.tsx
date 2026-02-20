
import React, { useState, useEffect } from 'react';
import { Menu } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Link, useLocation } from "react-router-dom";

const Header = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navigationItems = [
    { name: 'Home', path: '/' },
    { name: 'Shop', path: '/shop' },
    { name: 'About', path: '/about' },
    { name: 'Gallery', path: '/gallery' },
  ];

  return (
    <header
      className={`fixed top-0 w-full z-50 transition-all duration-300 ${
        isScrolled
          ? 'bg-white/95 backdrop-blur-sm shadow-md py-3'
          : 'bg-transparent py-5'
      }`}
    >
      <div className="container mx-auto flex items-center justify-between px-4">
        <Link to="/" className="flex items-center">
          <div className="h-10 w-10 mr-3 bg-tibet-red rounded-full flex items-center justify-center">
            <span className="text-white font-playfair font-bold">TT</span>
          </div>
          <h1 className="text-2xl font-playfair font-bold">
            <span className="text-tibet-red">Tibetan</span> Tradition
          </h1>
        </Link>

        {/* Desktop Navigation */}
        <nav className="hidden md:flex items-center space-x-8">
          {navigationItems.map((item) => (
            <Link
              key={item.name}
              to={item.path}
              className={`font-inter transition-colors ${
                location.pathname === item.path 
                  ? 'text-tibet-red' 
                  : 'text-gray-700 hover:text-tibet-red'
              }`}
            >
              {item.name}
            </Link>
          ))}
          <Link to="/shop">
            <Button className="bg-tibet-red hover:bg-tibet-red/90 text-white">Shop Now</Button>
          </Link>
        </nav>

        {/* Mobile Menu Button */}
        <button
          className="md:hidden text-gray-700"
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          aria-label="Toggle menu"
        >
          <Menu size={24} />
        </button>
      </div>

      {/* Mobile Navigation */}
      {mobileMenuOpen && (
        <div className="md:hidden bg-white absolute top-full left-0 right-0 border-t border-gray-200 shadow-md">
          <div className="container mx-auto px-4 py-2">
            <nav className="flex flex-col space-y-3 py-3">
              {navigationItems.map((item) => (
                <Link
                  key={item.name}
                  to={item.path}
                  className={`font-inter py-2 px-2 transition-colors ${
                    location.pathname === item.path 
                      ? 'text-tibet-red' 
                      : 'text-gray-700 hover:text-tibet-red'
                  }`}
                  onClick={() => setMobileMenuOpen(false)}
                >
                  {item.name}
                </Link>
              ))}
              <Link to="/shop" onClick={() => setMobileMenuOpen(false)}>
                <Button className="bg-tibet-red hover:bg-tibet-red/90 text-white mt-2">
                  Shop Now
                </Button>
              </Link>
            </nav>
          </div>
        </div>
      )}
    </header>
  );
};

export default Header;
