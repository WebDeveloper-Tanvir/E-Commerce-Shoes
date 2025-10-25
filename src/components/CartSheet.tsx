import { X, Plus, Minus, ShoppingBag, CreditCard } from "lucide-react";
import { Button } from "./ui/button";
import { ImageWithFallback } from "./figma/ImageWithFallback";

interface CartItem {
  id: number;
  name: string;
  price: number;
  image: string;
  quantity: number;
  size?: string;
}

interface CartSheetProps {
  isOpen: boolean;
  onClose: () => void;
  items: CartItem[];
  onUpdateQuantity: (id: number, quantity: number) => void;
  onRemoveItem: (id: number) => void;
}

export function CartSheet({ isOpen, onClose, items, onUpdateQuantity, onRemoveItem }: CartSheetProps) {
  const total = items.reduce((sum, item) => sum + (item.price * item.quantity), 0);

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex">
      {/* Backdrop */}
      <div 
        className="absolute inset-0 bg-black/60 backdrop-blur-sm"
        onClick={onClose}
      ></div>

      {/* Cart Panel */}
      <div className="relative ml-auto w-full max-w-md h-full bg-gray-900/95 backdrop-blur-xl border-l border-cyan-400/20 overflow-hidden">
        {/* Header */}
        <div className="p-6 border-b border-gray-800">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-gradient-to-r from-cyan-400 to-purple-500 rounded-lg flex items-center justify-center">
                <ShoppingBag className="w-5 h-5 text-black" />
              </div>
              <div>
                <h2 className="text-xl font-bold text-white">Shopping Cart</h2>
                <p className="text-gray-400 text-sm">{items.length} items</p>
              </div>
            </div>
            <Button 
              variant="ghost" 
              size="icon"
              onClick={onClose}
              className="text-gray-400 hover:text-white hover:bg-gray-800"
            >
              <X className="w-5 h-5" />
            </Button>
          </div>
        </div>

        {/* Cart Items */}
        <div className="flex-1 overflow-y-auto p-6 space-y-6">
          {items.length === 0 ? (
            <div className="text-center py-12">
              <div className="w-20 h-20 bg-gray-800 rounded-full flex items-center justify-center mx-auto mb-4">
                <ShoppingBag className="w-8 h-8 text-gray-600" />
              </div>
              <h3 className="text-lg font-medium text-gray-300 mb-2">Your cart is empty</h3>
              <p className="text-gray-500 text-sm">Add some futuristic footwear to get started</p>
            </div>
          ) : (
            items.map((item) => (
              <div key={item.id} className="bg-gray-800/50 rounded-xl p-4 border border-gray-700">
                <div className="flex gap-4">
                  {/* 3D Product Image */}
                  <div className="w-20 h-20 bg-gray-700 rounded-lg overflow-hidden flex-shrink-0 relative group" style={{ perspective: "200px" }}>
                    <div className="transform-gpu transition-all duration-300 group-hover:rotateY-12 group-hover:rotateX-6 group-hover:scale-105" style={{ transformStyle: "preserve-3d" }}>
                      <ImageWithFallback
                        src={item.image}
                        alt={item.name}
                        className="w-full h-full object-cover rounded-lg shadow-lg shadow-cyan-400/20"
                      />
                      {/* 3D Glow Effect */}
                      <div className="absolute inset-0 bg-gradient-to-br from-cyan-400/20 to-purple-500/20 rounded-lg opacity-0 group-hover:opacity-100 transition-opacity duration-300 transform translateZ-1"></div>
                    </div>
                    {/* Floating Indicator */}
                    <div className="absolute -top-1 -right-1 w-3 h-3 bg-gradient-to-r from-green-400 to-cyan-400 rounded-full animate-pulse opacity-80"></div>
                  </div>

                  {/* Product Details */}
                  <div className="flex-1">
                    <h3 className="font-medium text-white mb-1">{item.name}</h3>
                    {item.size && (
                      <p className="text-gray-400 text-sm mb-2">Size: {item.size}</p>
                    )}
                    <div className="flex items-center justify-between">
                      <span className="text-cyan-400 font-bold">${item.price}</span>
                      <button
                        onClick={() => onRemoveItem(item.id)}
                        className="text-gray-500 hover:text-red-400 transition-colors duration-200"
                      >
                        <X className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                </div>

                {/* Quantity Controls */}
                <div className="flex items-center justify-between mt-4">
                  <div className="flex items-center gap-3 bg-gray-700 rounded-lg p-2">
                    <Button
                      size="sm"
                      variant="ghost"
                      onClick={() => onUpdateQuantity(item.id, Math.max(1, item.quantity - 1))}
                      className="w-8 h-8 p-0 text-gray-400 hover:text-white hover:bg-gray-600"
                    >
                      <Minus className="w-4 h-4" />
                    </Button>
                    <span className="text-white font-medium w-8 text-center">{item.quantity}</span>
                    <Button
                      size="sm"
                      variant="ghost"
                      onClick={() => onUpdateQuantity(item.id, item.quantity + 1)}
                      className="w-8 h-8 p-0 text-gray-400 hover:text-white hover:bg-gray-600"
                    >
                      <Plus className="w-4 h-4" />
                    </Button>
                  </div>
                  <span className="text-white font-bold">
                    ${(item.price * item.quantity).toFixed(2)}
                  </span>
                </div>
              </div>
            ))
          )}
        </div>

        {/* Footer */}
        {items.length > 0 && (
          <div className="p-6 border-t border-gray-800 bg-gray-900/80">
            {/* Total */}
            <div className="flex items-center justify-between mb-6">
              <span className="text-lg font-medium text-gray-300">Total</span>
              <span className="text-2xl font-bold bg-gradient-to-r from-cyan-400 to-purple-500 bg-clip-text text-transparent">
                ${total.toFixed(2)}
              </span>
            </div>

            {/* Checkout Button */}
            <Button className="w-full bg-gradient-to-r from-cyan-400 to-purple-500 hover:from-cyan-300 hover:to-purple-400 text-black font-bold py-4 rounded-xl transition-all duration-300 transform hover:scale-105 shadow-lg shadow-cyan-400/25">
              <CreditCard className="w-5 h-5 mr-2" />
              Proceed to Checkout
            </Button>

            {/* Security Notice */}
            <p className="text-center text-gray-500 text-xs mt-3">
              Secure checkout powered by quantum encryption
            </p>
          </div>
        )}
      </div>
    </div>
  );
}