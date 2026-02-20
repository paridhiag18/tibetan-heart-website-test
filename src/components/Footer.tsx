
import React from 'react';

const Footer = () => {
  return (
    <footer id="contact" className="bg-gray-900 text-white pt-16 pb-8">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-12">
          {/* Brand Section */}
          <div>
            <div className="flex items-center mb-5">
              <div className="h-10 w-10 mr-3 bg-tibet-red rounded-full flex items-center justify-center">
                <span className="text-white font-playfair font-bold">TT</span>
              </div>
              <h3 className="text-xl font-playfair font-bold">
                <span className="text-tibet-red">Tibetan</span> Tradition
              </h3>
            </div>
            <p className="text-gray-400 font-inter mb-6">
              Authentic Tibetan spiritual and cultural products, sourced with respect for tradition and craftsmanship.
            </p>
            <div className="flex space-x-4">
              {['facebook', 'twitter', 'instagram', 'youtube'].map(social => (
                <a key={social} href={`#${social}`} className="w-10 h-10 bg-gray-800 rounded-full flex items-center justify-center hover:bg-tibet-red transition-colors">
                  <span className="sr-only">{social}</span>
                  <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none">
                    <path 
                      d="M12 2C6.477 2 2 6.477 2 12C2 17.523 6.477 22 12 22C17.523 22 22 17.523 22 12C22 6.477 17.523 2 12 2Z" 
                      stroke="currentColor" 
                      strokeWidth="2" 
                      strokeLinecap="round" 
                      strokeLinejoin="round"
                    />
                  </svg>
                </a>
              ))}
            </div>
          </div>
          
          {/* Quick Links */}
          <div>
            <h4 className="text-lg font-playfair font-bold mb-5">Quick Links</h4>
            <ul className="space-y-3 font-inter">
              {['Home', 'Shop', 'About Us', 'Products', 'Contact'].map(link => (
                <li key={link}>
                  <a href={`#${link.toLowerCase().replace(' ', '-')}`} className="text-gray-400 hover:text-tibet-red transition-colors">
                    {link}
                  </a>
                </li>
              ))}
            </ul>
          </div>
          
          {/* Product Categories */}
          <div>
            <h4 className="text-lg font-playfair font-bold mb-5">Products</h4>
            <ul className="space-y-3 font-inter">
              {['Prayer Flags', 'Lungta', 'Buddhist Flags', 'Bhutani Khaada', 'Ceremonial Items', 'Decorative Arts'].map(category => (
                <li key={category}>
                  <a href="#shop" className="text-gray-400 hover:text-tibet-red transition-colors">
                    {category}
                  </a>
                </li>
              ))}
            </ul>
          </div>
          
          {/* Contact Information */}
          <div>
            <h4 className="text-lg font-playfair font-bold mb-5">Contact Us</h4>
            <ul className="space-y-4 font-inter">
              <li className="flex items-start">
                <svg className="w-5 h-5 text-tibet-red mt-1 mr-3" viewBox="0 0 24 24" fill="none">
                  <path d="M17.6569 16.6569L16.2427 18.0711C16.2427 18.0711 13.3284 19.4853 8.48528 14.6422C3.64214 9.79899 5.05635 6.88472 5.05635 6.88472L6.47056 5.47051C7.24069 4.70038 8.50399 4.74231 9.22325 5.46157L11.3442 7.58249C12.0634 8.30175 12.1054 9.56505 11.3353 10.3352L10.6282 11.0422C10.6282 11.0422 10.6282 12.4564 12.0424 13.8706C13.4566 15.2848 14.8708 15.2848 14.8708 15.2848L15.5778 14.5778C16.348 13.8077 17.6113 13.8496 18.3306 14.5689L20.4515 16.6898C21.1707 17.409 21.2127 18.6724 20.4426 19.4425L19.0284 20.8567C19.0284 20.8567 16.1141 22.2709 11.271 17.4277C10.3284 16.4851 9.2858 15.4425 8.44321 14.4449" 
                        stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
                <span className="text-gray-400">+1 (555) 123-4567</span>
              </li>
              <li className="flex items-start">
                <svg className="w-5 h-5 text-tibet-red mt-1 mr-3" viewBox="0 0 24 24" fill="none">
                  <path d="M3 8L10.8906 13.2604C11.5624 13.7083 12.4376 13.7083 13.1094 13.2604L21 8M5 19H19C20.1046 19 21 18.1046 21 17V7C21 5.89543 20.1046 5 19 5H5C3.89543 5 3 5.89543 3 7V17C3 18.1046 3.89543 19 5 19Z" 
                        stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
                <span className="text-gray-400">info@tibetantradition.com</span>
              </li>
              <li className="flex items-start">
                <svg className="w-5 h-5 text-tibet-red mt-1 mr-3" viewBox="0 0 24 24" fill="none">
                  <path d="M17.6569 16.6569C14.5327 19.781 9.46734 19.781 6.34315 16.6569C3.21895 13.5327 3.21895 8.46734 6.34315 5.34315C9.46734 2.21895 14.5327 2.21895 17.6569 5.34315C20.781 8.46734 20.781 13.5327 17.6569 16.6569Z" 
                        stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                  <path d="M15 12C15 13.6569 13.6569 15 12 15C10.3431 15 9 13.6569 9 12C9 10.3431 10.3431 9 12 9C13.6569 9 15 10.3431 15 12Z" 
                        stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
                <span className="text-gray-400">123 Spiritual Avenue<br />Dharamshala, HP 176219<br />India</span>
              </li>
            </ul>
          </div>
        </div>
        
        {/* Newsletter */}
        <div className="max-w-3xl mx-auto border-t border-gray-800 pt-8 pb-8">
          <div className="text-center mb-6">
            <h4 className="font-playfair text-xl font-bold mb-2">Subscribe to Our Newsletter</h4>
            <p className="text-gray-400 font-inter">
              Stay updated with our latest products and traditional insights
            </p>
          </div>
          <form className="flex flex-col sm:flex-row gap-3 max-w-lg mx-auto">
            <input 
              type="email" 
              placeholder="Your email address" 
              className="flex-1 bg-gray-800 text-white border border-gray-700 rounded-full px-5 py-3 focus:outline-none focus:border-tibet-red"
              required
            />
            <button 
              type="submit" 
              className="bg-tibet-red hover:bg-tibet-red/90 text-white font-inter font-medium px-6 py-3 rounded-full whitespace-nowrap"
            >
              Subscribe
            </button>
          </form>
        </div>
        
        {/* Copyright */}
        <div className="text-center pt-8 border-t border-gray-800">
          <p className="text-gray-500 font-inter text-sm">
            &copy; 2025 Tibetan Tradition. All rights reserved. Designed with respect for Tibetan culture.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
