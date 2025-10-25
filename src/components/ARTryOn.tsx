import { useState, useRef, useEffect } from "react";
import { ImageWithFallback } from "./figma/ImageWithFallback";
import { Button } from "./ui/button";
import { Badge } from "./ui/badge";
import { Camera, Scan, RotateCcw, Zap, Target, Sparkles } from "lucide-react";

interface ARTryOnProps {
  productImage: string;
  productName: string;
  onARSession?: (active: boolean) => void;
}

export function ARTryOn({ productImage, productName, onARSession }: ARTryOnProps) {
  const [isARActive, setIsARActive] = useState(false);
  const [isScanning, setIsScanning] = useState(false);
  const [scanProgress, setScanProgress] = useState(0);
  const [arPlaced, setArPlaced] = useState(false);
  const [footPosition, setFootPosition] = useState({ x: 50, y: 70 });
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);

  const startARSession = async () => {
    setIsARActive(true);
    setIsScanning(true);
    setScanProgress(0);
    onARSession?.(true);

    // Simulate camera access and scanning
    try {
      if (navigator.mediaDevices && navigator.mediaDevices.getUserMedia) {
        const stream = await navigator.mediaDevices.getUserMedia({ 
          video: { facingMode: "environment" } 
        });
        if (videoRef.current) {
          videoRef.current.srcObject = stream;
        }
      }
    } catch (error) {
      console.log("Camera access not available, using simulation mode");
    }

    // Simulate scanning progress
    const interval = setInterval(() => {
      setScanProgress(prev => {
        if (prev >= 100) {
          clearInterval(interval);
          setIsScanning(false);
          setArPlaced(true);
          return 100;
        }
        return prev + 2;
      });
    }, 50);
  };

  const stopARSession = () => {
    setIsARActive(false);
    setIsScanning(false);
    setArPlaced(false);
    setScanProgress(0);
    onARSession?.(false);
    
    // Stop camera stream
    if (videoRef.current && videoRef.current.srcObject) {
      const stream = videoRef.current.srcObject as MediaStream;
      stream.getTracks().forEach(track => track.stop());
    }
  };

  const handleCanvasClick = (e: React.MouseEvent<HTMLCanvasElement>) => {
    if (!isARActive || isScanning) return;
    
    const canvas = canvasRef.current;
    if (!canvas) return;
    
    const rect = canvas.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width) * 100;
    const y = ((e.clientY - rect.top) / rect.height) * 100;
    
    setFootPosition({ x, y });
  };

  return (
    <div className="w-full h-full bg-gradient-to-br from-gray-900/50 to-black/50 rounded-2xl backdrop-blur-sm border border-cyan-400/20 overflow-hidden relative">
      {/* Header */}
      <div className="absolute top-0 left-0 right-0 z-20 p-6 bg-gradient-to-b from-black/80 to-transparent">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 bg-gradient-to-r from-pink-400 to-cyan-400 rounded-lg flex items-center justify-center">
              <Camera className="w-4 h-4 text-black" />
            </div>
            <div>
              <h3 className="text-xl font-bold text-white">AR Try-On</h3>
              <p className="text-sm text-gray-400">Experience in augmented reality</p>
            </div>
          </div>
          
          {isARActive && (
            <Button
              onClick={stopARSession}
              size="sm"
              variant="outline"
              className="bg-red-500/20 border-red-400/30 text-red-400 hover:bg-red-500/30"
            >
              Stop AR
            </Button>
          )}
        </div>
      </div>

      {!isARActive ? (
        /* AR Launch Screen */
        <div className="flex items-center justify-center h-full p-8">
          <div className="text-center max-w-md">
            {/* 3D Product Preview */}
            <div className="relative mb-8" style={{ perspective: "600px" }}>
              <div className="transform-gpu animate-float3d" style={{ transformStyle: "preserve-3d" }}>
                <ImageWithFallback
                  src={productImage}
                  alt={productName}
                  className="w-48 h-48 object-contain mx-auto drop-shadow-2xl"
                />
                
                {/* Holographic Ring */}
                <div className="absolute inset-0 border-2 border-cyan-400/30 rounded-full animate-spin" style={{animationDuration: "10s"}} />
                <div className="absolute inset-4 border border-purple-500/30 rounded-full animate-spin" style={{animationDuration: "8s", animationDirection: "reverse"}} />
                
                {/* Floating Particles */}
                <div className="absolute -top-2 -right-2 w-3 h-3 bg-cyan-400 rounded-full animate-bounce" />
                <div className="absolute -bottom-2 -left-2 w-2 h-2 bg-purple-500 rounded-full animate-ping" />
                <div className="absolute top-1/4 -left-4 w-1.5 h-1.5 bg-pink-400 rounded-full animate-pulse" />
              </div>
            </div>

            <h4 className="text-2xl font-bold text-white mb-4">
              Try On {productName}
            </h4>
            <p className="text-gray-400 mb-8">
              Use advanced AR technology to see how these shoes look on your feet in real-time
            </p>

            <div className="space-y-4 mb-8">
              <div className="flex items-center gap-3 text-sm text-gray-300">
                <Scan className="w-4 h-4 text-cyan-400" />
                <span>3D foot scanning technology</span>
              </div>
              <div className="flex items-center gap-3 text-sm text-gray-300">
                <Target className="w-4 h-4 text-purple-400" />
                <span>Real-time placement tracking</span>
              </div>
              <div className="flex items-center gap-3 text-sm text-gray-300">
                <Sparkles className="w-4 h-4 text-pink-400" />
                <span>Photorealistic rendering</span>
              </div>
            </div>

            <Button
              onClick={startARSession}
              className="w-full bg-gradient-to-r from-pink-400 to-cyan-400 hover:from-pink-500 hover:to-cyan-500 text-black font-bold py-4 text-lg"
            >
              <Camera className="w-5 h-5 mr-2" />
              Start AR Experience
            </Button>
          </div>
        </div>
      ) : (
        /* AR Camera View */
        <div className="relative w-full h-full">
          {/* Camera Feed / Simulation */}
          <div className="absolute inset-0 bg-gradient-to-br from-gray-800 to-gray-900">
            <video 
              ref={videoRef}
              className="w-full h-full object-cover"
              autoPlay
              playsInline
              muted
            />
            
            {/* Fallback gradient for simulation */}
            <div className="absolute inset-0 bg-gradient-to-br from-gray-700/50 via-gray-800/50 to-gray-900/50" />
            
            {/* Floor Grid Simulation */}
            <div className="absolute bottom-0 left-0 right-0 h-1/2 opacity-30">
              <div 
                className="w-full h-full"
                style={{
                  backgroundImage: `
                    linear-gradient(rgba(0, 245, 255, 0.2) 1px, transparent 1px),
                    linear-gradient(90deg, rgba(0, 245, 255, 0.2) 1px, transparent 1px)
                  `,
                  backgroundSize: '40px 40px',
                  transform: 'perspective(500px) rotateX(75deg) translateY(50%)'
                }}
              />
            </div>
          </div>

          {/* AR Canvas for Product Placement */}
          <canvas
            ref={canvasRef}
            className="absolute inset-0 w-full h-full cursor-crosshair"
            onClick={handleCanvasClick}
          />

          {/* Scanning Overlay */}
          {isScanning && (
            <div className="absolute inset-0 flex items-center justify-center bg-black/50">
              <div className="text-center">
                <div className="relative w-32 h-32 mx-auto mb-6">
                  <div className="absolute inset-0 border-4 border-cyan-400/30 rounded-full" />
                  <div 
                    className="absolute inset-0 border-4 border-cyan-400 rounded-full"
                    style={{
                      clipPath: `conic-gradient(from 0deg, transparent ${scanProgress * 3.6}deg, transparent 0deg)`,
                      borderColor: "transparent transparent transparent #00F5FF"
                    }}
                  />
                  <div className="absolute inset-4 flex items-center justify-center">
                    <Scan className="w-8 h-8 text-cyan-400 animate-pulse" />
                  </div>
                </div>
                
                <h4 className="text-white font-bold mb-2">Scanning Environment</h4>
                <p className="text-gray-400 mb-4">Finding optimal placement for your shoes...</p>
                <div className="w-64 h-2 bg-gray-700 rounded-full overflow-hidden">
                  <div 
                    className="h-full bg-gradient-to-r from-cyan-400 to-purple-500 transition-all duration-100"
                    style={{ width: `${scanProgress}%` }}
                  />
                </div>
                <p className="text-cyan-400 text-sm mt-2">{Math.round(scanProgress)}%</p>
              </div>
            </div>
          )}

          {/* AR Product Placement */}
          {arPlaced && (
            <div 
              className="absolute transform -translate-x-1/2 -translate-y-1/2 pointer-events-none"
              style={{ 
                left: `${footPosition.x}%`, 
                top: `${footPosition.y}%`,
                perspective: "400px"
              }}
            >
              <div 
                className="transform-gpu animate-float3d"
                style={{ 
                  transformStyle: "preserve-3d",
                  transform: "rotateX(-10deg) rotateY(15deg) scale(0.8)"
                }}
              >
                <ImageWithFallback
                  src={productImage}
                  alt={`AR ${productName}`}
                  className="w-32 h-32 object-contain drop-shadow-2xl"
                />
                
                {/* AR Anchor Point */}
                <div className="absolute bottom-0 left-1/2 transform -translate-x-1/2 translate-y-2">
                  <div className="w-8 h-8 border-2 border-cyan-400 rounded-full bg-cyan-400/30 animate-pulse" />
                  <div className="absolute inset-2 bg-cyan-400 rounded-full" />
                </div>
                
                {/* Size Information */}
                <div className="absolute -top-8 left-1/2 transform -translate-x-1/2">
                  <Badge className="bg-black/80 text-cyan-400 border-cyan-400/30">
                    Size 9 • Perfect Fit
                  </Badge>
                </div>
              </div>
            </div>
          )}

          {/* AR Controls */}
          {arPlaced && (
            <div className="absolute bottom-6 left-1/2 transform -translate-x-1/2">
              <div className="flex items-center gap-4 px-6 py-3 bg-black/80 backdrop-blur-sm rounded-full border border-cyan-400/30">
                <Button
                  size="sm"
                  variant="ghost"
                  className="text-cyan-400 hover:bg-cyan-400/20"
                  onClick={() => setFootPosition({ x: 50, y: 70 })}
                >
                  <RotateCcw className="w-4 h-4" />
                </Button>
                
                <div className="text-white text-sm">
                  Tap to reposition
                </div>
                
                <Button
                  size="sm"
                  className="bg-gradient-to-r from-cyan-400 to-purple-500 text-black font-bold"
                >
                  <Zap className="w-4 h-4 mr-1" />
                  Add to Cart
                </Button>
              </div>
            </div>
          )}

          {/* AR Status Indicators */}
          <div className="absolute top-20 left-6 space-y-2">
            <Badge variant="outline" className="bg-black/60 border-green-400/30 text-green-400">
              <div className="w-2 h-2 bg-green-400 rounded-full mr-2 animate-pulse" />
              AR Active
            </Badge>
            {arPlaced && (
              <Badge variant="outline" className="bg-black/60 border-cyan-400/30 text-cyan-400">
                <Target className="w-3 h-3 mr-1" />
                Tracking Active
              </Badge>
            )}
          </div>
        </div>
      )}
    </div>
  );
}