import { ArrowRight } from "lucide-react";
import { ImageWithFallback } from "./figma/ImageWithFallback";

const categories = [
  {
    id: 1,
    title: "Men's Collection",
    subtitle: "Performance & Style",
    image: "https://images.unsplash.com/photo-1723797942362-6a3ab47d0e6a?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwcmVtaXVtJTIwbHV4dXJ5JTIwc25lYWtlcnN8ZW58MXx8fHwxNzU4NDQzMzQ4fDA&ixlib=rb-4.1.0&q=80&w=1080",
    gradient: "from-blue-500/80 to-cyan-400/80",
    items: "250+ Items"
  },
  {
    id: 2,
    title: "Women's Collection",
    subtitle: "Elegance Redefined",
    image: "https://images.unsplash.com/photo-1721476565762-4e890ae46bf2?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxsdXh1cnklMjB3b21lbiUyMGhlZWxzfGVufDF8fHx8MTc1ODQ0MzM0OXww&ixlib=rb-4.1.0&q=80&w=1080",
    gradient: "from-pink-500/80 to-purple-500/80",
    items: "180+ Items"
  },
  {
    id: 3,
    title: "Futuristic Sneakers",
    subtitle: "Next-Gen Tech",
    image: "https://images.unsplash.com/photo-1718417286278-b383b8a8ad6d?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxmdXR1cmlzdGljJTIwYXRobGV0aWMlMjBzaG9lc3xlbnwxfHx8fDE3NTg0NDMzNDl8MA&ixlib=rb-4.1.0&q=80&w=1080",
    gradient: "from-green-400/80 to-cyan-400/80",
    items: "75+ Items"
  },
  {
    id: 4,
    title: "Limited Editions",
    subtitle: "Exclusive Drops",
    image: "https://images.unsplash.com/photo-1639401226901-362b0438d5b6?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxsaW1pdGVkJTIwZWRpdGlvbiUyMHNuZWFrZXJzfGVufDF8fHx8MTc1ODQ0MzM1MHww&ixlib=rb-4.1.0&q=80&w=1080",
    gradient: "from-purple-500/80 to-pink-500/80",
    items: "12+ Items"
  }
];

export function CategoryShowcase() {
  return (
    <section className="py-20 bg-black relative overflow-hidden">
      {/* Background Effects */}
      <div className="absolute inset-0">
        <div className="absolute top-0 left-1/4 w-64 h-64 bg-cyan-400/10 rounded-full blur-3xl"></div>
        <div className="absolute bottom-0 right-1/4 w-64 h-64 bg-purple-500/10 rounded-full blur-3xl"></div>
      </div>

      <div className="container mx-auto px-6 relative z-10">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-6xl font-bold mb-4">
            <span className="bg-gradient-to-r from-cyan-400 via-purple-500 to-pink-500 bg-clip-text text-transparent">
              COLLECTIONS
            </span>
          </h2>
          <p className="text-gray-400 text-lg max-w-2xl mx-auto">
            Discover our curated selection of premium footwear designed for the future
          </p>
        </div>

        {/* Categories Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8" style={{ perspective: "1200px" }}>
          {categories.map((category, index) => (
            <div
              key={category.id}
              className="group relative h-96 rounded-2xl overflow-hidden cursor-pointer transform-gpu transition-all duration-700 hover:rotateY-12 hover:rotateX-6 hover:translateY--8 hover:scale-105"
              style={{ 
                animationDelay: `${index * 100}ms`,
                transformStyle: "preserve-3d"
              }}
            >
              {/* 3D Shadow */}
              <div className="absolute inset-0 bg-gradient-to-br from-cyan-400/30 to-purple-500/30 rounded-2xl blur-xl transform translateY-8 translateZ--20 opacity-0 group-hover:opacity-60 transition-all duration-700"></div>
              
              {/* Background Image with 3D depth */}
              <div className="absolute inset-0 transform-gpu transition-all duration-700 group-hover:translateZ-4">
                <ImageWithFallback
                  src={category.image}
                  alt={category.title}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
                
                {/* 3D Image Overlay */}
                <div className="absolute inset-0 bg-gradient-to-br from-transparent via-cyan-400/10 to-purple-500/20 transform translateZ-2"></div>
              </div>

              {/* Gradient Overlay */}
              <div className={`absolute inset-0 bg-gradient-to-t ${category.gradient} opacity-60 group-hover:opacity-80 transition-opacity duration-300`}></div>

              {/* Glass Effect */}
              <div className="absolute inset-0 bg-white/10 backdrop-blur-sm opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>

              {/* Content */}
              <div className="absolute inset-0 p-6 flex flex-col justify-end text-white">
                <div className="transform translate-y-4 group-hover:translate-y-0 transition-transform duration-300">
                  <div className="text-sm text-cyan-300 mb-2 opacity-80">
                    {category.items}
                  </div>
                  <h3 className="text-xl font-bold mb-2">{category.title}</h3>
                  <p className="text-sm text-gray-200 mb-4 opacity-80">
                    {category.subtitle}
                  </p>
                  
                  {/* CTA Button */}
                  <button className="inline-flex items-center gap-2 text-sm font-medium text-cyan-400 opacity-0 group-hover:opacity-100 transition-all duration-300 transform translate-x-4 group-hover:translate-x-0">
                    Explore Collection
                    <ArrowRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1" />
                  </button>
                </div>
              </div>

              {/* Neon Border Effect */}
              <div className="absolute inset-0 rounded-2xl border-2 border-transparent group-hover:border-cyan-400/50 transition-all duration-300"></div>
              
              {/* Glowing Corner */}
              <div className="absolute top-4 right-4 w-3 h-3 bg-cyan-400 rounded-full opacity-0 group-hover:opacity-100 animate-pulse transition-opacity duration-300"></div>
            </div>
          ))}
        </div>

        {/* View All Button */}
        <div className="text-center mt-16">
          <button className="group relative px-8 py-4 bg-gradient-to-r from-cyan-400/20 to-purple-500/20 border border-cyan-400/30 rounded-xl text-cyan-400 font-medium backdrop-blur-sm hover:from-cyan-400/30 hover:to-purple-500/30 transition-all duration-300 transform hover:scale-105">
            <span className="relative z-10">View All Collections</span>
            <div className="absolute inset-0 rounded-xl bg-gradient-to-r from-cyan-400 to-purple-500 opacity-0 group-hover:opacity-20 transition-opacity duration-300"></div>
          </button>
        </div>
      </div>
    </section>
  );
}