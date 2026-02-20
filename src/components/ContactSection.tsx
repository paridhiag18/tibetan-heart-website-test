
import React from 'react';
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";

const ContactSection = () => {
  return (
    <section id="contact" className="py-20 bg-gray-50 relative overflow-hidden">
      <div className="absolute inset-0 z-0 opacity-10">
        <div className="absolute top-20 right-20 w-60 h-60 border-2 border-tibet-green rounded-full"></div>
        <div className="absolute bottom-20 left-20 w-40 h-40 border-2 border-tibet-yellow rounded-full"></div>
      </div>
      
      <div className="container mx-auto px-4 relative z-10">
        <div className="max-w-3xl mx-auto text-center mb-16 animate-fade-in" style={{ animationDelay: '0.1s' }}>
          <span className="inline-block bg-tibet-red/10 text-tibet-red px-4 py-1 rounded-full font-inter text-sm mb-4">Get In Touch</span>
          <h2 className="font-playfair text-3xl md:text-4xl font-bold mb-6">Contact Us</h2>
          <div className="w-24 h-1 bg-tibet-red mx-auto mb-6"></div>
          <p className="text-gray-600 font-inter">
            Have a question about our products or interested in wholesale opportunities? We'd love to hear from you.
          </p>
        </div>
        
        <div className="max-w-5xl mx-auto">
          <div className="flex flex-col lg:flex-row gap-12 items-start">
            <div className="lg:w-2/5 animate-fade-in" style={{ animationDelay: '0.2s' }}>
              <div className="bg-white p-8 rounded-xl shadow-sm mb-8">
                <h3 className="font-playfair text-xl font-bold mb-6 text-tibet-red">Contact Information</h3>
                
                <div className="space-y-6">
                  <div className="flex items-start">
                    <div className="w-10 h-10 bg-tibet-red/10 rounded-full flex items-center justify-center mr-4 flex-shrink-0">
                      <svg className="w-5 h-5 text-tibet-red" viewBox="0 0 24 24" fill="none">
                        <path d="M3 5a2 2 0 012-2h14a2 2 0 012 2v14a2 2 0 01-2 2H5a2 2 0 01-2-2V5z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                        <path d="M3 7h18M8 3v4m8-4v4" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                      </svg>
                    </div>
                    <div>
                      <h4 className="font-inter font-medium text-gray-900 mb-1">Business Hours</h4>
                      <p className="text-gray-600">Monday - Friday: 9am - 5pm</p>
                      <p className="text-gray-600">Saturday: 10am - 2pm</p>
                    </div>
                  </div>
                  
                  <div className="flex items-start">
                    <div className="w-10 h-10 bg-tibet-blue/10 rounded-full flex items-center justify-center mr-4 flex-shrink-0">
                      <svg className="w-5 h-5 text-tibet-blue" viewBox="0 0 24 24" fill="none">
                        <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0118 0z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                        <circle cx="12" cy="10" r="3" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                      </svg>
                    </div>
                    <div>
                      <h4 className="font-inter font-medium text-gray-900 mb-1">Our Location</h4>
                      <p className="text-gray-600">123 Serenity Lane</p>
                      <p className="text-gray-600">Dharamshala, HP 176215</p>
                      <p className="text-gray-600">India</p>
                    </div>
                  </div>
                  
                  <div className="flex items-start">
                    <div className="w-10 h-10 bg-tibet-green/10 rounded-full flex items-center justify-center mr-4 flex-shrink-0">
                      <svg className="w-5 h-5 text-tibet-green" viewBox="0 0 24 24" fill="none">
                        <path d="M22 12h-4l-3 9L9 3l-3 9H2" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                      </svg>
                    </div>
                    <div>
                      <h4 className="font-inter font-medium text-gray-900 mb-1">Get In Touch</h4>
                      <p className="text-gray-600">Email: info@tibetantradition.com</p>
                      <p className="text-gray-600">Phone: +91 (123) 456-7890</p>
                    </div>
                  </div>
                </div>
                
                <div className="mt-8">
                  <h4 className="font-inter font-medium text-gray-900 mb-3">Follow Us</h4>
                  <div className="flex space-x-4">
                    {['facebook', 'instagram', 'twitter', 'pinterest'].map((social) => (
                      <a 
                        key={social}
                        href="#" 
                        className="w-10 h-10 bg-gray-100 rounded-full flex items-center justify-center text-gray-600 hover:bg-tibet-red hover:text-white transition-colors"
                        aria-label={`Follow us on ${social}`}
                      >
                        <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none">
                          <path d="M18 2h-3a5 5 0 00-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 011-1h3V2z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                        </svg>
                      </a>
                    ))}
                  </div>
                </div>
              </div>
            </div>
            
            <div className="lg:w-3/5 animate-fade-in" style={{ animationDelay: '0.3s' }}>
              <div className="bg-white p-8 rounded-xl shadow-sm">
                <h3 className="font-playfair text-xl font-bold mb-6 text-tibet-red">Send Us a Message</h3>
                
                <form className="space-y-6">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="space-y-2">
                      <Label htmlFor="name">Your Name</Label>
                      <Input id="name" placeholder="Enter your name" />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="email">Email Address</Label>
                      <Input id="email" type="email" placeholder="Enter your email" />
                    </div>
                  </div>
                  
                  <div className="space-y-2">
                    <Label htmlFor="subject">Subject</Label>
                    <Input id="subject" placeholder="How can we help you?" />
                  </div>
                  
                  <div className="space-y-2">
                    <Label htmlFor="message">Message</Label>
                    <Textarea id="message" placeholder="Tell us more about your inquiry..." className="min-h-[150px]" />
                  </div>
                  
                  <div className="flex justify-end">
                    <Button className="bg-tibet-red hover:bg-tibet-red/90 text-white">
                      Send Message
                    </Button>
                  </div>
                </form>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ContactSection;
