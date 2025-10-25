import { useState, useRef, useEffect } from "react";
import { ImageWithFallback } from "./figma/ImageWithFallback";
import { RotateCcw, Maximize2, MousePointer2 } from "lucide-react";
import { Button } from "./ui/button";

interface ProductViewer360Props {
  images: string[];
  productName: string;
  isActive?: boolean;
}

export function ProductViewer360({ images, productName, isActive = false }: ProductViewer360Props) {
  const [currentAngle, setCurrentAngle] = useState(0);
  const [isDragging, setIsDragging] = useState(false);
  const [isAutoRotating, setIsAutoRotating] = useState(false);
  const [lastX, setLastX] = useState(0);
  const containerRef = useRef<HTMLDivElement>(null);
  const autoRotateRef = useRef<NodeJS.Timeout>();

  const currentImageIndex = Math.floor((currentAngle / 360) * images.length) % images.length;

  useEffect(() => {
    if (isActive && !isDragging) {
      // Start auto-rotation when component becomes active
      const timer = setTimeout(() => {
        setIsAutoRotating(true);
      }, 1000);
      return () => clearTimeout(timer);
    }
  }, [isActive, isDragging]);

  useEffect(() => {
    if (isAutoRotating && !isDragging) {
      autoRotateRef.current = setInterval(() => {
        setCurrentAngle(prev => (prev + 1) % 360);
      }, 50);
    } else {
      if (autoRotateRef.current) {
        clearInterval(autoRotateRef.current);
      }
    }

    return () => {
      if (autoRotateRef.current) {
        clearInterval(autoRotateRef.current);
      }
    };
  }, [isAutoRotating, isDragging]);

  const handleMouseDown = (e: React.MouseEvent) => {
    setIsDragging(true);
    setIsAutoRotating(false);
    setLastX(e.clientX);
  };

  const handleMouseMove = (e: React.MouseEvent) => {
    if (!isDragging) return;
    
    const deltaX = e.clientX - lastX;
    const rotationSpeed = 2;
    setCurrentAngle(prev => (prev + deltaX * rotationSpeed + 360) % 360);
    setLastX(e.clientX);
  };

  const handleMouseUp = () => {
    setIsDragging(false);
  };

  const resetRotation = () => {
    setCurrentAngle(0);
    setIsAutoRotating(false);
  };

  const toggleAutoRotate = () => {
    setIsAutoRotating(!isAutoRotating);
  };

  return (
    <div className="relative w-full h-full">
      {/* 360° Viewer Container */}
      <div
        ref={containerRef}
        className="relative w-full h-full bg-gradient-to-br from-gray-900/50 to-black/50 rounded-2xl overflow-hidden cursor-grab active:cursor-grabbing backdrop-blur-sm border border-cyan-400/20"
        onMouseDown={handleMouseDown}
        onMouseMove={handleMouseMove}
        onMouseUp={handleMouseUp}
        onMouseLeave={handleMouseUp}
        style={{ perspective: "1000px" }}
      >
        {/* 3D Background Effect */}
        <div className="absolute inset-0 bg-gradient-to-br from-cyan-400/5 via-purple-500/5 to-pink-500/5 animate-pulse" />
        
        {/* Product Image with 3D Transform */}
        <div 
          className="w-full h-full flex items-center justify-center p-8 transform-gpu transition-all duration-100"
          style={{
            transform: `rotateY(${currentAngle * 0.5}deg) rotateX(${Math.sin(currentAngle * Math.PI / 180) * 5}deg)`,
            transformStyle: "preserve-3d"
          }}
        >
          <div className="relative max-w-full max-h-full">
            <ImageWithFallback
              src={images[currentImageIndex]}
              alt={`${productName} - 360° view ${currentImageIndex + 1}`}
              className="w-full h-full object-contain drop-shadow-2xl shadow-cyan-400/30"
            />
            
            {/* 3D Reflection */}
            <div className="absolute inset-0 bg-gradient-to-t from-white/10 via-transparent to-transparent rounded-lg pointer-events-none" />
            
            {/* Holographic Overlay */}
            <div 
              className="absolute inset-0 opacity-30 pointer-events-none"
              style={{
                background: `linear-gradient(${currentAngle}deg, transparent 30%, rgba(0, 245, 255, 0.1) 50%, transparent 70%)`
              }}
            />
          </div>
        </div>

        {/* Rotation Indicator */}
        <div className="absolute bottom-4 left-1/2 transform -translate-x-1/2">
          <div className="flex items-center gap-2 px-4 py-2 bg-black/60 backdrop-blur-sm rounded-full border border-cyan-400/30">
            <MousePointer2 className="w-4 h-4 text-cyan-400" />
            <span className="text-xs text-cyan-400">Drag to rotate • {Math.round(currentAngle)}°</span>
          </div>
        </div>

        {/* Floating Particles */}
        {isAutoRotating && (
          <div className="absolute inset-0 pointer-events-none">
            <div className="absolute top-1/4 left-1/4 w-2 h-2 bg-cyan-400 rounded-full animate-ping opacity-60" />
            <div className="absolute top-3/4 right-1/4 w-1.5 h-1.5 bg-purple-500 rounded-full animate-pulse opacity-70" />
            <div className="absolute top-1/2 right-1/3 w-1 h-1 bg-pink-400 rounded-full animate-bounce opacity-50" />
          </div>
        )}
      </div>

      {/* Control Panel */}
      <div className="absolute top-4 right-4 flex flex-col gap-2">
        <Button
          size="sm"
          variant="outline"
          onClick={resetRotation}
          className="w-10 h-10 p-0 bg-black/60 backdrop-blur-sm border-cyan-400/30 hover:bg-cyan-400/20 hover:border-cyan-400/50"
        >
          <RotateCcw className="w-4 h-4 text-cyan-400" />
        </Button>
        
        <Button
          size="sm"
          variant="outline"
          onClick={toggleAutoRotate}
          className={`w-10 h-10 p-0 backdrop-blur-sm border-cyan-400/30 hover:border-cyan-400/50 ${
            isAutoRotating 
              ? "bg-cyan-400/20 text-cyan-400" 
              : "bg-black/60 text-cyan-400 hover:bg-cyan-400/20"
          }`}
        >
          <Maximize2 className="w-4 h-4" />
        </Button>
      </div>

      {/* Angle Progress Bar */}
      <div className="absolute bottom-0 left-0 right-0 h-1 bg-gray-800/50">
        <div 
          className="h-full bg-gradient-to-r from-cyan-400 to-purple-500 transition-all duration-100"
          style={{ width: `${(currentAngle / 360) * 100}%` }}
        />
      </div>
    </div>
  );
}