import { Heart, ShoppingBag, Star } from "lucide-react";
import { Button } from "./ui/button";
import { ImageWithFallback } from "./figma/ImageWithFallback";

interface ProductCardProps {
  id: number;
  name: string;
  price: number;
  originalPrice?: number;
  image: string;
  rating: number;
  reviews: number;
  isNew?: boolean;
  isLimited?: boolean;
  onAddToCart: (product: any) => void;
  onViewDetails: (product: any) => void;
}

export function ProductCard({
  id,
  name,
  price,
  originalPrice,
  image,
  rating,
  reviews,
  isNew,
  isLimited,
  onAddToCart,
  onViewDetails
}: ProductCardProps) {
  const product = { id, name, price, originalPrice, image, rating, reviews, isNew, isLimited };

  return (
    <div className="group relative bg-gray-900/50 backdrop-blur-sm border border-gray-800 rounded-2xl p-6 hover:border-cyan-400/50 transition-all duration-500 transform hover:scale-[1.02] hover:shadow-2xl hover:shadow-cyan-400/20">
      {/* Status Badges */}
      <div className="absolute top-4 left-4 z-10 flex flex-col gap-2">
        {isNew && (
          <div className="px-3 py-1 bg-gradient-to-r from-green-400 to-cyan-400 text-black text-xs font-bold rounded-full">
            NEW
          </div>
        )}
        {isLimited && (
          <div className="px-3 py-1 bg-gradient-to-r from-pink-500 to-purple-500 text-white text-xs font-bold rounded-full animate-pulse">
            LIMITED
          </div>
        )}
      </div>

      {/* Wishlist Button */}
      <button className="absolute top-4 right-4 z-10 w-10 h-10 bg-black/50 backdrop-blur-sm border border-gray-700 rounded-full flex items-center justify-center text-gray-400 hover:text-pink-400 hover:border-pink-400/50 transition-all duration-300 opacity-0 group-hover:opacity-100">
        <Heart className="w-5 h-5" />
      </button>

      {/* Product Image */}
      <div className="relative mb-6 overflow-visible rounded-xl bg-gradient-to-br from-gray-800/50 to-gray-900/50" style={{ perspective: "1000px" }}>
        <div className="aspect-square p-8 relative">
          {/* 3D Shadow Base */}
          <div className="absolute inset-4 bg-gradient-to-br from-cyan-400/20 to-purple-500/20 rounded-lg blur-xl transform translate-y-4 opacity-60 group-hover:opacity-100 transition-all duration-700"></div>
          
          {/* Main Image with 3D Transform */}
          <div className="relative transform-gpu transition-all duration-700 group-hover:rotateX-12 group-hover:rotateY-12 group-hover:translateY--4 group-hover:scale-105" style={{ transformStyle: "preserve-3d" }}>
            <ImageWithFallback
              src={image}
              alt={name}
              className="w-full h-full object-cover rounded-lg shadow-2xl shadow-cyan-400/30"
            />
            
            {/* 3D Reflection */}
            <div className="absolute inset-0 bg-gradient-to-t from-white/10 via-transparent to-transparent rounded-lg transform translateZ-1"></div>
            
            {/* Floating Particles */}
            <div className="absolute -top-2 -right-2 w-3 h-3 bg-cyan-400 rounded-full animate-bounce opacity-0 group-hover:opacity-100 transition-opacity duration-300 delay-100"></div>
            <div className="absolute -bottom-2 -left-2 w-2 h-2 bg-purple-500 rounded-full animate-bounce opacity-0 group-hover:opacity-100 transition-opacity duration-300 delay-200"></div>
            <div className="absolute top-1/4 -right-3 w-1.5 h-1.5 bg-pink-400 rounded-full animate-pulse opacity-0 group-hover:opacity-100 transition-opacity duration-300 delay-300"></div>
          </div>
        </div>
        
        {/* Holographic Overlay */}
        <div className="absolute inset-0 bg-gradient-to-br from-cyan-400/5 via-purple-500/5 to-pink-500/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500 rounded-xl" style={{
          background: `
            linear-gradient(45deg, transparent 30%, rgba(0, 245, 255, 0.1) 50%, transparent 70%),
            linear-gradient(-45deg, transparent 30%, rgba(138, 43, 226, 0.1) 50%, transparent 70%)
          `
        }}></div>
        
        {/* Quick Add Button */}
        <Button
          size="sm"
          className="absolute bottom-4 left-1/2 transform -translate-x-1/2 translate-y-10 group-hover:translate-y-0 opacity-0 group-hover:opacity-100 transition-all duration-300 bg-gradient-to-r from-cyan-400 to-purple-500 text-black font-bold hover:from-cyan-300 hover:to-purple-400"
          onClick={() => onAddToCart(product)}
        >
          <ShoppingBag className="w-4 h-4 mr-2" />
          Quick Add
        </Button>
      </div>

      {/* Product Info */}
      <div className="space-y-3">
        {/* Rating */}
        <div className="flex items-center gap-2">
          <div className="flex items-center gap-1">
            {[...Array(5)].map((_, i) => (
              <Star
                key={i}
                className={`w-4 h-4 ${
                  i < Math.floor(rating)
                    ? "text-yellow-400 fill-yellow-400"
                    : "text-gray-600"
                }`}
              />
            ))}
          </div>
          <span className="text-gray-400 text-sm">({reviews})</span>
        </div>

        {/* Product Name */}
        <h3 
          className="text-lg font-bold text-white group-hover:text-cyan-400 transition-colors duration-300 cursor-pointer"
          onClick={() => onViewDetails(product)}
        >
          {name}
        </h3>

        {/* Price */}
        <div className="flex items-center gap-3">
          <span className="text-2xl font-bold bg-gradient-to-r from-cyan-400 to-purple-500 bg-clip-text text-transparent">
            ${price}
          </span>
          {originalPrice && (
            <span className="text-gray-500 line-through text-lg">
              ${originalPrice}
            </span>
          )}
          {originalPrice && (
            <span className="text-green-400 text-sm font-medium">
              Save ${originalPrice - price}
            </span>
          )}
        </div>

        {/* Add to Cart Button */}
        <Button
          className="w-full mt-4 bg-gray-800 border border-gray-700 text-gray-300 hover:bg-cyan-400/10 hover:border-cyan-400/50 hover:text-cyan-400 transition-all duration-300"
          onClick={() => onAddToCart(product)}
        >
          Add to Cart
        </Button>
      </div>

      {/* Glow Effect */}
      <div className="absolute inset-0 rounded-2xl bg-gradient-to-r from-cyan-400/0 via-cyan-400/0 to-purple-500/0 group-hover:from-cyan-400/10 group-hover:via-transparent group-hover:to-purple-500/10 transition-all duration-500 pointer-events-none"></div>
    </div>
  );
}