import { useState } from "react";
import { Header } from "./components/Header";
import { HeroSection } from "./components/HeroSection";
import { CategoryShowcase } from "./components/CategoryShowcase";
import { FeaturedProducts } from "./components/FeaturedProducts";
import { CartSheet } from "./components/CartSheet";
import { Footer } from "./components/Footer";
import { ProductPage } from "./components/ProductPage";

interface CartItem {
  id: number;
  name: string;
  price: number;
  image: string;
  quantity: number;
  size?: string;
}

export default function App() {
  const [cartItems, setCartItems] = useState<CartItem[]>([]);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [selectedProduct, setSelectedProduct] = useState<any>(null);
  const [currentView, setCurrentView] = useState<"home" | "product">("home");

  const handleAddToCart = (product: any) => {
    setCartItems(prevItems => {
      const existingItem = prevItems.find(item => item.id === product.id);
      if (existingItem) {
        return prevItems.map(item =>
          item.id === product.id
            ? { ...item, quantity: item.quantity + 1 }
            : item
        );
      }
      return [...prevItems, { ...product, quantity: 1, size: "US 9" }];
    });
    setIsCartOpen(true);
  };

  const handleUpdateQuantity = (id: number, quantity: number) => {
    setCartItems(prevItems =>
      prevItems.map(item =>
        item.id === id ? { ...item, quantity } : item
      )
    );
  };

  const handleRemoveItem = (id: number) => {
    setCartItems(prevItems => prevItems.filter(item => item.id !== id));
  };

  const handleViewDetails = (product: any) => {
    // Enhanced product data for detailed view
    const enhancedProduct = {
      ...product,
      rating: 4.8,
      reviews: 247,
      description: "Experience the future of footwear with our premium cyberpunk-inspired sneakers. Featuring advanced materials, cutting-edge design, and unparalleled comfort technology. Perfect for the modern urban explorer who demands both style and performance.",
      features: [
        "Advanced cushioning system with energy return technology",
        "Breathable premium mesh upper with reinforced support zones", 
        "Durable rubber outsole with enhanced grip pattern",
        "Lightweight construction for all-day comfort",
        "Reflective accents for enhanced visibility",
        "Water-resistant treatment for weather protection"
      ],
      images: [
        product.image,
        "https://images.unsplash.com/photo-1623961750651-da5deaa8a49e?w=800",
        "https://images.unsplash.com/photo-1657273403575-c4b9c9a102b7?w=800",
        "https://images.unsplash.com/photo-1651358908517-dfdf6a1d0cc2?w=800"
      ]
    };
    
    setSelectedProduct(enhancedProduct);
    setCurrentView("product");
  };

  const handleBackToHome = () => {
    setSelectedProduct(null);
    setCurrentView("home");
  };

  const cartItemCount = cartItems.reduce((total, item) => total + item.quantity, 0);

  if (currentView === "product" && selectedProduct) {
    return (
      <>
        <ProductPage
          product={selectedProduct}
          onBack={handleBackToHome}
          onAddToCart={handleAddToCart}
        />
        
        <CartSheet
          isOpen={isCartOpen}
          onClose={() => setIsCartOpen(false)}
          items={cartItems}
          onUpdateQuantity={handleUpdateQuantity}
          onRemoveItem={handleRemoveItem}
        />
      </>
    );
  }

  return (
    <div className="min-h-screen bg-black text-white">
      <Header 
        cartItemCount={cartItemCount} 
        onCartClick={() => setIsCartOpen(true)} 
      />
      
      <main>
        <HeroSection />
        <CategoryShowcase />
        <FeaturedProducts 
          onAddToCart={handleAddToCart}
          onViewDetails={handleViewDetails}
        />
      </main>

      <Footer />

      <CartSheet
        isOpen={isCartOpen}
        onClose={() => setIsCartOpen(false)}
        items={cartItems}
        onUpdateQuantity={handleUpdateQuantity}
        onRemoveItem={handleRemoveItem}
      />
    </div>
  );
}