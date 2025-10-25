import { ProductCard } from "./ProductCard";

const featuredProducts = [
  {
    id: 1,
    name: "Quantum Boost Elite",
    price: 299,
    originalPrice: 399,
    image: "https://images.unsplash.com/photo-1723797942362-6a3ab47d0e6a?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwcmVtaXVtJTIwbHV4dXJ5JTIwc25lYWtlcnN8ZW58MXx8fHwxNzU4NDQzMzQ4fDA&ixlib=rb-4.1.0&q=80&w=1080",
    rating: 4.8,
    reviews: 124,
    isNew: true
  },
  {
    id: 2,
    name: "Neon Runner Pro",
    price: 189,
    image: "https://images.unsplash.com/photo-1606890657878-16393aa45766?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwcmVtaXVtJTIwcnVubmluZyUyMHNob2VzfGVufDF8fHx8MTc1ODQ0MzM1MHww&ixlib=rb-4.1.0&q=80&w=1080",
    rating: 4.6,
    reviews: 89
  },
  {
    id: 3,
    name: "Cyber Luxe Heels",
    price: 459,
    image: "https://images.unsplash.com/photo-1721476565762-4e890ae46bf2?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxsdXh1cnklMjB3b21lbiUyMGhlZWxzfGVufDF8fHx8MTc1ODQ0MzM0OXww&ixlib=rb-4.1.0&q=80&w=1080",
    rating: 4.9,
    reviews: 67
  },
  {
    id: 4,
    name: "Holographic Limited",
    price: 599,
    image: "https://images.unsplash.com/photo-1639401226901-362b0438d5b6?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxsaW1pdGVkJTIwZWRpdGlvbiUyMHNuZWFrZXJzfGVufDF8fHx8MTc1ODQ0MzM1MHww&ixlib=rb-4.1.0&q=80&w=1080",
    rating: 5.0,
    reviews: 43,
    isLimited: true
  },
  {
    id: 5,
    name: "Urban Tech Boot",
    price: 329,
    originalPrice: 429,
    image: "https://images.unsplash.com/photo-1559943098-5c9e64d1ee16?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxoaWdoLWVuZCUyMGRlc2lnbmVyJTIwYm9vdHN8ZW58MXx8fHwxNzU4NDQzMzQ5fDA&ixlib=rb-4.1.0&q=80&w=1080",
    rating: 4.7,
    reviews: 156
  },
  {
    id: 6,
    name: "Futura Sport",
    price: 249,
    image: "https://images.unsplash.com/photo-1718417286278-b383b8a8ad6d?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxmdXR1cmlzdGljJTIwYXRobGV0aWMlMjBzaG9lc3xlbnwxfHx8fDE3NTg0NDMzNDl8MA&ixlib=rb-4.1.0&q=80&w=1080",
    rating: 4.5,
    reviews: 98,
    isNew: true
  }
];

interface FeaturedProductsProps {
  onAddToCart: (product: any) => void;
  onViewDetails: (product: any) => void;
}

export function FeaturedProducts({ onAddToCart, onViewDetails }: FeaturedProductsProps) {
  return (
    <section className="py-20 bg-gradient-to-br from-black via-gray-900 to-black relative overflow-hidden" style={{ perspective: "1500px" }}>
      {/* 3D Background Effects */}
      <div className="absolute inset-0" style={{ transformStyle: "preserve-3d" }}>
        {/* Main 3D Orbs */}
        <div className="absolute top-1/4 right-1/4 w-96 h-96 bg-gradient-to-br from-purple-500/20 to-pink-500/20 rounded-full blur-3xl animate-pulse transform-gpu rotateX-30 rotateY-45 translateZ-100"></div>
        <div className="absolute bottom-1/4 left-1/4 w-96 h-96 bg-gradient-to-br from-cyan-400/20 to-blue-500/20 rounded-full blur-3xl animate-pulse delay-1000 transform-gpu rotateX--30 rotateY--45 translateZ-80"></div>
        
        {/* Floating 3D Elements */}
        <div className="absolute top-10 left-1/2 w-32 h-32 bg-gradient-to-br from-green-400/15 to-cyan-400/15 rounded-full blur-2xl animate-bounce transform-gpu translateZ-150" style={{animationDuration: "6s"}}></div>
        <div className="absolute bottom-20 right-10 w-24 h-24 bg-gradient-to-br from-yellow-400/10 to-orange-500/10 rounded-full blur-xl animate-pulse transform-gpu rotateY-60 translateZ-120" style={{animationDuration: "4s"}}></div>
        
        {/* 3D Geometric Shapes */}
        <div className="absolute top-1/3 left-10 w-16 h-16 bg-gradient-to-br from-cyan-400/30 to-purple-500/30 transform rotate-45 animate-spin opacity-40 transform-gpu rotateX-45 translateZ-200" style={{animationDuration: "15s"}}></div>
        <div className="absolute bottom-1/3 right-1/3 w-12 h-12 bg-gradient-to-br from-pink-500/25 to-purple-500/25 rounded-lg animate-bounce opacity-50 transform-gpu rotateY-30 translateZ-180" style={{animationDuration: "8s"}}></div>
      </div>

      <div className="container mx-auto px-6 relative z-10">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-6xl font-bold mb-4">
            <span className="bg-gradient-to-r from-white via-cyan-400 to-purple-500 bg-clip-text text-transparent">
              FEATURED
            </span>
            <br />
            <span className="bg-gradient-to-r from-pink-500 to-cyan-400 bg-clip-text text-transparent">
              PRODUCTS
            </span>
          </h2>
          <p className="text-gray-400 text-lg max-w-2xl mx-auto">
            Handpicked premium footwear that defines the future of style and performance
          </p>
        </div>

        {/* Products Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {featuredProducts.map((product, index) => (
            <div
              key={product.id}
              className="animate-fade-in-up"
              style={{ animationDelay: `${index * 100}ms` }}
            >
              <ProductCard
                {...product}
                onAddToCart={onAddToCart}
                onViewDetails={onViewDetails}
              />
            </div>
          ))}
        </div>

        {/* Load More */}
        <div className="text-center mt-16">
          <button className="group relative px-12 py-4 bg-gradient-to-r from-cyan-400 to-purple-500 text-black font-bold rounded-xl hover:from-cyan-300 hover:to-purple-400 transition-all duration-300 transform hover:scale-105 shadow-lg shadow-cyan-400/25">
            <span className="relative z-10">Explore All Products</span>
            <div className="absolute inset-0 rounded-xl bg-white/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
          </button>
        </div>
      </div>

      {/* Custom Animations */}
      <style jsx>{`
        @keyframes fade-in-up {
          from {
            opacity: 0;
            transform: translateY(30px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
        
        .animate-fade-in-up {
          animation: fade-in-up 0.6s ease-out forwards;
          opacity: 0;
        }
      `}</style>
    </section>
  );
}