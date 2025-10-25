import { Mail, Instagram, Twitter, Facebook, Youtube, MapPin, Phone } from "lucide-react";
import { Button } from "./ui/button";
import { Input } from "./ui/input";

export function Footer() {
  return (
    <footer className="relative bg-black border-t border-gray-800 overflow-hidden" style={{ perspective: "1000px" }}>
      {/* 3D Background Effects */}
      <div className="absolute inset-0" style={{ transformStyle: "preserve-3d" }}>
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-gradient-to-br from-cyan-400/10 to-blue-500/10 rounded-full blur-3xl transform-gpu rotateX-30 rotateY-45 translateZ-50 animate-float3d"></div>
        <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-gradient-to-br from-purple-500/10 to-pink-500/10 rounded-full blur-3xl transform-gpu rotateX--30 rotateY--45 translateZ-75 animate-float3d" style={{animationDelay: "3s"}}></div>
        
        {/* Additional 3D Elements */}
        <div className="absolute top-1/4 right-10 w-32 h-32 bg-gradient-to-br from-green-400/8 to-cyan-400/8 rounded-full blur-2xl transform-gpu rotateY-60 translateZ-100 animate-hologram"></div>
        <div className="absolute bottom-1/3 left-10 w-24 h-24 bg-gradient-to-br from-yellow-400/6 to-orange-500/6 rounded-full blur-xl transform-gpu rotateX-45 translateZ-120 animate-rotate3d" style={{animationDuration: "25s"}}></div>
      </div>

      <div className="container mx-auto px-6 py-16 relative z-10">
        {/* Newsletter Section */}
        <div className="text-center mb-16 pb-16 border-b border-gray-800">
          <h3 className="text-3xl md:text-4xl font-bold mb-4">
            <span className="bg-gradient-to-r from-cyan-400 to-purple-500 bg-clip-text text-transparent">
              STAY CONNECTED
            </span>
          </h3>
          <p className="text-gray-400 text-lg mb-8 max-w-2xl mx-auto">
            Get exclusive access to limited drops, early releases, and futuristic footwear updates
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 max-w-md mx-auto">
            <Input
              type="email"
              placeholder="Enter your email"
              className="flex-1 bg-gray-900/50 border-gray-700 text-white placeholder-gray-500 focus:border-cyan-400/50 focus:ring-cyan-400/20"
            />
            <Button className="bg-gradient-to-r from-cyan-400 to-purple-500 hover:from-cyan-300 hover:to-purple-400 text-black font-bold px-8">
              <Mail className="w-4 h-4 mr-2" />
              Subscribe
            </Button>
          </div>
        </div>

        {/* Main Footer Content */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
          {/* Brand Section */}
          <div className="space-y-6">
            <div className="flex items-center space-x-2">
              <div className="w-10 h-10 bg-gradient-to-r from-cyan-400 to-purple-500 rounded-lg flex items-center justify-center">
                <span className="text-black font-bold text-lg">S</span>
              </div>
              <span className="text-2xl font-bold bg-gradient-to-r from-cyan-400 to-purple-500 bg-clip-text text-transparent">
                SOLARIS
              </span>
            </div>
            <p className="text-gray-400 leading-relaxed">
              Pioneering the future of footwear with cutting-edge designs that blur the line between style and technology.
            </p>
            <div className="flex space-x-4">
              <button className="w-10 h-10 bg-gray-800 hover:bg-cyan-400/20 border border-gray-700 hover:border-cyan-400/50 rounded-lg flex items-center justify-center text-gray-400 hover:text-cyan-400 transition-all duration-300">
                <Instagram className="w-5 h-5" />
              </button>
              <button className="w-10 h-10 bg-gray-800 hover:bg-cyan-400/20 border border-gray-700 hover:border-cyan-400/50 rounded-lg flex items-center justify-center text-gray-400 hover:text-cyan-400 transition-all duration-300">
                <Twitter className="w-5 h-5" />
              </button>
              <button className="w-10 h-10 bg-gray-800 hover:bg-cyan-400/20 border border-gray-700 hover:border-cyan-400/50 rounded-lg flex items-center justify-center text-gray-400 hover:text-cyan-400 transition-all duration-300">
                <Facebook className="w-5 h-5" />
              </button>
              <button className="w-10 h-10 bg-gray-800 hover:bg-cyan-400/20 border border-gray-700 hover:border-cyan-400/50 rounded-lg flex items-center justify-center text-gray-400 hover:text-cyan-400 transition-all duration-300">
                <Youtube className="w-5 h-5" />
              </button>
            </div>
          </div>

          {/* Shop Links */}
          <div className="space-y-6">
            <h4 className="text-lg font-bold text-white">Shop</h4>
            <ul className="space-y-3">
              {["Men's Collection", "Women's Collection", "Sneakers", "Limited Editions", "New Arrivals", "Sale"].map((link) => (
                <li key={link}>
                  <a href="#" className="text-gray-400 hover:text-cyan-400 transition-colors duration-300 group flex items-center">
                    {link}
                    <span className="ml-2 w-0 group-hover:w-2 h-0.5 bg-cyan-400 transition-all duration-300"></span>
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Support Links */}
          <div className="space-y-6">
            <h4 className="text-lg font-bold text-white">Support</h4>
            <ul className="space-y-3">
              {["Size Guide", "Shipping Info", "Returns", "Customer Care", "Track Order", "FAQ"].map((link) => (
                <li key={link}>
                  <a href="#" className="text-gray-400 hover:text-cyan-400 transition-colors duration-300 group flex items-center">
                    {link}
                    <span className="ml-2 w-0 group-hover:w-2 h-0.5 bg-cyan-400 transition-all duration-300"></span>
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div className="space-y-6">
            <h4 className="text-lg font-bold text-white">Contact</h4>
            <div className="space-y-4">
              <div className="flex items-start gap-3">
                <MapPin className="w-5 h-5 text-cyan-400 mt-1 flex-shrink-0" />
                <div>
                  <p className="text-white text-sm font-medium">Headquarters</p>
                  <p className="text-gray-400 text-sm">Neo Tokyo District<br />Cyber Plaza, Level 42</p>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <Phone className="w-5 h-5 text-cyan-400 flex-shrink-0" />
                <div>
                  <p className="text-white text-sm font-medium">24/7 Support</p>
                  <p className="text-gray-400 text-sm">+1 (555) SOLARIS</p>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <Mail className="w-5 h-5 text-cyan-400 flex-shrink-0" />
                <div>
                  <p className="text-white text-sm font-medium">Email</p>
                  <p className="text-gray-400 text-sm">future@solaris.com</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Section */}
        <div className="pt-8 border-t border-gray-800">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            <div className="flex flex-wrap items-center gap-6 text-gray-400 text-sm">
              <a href="#" className="hover:text-cyan-400 transition-colors duration-300">Privacy Policy</a>
              <a href="#" className="hover:text-cyan-400 transition-colors duration-300">Terms of Service</a>
              <a href="#" className="hover:text-cyan-400 transition-colors duration-300">Cookies</a>
              <a href="#" className="hover:text-cyan-400 transition-colors duration-300">Accessibility</a>
            </div>
            <p className="text-gray-500 text-sm">
              © 2025 Solaris. All rights reserved. Designed for the future.
            </p>
          </div>
        </div>
      </div>

      {/* Animated Elements */}
      <div className="absolute bottom-10 left-10 w-2 h-2 bg-cyan-400 rounded-full animate-pulse opacity-60"></div>
      <div className="absolute top-20 right-20 w-3 h-3 bg-purple-500 rounded-full animate-pulse delay-500 opacity-60"></div>
    </footer>
  );
}