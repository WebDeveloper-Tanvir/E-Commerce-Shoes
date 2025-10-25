import { Button } from "./ui/button";
import { ArrowRight, Sparkles } from "lucide-react";

export function HeroSection() {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden bg-gradient-to-br from-black via-gray-900 to-black" style={{ perspective: "2000px" }}>
      {/* 3D Animated Background Layers */}
      <div className="absolute inset-0">
        {/* Floating 3D Orbs */}
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-gradient-to-br from-cyan-400/30 to-blue-500/30 rounded-full blur-3xl animate-pulse transform-gpu rotateX-45 rotateY-45 translateZ-100" style={{animationDuration: "4s"}}></div>
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-gradient-to-br from-purple-500/30 to-pink-500/30 rounded-full blur-3xl animate-pulse delay-1000 transform-gpu rotateX--45 rotateY--45 translateZ-150" style={{animationDuration: "6s"}}></div>
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-gradient-to-r from-pink-500/20 via-cyan-400/20 to-purple-500/20 rounded-full blur-3xl animate-spin transform-gpu rotateZ-0" style={{animationDuration: "20s", transformStyle: "preserve-3d"}}></div>
        
        {/* Additional 3D Depth Layers */}
        <div className="absolute top-10 right-10 w-64 h-64 bg-gradient-to-br from-green-400/20 to-cyan-400/20 rounded-full blur-2xl animate-bounce transform-gpu translateZ-50" style={{animationDuration: "8s"}}></div>
        <div className="absolute bottom-10 left-10 w-48 h-48 bg-gradient-to-br from-yellow-400/15 to-orange-500/15 rounded-full blur-2xl animate-pulse transform-gpu translateZ-75" style={{animationDuration: "5s"}}></div>
      </div>

      {/* 3D Grid Pattern with Depth */}
      <div className="absolute inset-0 opacity-40 transform-gpu rotateX-75" style={{ transformStyle: "preserve-3d" }}>
        <div className="w-full h-full" style={{
          backgroundImage: `
            linear-gradient(rgba(0, 245, 255, 0.15) 1px, transparent 1px),
            linear-gradient(90deg, rgba(0, 245, 255, 0.15) 1px, transparent 1px),
            radial-gradient(circle at 50% 50%, rgba(138, 43, 226, 0.1) 0%, transparent 50%)
          `,
          backgroundSize: '50px 50px, 50px 50px, 200px 200px'
        }}></div>
      </div>

      {/* Floating 3D Geometric Shapes */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-20 left-20 w-8 h-8 bg-gradient-to-br from-cyan-400 to-blue-500 transform rotate-45 animate-spin opacity-60 transform-gpu translateZ-200" style={{animationDuration: "10s"}}></div>
        <div className="absolute top-40 right-32 w-6 h-6 bg-gradient-to-br from-purple-500 to-pink-500 rounded-full animate-bounce opacity-70 transform-gpu rotateY-45 translateZ-150" style={{animationDuration: "3s"}}></div>
        <div className="absolute bottom-32 left-1/3 w-12 h-12 bg-gradient-to-br from-green-400 to-cyan-400 clip-path-triangle animate-pulse opacity-50 transform-gpu rotateX-30 translateZ-100" style={{animationDuration: "7s"}}></div>
        <div className="absolute bottom-20 right-20 w-10 h-10 bg-gradient-to-br from-yellow-400 to-orange-500 rounded-lg animate-spin opacity-60 transform-gpu rotateZ-45 translateZ-120" style={{animationDuration: "12s"}}></div>
      </div>

      <div className="relative z-10 container mx-auto px-6 text-center">
        <div className="max-w-4xl mx-auto">
          {/* Badge */}
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-gradient-to-r from-cyan-400/20 to-purple-500/20 border border-cyan-400/30 backdrop-blur-sm mt-16 mb-8 group hover:scale-105 transition-transform duration-300">
            <Sparkles className="w-4 h-4 text-cyan-400 animate-spin" style={{animationDuration: "3s"}} />
            <span className="text-cyan-400 text-sm tracking-wide">NEXT-GEN FOOTWEAR</span>
          </div>

          {/* Main Headline */}
          <h1 className="text-5xl md:text-7xl lg:text-8xl font-bold mb-6 leading-none">
            <span className="bg-gradient-to-r from-white via-cyan-400 to-white bg-clip-text text-transparent animate-pulse">
              FUTURE
            </span>
            <br />
            <span className="bg-gradient-to-r from-pink-500 via-purple-500 to-cyan-400 bg-clip-text text-transparent">
              STEPS
            </span>
          </h1>

          {/* Tagline */}
          <p className="text-xl md:text-2xl text-gray-300 mb-12 max-w-2xl mx-auto leading-relaxed">
            Experience the evolution of footwear with 
            <span className="text-cyan-400 font-medium"> premium designs </span>
            that transcend reality
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row gap-6 justify-center items-center">
            <Button 
              size="lg" 
              className="bg-gradient-to-r from-cyan-400 to-purple-500 hover:from-cyan-300 hover:to-purple-400 text-black font-bold px-8 py-4 rounded-xl text-lg group transform hover:scale-105 transition-all duration-300 shadow-lg shadow-cyan-400/25"
            >
              EXPLORE COLLECTION
              <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform duration-300" />
            </Button>
            
            <Button 
              variant="outline" 
              size="lg"
              className="border-2 border-cyan-400/50 text-cyan-400 hover:bg-cyan-400/10 px-8 py-4 rounded-xl text-lg backdrop-blur-sm group transform hover:scale-105 transition-all duration-300"
            >
              WATCH REVEAL
              <div className="ml-2 w-3 h-3 bg-cyan-400 rounded-full animate-ping"></div>
            </Button>
          </div>

          {/* Stats */}
          <div className="flex flex-wrap justify-center gap-8 md:gap-16 mt-16 pt-8 border-t border-gray-800">
            <div className="text-center group">
              <div className="text-3xl font-bold bg-gradient-to-r from-cyan-400 to-purple-500 bg-clip-text text-transparent group-hover:scale-110 transition-transform duration-300">
                500K+
              </div>
              <div className="text-gray-400 text-sm mt-1">Happy Customers</div>
            </div>
            <div className="text-center group">
              <div className="text-3xl font-bold bg-gradient-to-r from-pink-500 to-cyan-400 bg-clip-text text-transparent group-hover:scale-110 transition-transform duration-300">
                1000+
              </div>
              <div className="text-gray-400 text-sm mt-1">Unique Designs</div>
            </div>
            <div className="text-center group">
              <div className="text-3xl font-bold bg-gradient-to-r from-purple-500 to-pink-500 bg-clip-text text-transparent group-hover:scale-110 transition-transform duration-300">
                99.9%
              </div>
              <div className="text-gray-400 text-sm mt-1">Satisfaction Rate</div>
            </div>
          </div>
        </div>
      </div>

      {/* Floating Elements */}
      <div className="absolute top-20 left-10 w-4 h-4 bg-cyan-400 rounded-full animate-bounce delay-300 opacity-60"></div>
      <div className="absolute top-40 right-20 w-3 h-3 bg-purple-500 rounded-full animate-bounce delay-700 opacity-60"></div>
      <div className="absolute bottom-32 left-1/4 w-2 h-2 bg-pink-500 rounded-full animate-bounce delay-1000 opacity-60"></div>
    </section>
  );
}