import { useState } from "react";
import { Button } from "./ui/button";
import { Badge } from "./ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "./ui/tabs";
import { ProductViewer360 } from "./ProductViewer360";
import { ProductConfigurator } from "./ProductConfigurator";
import { ARTryOn } from "./ARTryOn";
import { ImageWithFallback } from "./figma/ImageWithFallback";
import { ArrowLeft, Heart, Share2, ShoppingCart, Star, RotateCcw, Palette, Camera, Zap, Shield, Truck, Award } from "lucide-react";

interface Product {
  id: number;
  name: string;
  price: number;
  rating: number;
  reviews: number;
  description: string;
  features: string[];
  images: string[];
  image: string;
}

interface ProductPageProps {
  product: Product;
  onBack: () => void;
  onAddToCart: (product: any) => void;
}

export function ProductPage({ product, onBack, onAddToCart }: ProductPageProps) {
  const [activeTab, setActiveTab] = useState("360view");
  const [isWishlisted, setIsWishlisted] = useState(false);
  const [selectedSize, setSelectedSize] = useState("9");
  const [currentConfig, setCurrentConfig] = useState(null);

  const sizes = ["7", "7.5", "8", "8.5", "9", "9.5", "10", "10.5", "11", "11.5", "12"];

  const productImages360 = [
    "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=800",
    "https://images.unsplash.com/photo-1623961750651-da5deaa8a49e?w=800",
    "https://images.unsplash.com/photo-1657273403575-c4b9c9a102b7?w=800",
    "https://images.unsplash.com/photo-1651358908517-dfdf6a1d0cc2?w=800",
    "https://images.unsplash.com/photo-1713603577917-27ad05a6524a?w=800",
    "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=800",
    "https://images.unsplash.com/photo-1623961750651-da5deaa8a49e?w=800",
    "https://images.unsplash.com/photo-1657273403575-c4b9c9a102b7?w=800"
  ];

  const handleAddToCart = () => {
    const productToAdd = {
      ...product,
      size: `US ${selectedSize}`,
      configuration: currentConfig
    };
    onAddToCart(productToAdd);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-black via-gray-900 to-black text-white overflow-hidden">
      {/* 3D Background Effects */}
      <div className="fixed inset-0 pointer-events-none" style={{ perspective: "2000px" }}>
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-gradient-to-br from-cyan-400/10 to-blue-500/10 rounded-full blur-3xl animate-float3d transform-gpu translateZ-100" />
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-gradient-to-br from-purple-500/10 to-pink-500/10 rounded-full blur-3xl animate-float3d transform-gpu translateZ-150" style={{animationDelay: "2s"}} />
      </div>

      {/* Header */}
      <header className="relative z-10 p-6 bg-black/50 backdrop-blur-xl border-b border-cyan-400/20">
        <div className="flex items-center justify-between max-w-7xl mx-auto">
          <div className="flex items-center gap-4">
            <Button
              onClick={onBack}
              variant="outline"
              size="sm"
              className="bg-black/60 border-cyan-400/30 text-cyan-400 hover:bg-cyan-400/20"
            >
              <ArrowLeft className="w-4 h-4 mr-2" />
              Back
            </Button>
            <div>
              <h1 className="text-2xl font-bold">{product.name}</h1>
              <div className="flex items-center gap-2 mt-1">
                <div className="flex items-center gap-1">
                  {[...Array(5)].map((_, i) => (
                    <Star 
                      key={i} 
                      className={`w-4 h-4 ${i < Math.floor(product.rating) ? 'text-yellow-400 fill-current' : 'text-gray-600'}`} 
                    />
                  ))}
                </div>
                <span className="text-gray-400 text-sm">({product.reviews} reviews)</span>
              </div>
            </div>
          </div>
          
          <div className="flex items-center gap-3">
            <Button
              variant="outline"
              size="sm"
              onClick={() => setIsWishlisted(!isWishlisted)}
              className={`bg-black/60 border-cyan-400/30 hover:bg-cyan-400/20 ${
                isWishlisted ? 'text-red-400 border-red-400/30' : 'text-cyan-400'
              }`}
            >
              <Heart className={`w-4 h-4 ${isWishlisted ? 'fill-current' : ''}`} />
            </Button>
            <Button
              variant="outline"
              size="sm"
              className="bg-black/60 border-cyan-400/30 text-cyan-400 hover:bg-cyan-400/20"
            >
              <Share2 className="w-4 h-4" />
            </Button>
          </div>
        </div>
      </header>

      <div className="relative z-10 max-w-7xl mx-auto p-6">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          
          {/* Left Column - Interactive Viewers */}
          <div className="lg:col-span-2 space-y-6">
            
            {/* Tab Navigation */}
            <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
              <TabsList className="grid w-full grid-cols-3 bg-black/50 border border-cyan-400/20">
                <TabsTrigger 
                  value="360view" 
                  className="data-[state=active]:bg-cyan-400/20 data-[state=active]:text-cyan-400 text-gray-400"
                >
                  <RotateCcw className="w-4 h-4 mr-2" />
                  360° View
                </TabsTrigger>
                <TabsTrigger 
                  value="configurator"
                  className="data-[state=active]:bg-purple-400/20 data-[state=active]:text-purple-400 text-gray-400"
                >
                  <Palette className="w-4 h-4 mr-2" />
                  Configurator
                </TabsTrigger>
                <TabsTrigger 
                  value="ar-tryon"
                  className="data-[state=active]:bg-pink-400/20 data-[state=active]:text-pink-400 text-gray-400"
                >
                  <Camera className="w-4 h-4 mr-2" />
                  AR Try-On
                </TabsTrigger>
              </TabsList>

              <div className="mt-6 h-[600px]">
                <TabsContent value="360view" className="h-full m-0">
                  <ProductViewer360 
                    images={productImages360}
                    productName={product.name}
                    isActive={activeTab === "360view"}
                  />
                </TabsContent>
                
                <TabsContent value="configurator" className="h-full m-0">
                  <ProductConfigurator 
                    baseProduct={{
                      name: product.name,
                      basePrice: product.price,
                      baseImage: product.image
                    }}
                    onConfigurationChange={setCurrentConfig}
                  />
                </TabsContent>
                
                <TabsContent value="ar-tryon" className="h-full m-0">
                  <ARTryOn 
                    productImage={product.image}
                    productName={product.name}
                  />
                </TabsContent>
              </div>
            </Tabs>
          </div>

          {/* Right Column - Product Info & Purchase */}
          <div className="space-y-6">
            
            {/* Price & Availability */}
            <div className="bg-gradient-to-br from-gray-900/50 to-black/50 backdrop-blur-sm border border-cyan-400/20 rounded-2xl p-6">
              <div className="flex items-center justify-between mb-4">
                <div>
                  <div className="text-3xl font-bold bg-gradient-to-r from-cyan-400 to-purple-500 bg-clip-text text-transparent">
                    ${currentConfig?.totalPrice || product.price}
                  </div>
                  {currentConfig && (
                    <div className="text-sm text-gray-400">
                      Base: ${product.price} + Customization: ${currentConfig.totalPrice - product.price}
                    </div>
                  )}
                </div>
                <Badge className="bg-green-400/20 text-green-400 border-green-400/30">
                  In Stock
                </Badge>
              </div>

              {/* Size Selection */}
              <div className="mb-6">
                <h4 className="text-white font-semibold mb-3">Size (US)</h4>
                <div className="grid grid-cols-6 gap-2">
                  {sizes.map((size) => (
                    <button
                      key={size}
                      onClick={() => setSelectedSize(size)}
                      className={`aspect-square rounded-lg border-2 transition-all duration-300 ${
                        selectedSize === size
                          ? "border-cyan-400 bg-cyan-400/10 text-cyan-400"
                          : "border-gray-600 hover:border-gray-500 text-gray-400 hover:text-white"
                      }`}
                    >
                      {size}
                    </button>
                  ))}
                </div>
              </div>

              {/* Add to Cart */}
              <Button 
                onClick={handleAddToCart}
                className="w-full bg-gradient-to-r from-cyan-400 to-purple-500 hover:from-cyan-500 hover:to-purple-600 text-black font-bold py-4 text-lg mb-4"
              >
                <ShoppingCart className="w-5 h-5 mr-2" />
                Add to Cart • ${currentConfig?.totalPrice || product.price}
              </Button>

              {/* Quick Actions */}
              <div className="grid grid-cols-2 gap-3">
                <Button variant="outline" className="border-yellow-400/30 text-yellow-400 hover:bg-yellow-400/20">
                  <Zap className="w-4 h-4 mr-2" />
                  Buy Now
                </Button>
                <Button variant="outline" className="border-gray-600 text-gray-400 hover:bg-gray-700/50">
                  Size Guide
                </Button>
              </div>
            </div>

            {/* Product Features */}
            <div className="bg-gradient-to-br from-gray-900/50 to-black/50 backdrop-blur-sm border border-cyan-400/20 rounded-2xl p-6">
              <h3 className="text-lg font-bold text-white mb-4">Key Features</h3>
              <div className="space-y-3">
                {product.features.map((feature, index) => (
                  <div key={index} className="flex items-center gap-3 text-sm">
                    <div className="w-2 h-2 bg-gradient-to-r from-cyan-400 to-purple-500 rounded-full" />
                    <span className="text-gray-300">{feature}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Trust Badges */}
            <div className="bg-gradient-to-br from-gray-900/50 to-black/50 backdrop-blur-sm border border-cyan-400/20 rounded-2xl p-6">
              <div className="grid grid-cols-3 gap-4 text-center">
                <div className="flex flex-col items-center gap-2">
                  <Shield className="w-6 h-6 text-green-400" />
                  <span className="text-xs text-gray-400">Warranty</span>
                </div>
                <div className="flex flex-col items-center gap-2">
                  <Truck className="w-6 h-6 text-blue-400" />
                  <span className="text-xs text-gray-400">Free Shipping</span>
                </div>
                <div className="flex flex-col items-center gap-2">
                  <Award className="w-6 h-6 text-yellow-400" />
                  <span className="text-xs text-gray-400">Authentic</span>
                </div>
              </div>
            </div>

            {/* Product Description */}
            <div className="bg-gradient-to-br from-gray-900/50 to-black/50 backdrop-blur-sm border border-cyan-400/20 rounded-2xl p-6">
              <h3 className="text-lg font-bold text-white mb-4">Description</h3>
              <p className="text-gray-300 text-sm leading-relaxed">
                {product.description}
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}