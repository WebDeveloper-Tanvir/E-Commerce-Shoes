import { useState } from "react";
import { ImageWithFallback } from "./figma/ImageWithFallback";
import { Button } from "./ui/button";
import { Badge } from "./ui/badge";
import { Palette, Sparkles, Layers, Zap } from "lucide-react";

interface ConfigOption {
  id: string;
  name: string;
  color: string;
  price: number;
  image: string;
}

interface ProductConfiguratorProps {
  baseProduct: {
    name: string;
    basePrice: number;
    baseImage: string;
  };
  onConfigurationChange?: (config: any) => void;
}

export function ProductConfigurator({ baseProduct, onConfigurationChange }: ProductConfiguratorProps) {
  const [selectedColorway, setSelectedColorway] = useState("cyber-blue");
  const [selectedMaterial, setSelectedMaterial] = useState("premium-mesh");
  const [selectedSole, setSelectedSole] = useState("boost-tech");

  const colorways: ConfigOption[] = [
    { id: "cyber-blue", name: "Cyber Blue", color: "#00F5FF", price: 0, image: baseProduct.baseImage },
    { id: "neon-purple", name: "Neon Purple", color: "#8A2BE2", price: 25, image: baseProduct.baseImage },
    { id: "electric-green", name: "Electric Green", color: "#39FF14", price: 25, image: baseProduct.baseImage },
    { id: "plasma-pink", name: "Plasma Pink", color: "#FF1493", price: 50, image: baseProduct.baseImage },
    { id: "hologram", name: "Hologram", color: "linear-gradient(45deg, #00F5FF, #8A2BE2, #FF1493)", price: 100, image: baseProduct.baseImage }
  ];

  const materials: ConfigOption[] = [
    { id: "premium-mesh", name: "Premium Mesh", color: "#666", price: 0, image: baseProduct.baseImage },
    { id: "carbon-fiber", name: "Carbon Fiber", color: "#1a1a1a", price: 75, image: baseProduct.baseImage },
    { id: "liquid-metal", name: "Liquid Metal", color: "#C0C0C0", price: 150, image: baseProduct.baseImage },
    { id: "bio-leather", name: "Bio Leather", color: "#8B4513", price: 100, image: baseProduct.baseImage }
  ];

  const soles: ConfigOption[] = [
    { id: "boost-tech", name: "Boost Tech", color: "#FFFFFF", price: 0, image: baseProduct.baseImage },
    { id: "air-max", name: "Air Max", color: "#FF4500", price: 50, image: baseProduct.baseImage },
    { id: "react-foam", name: "React Foam", color: "#32CD32", price: 75, image: baseProduct.baseImage },
    { id: "quantum-gel", name: "Quantum Gel", color: "#9400D3", price: 125, image: baseProduct.baseImage }
  ];

  const getCurrentConfig = () => {
    const selectedColorwayOption = colorways.find(c => c.id === selectedColorway);
    const selectedMaterialOption = materials.find(m => m.id === selectedMaterial);
    const selectedSoleOption = soles.find(s => s.id === selectedSole);
    
    return {
      colorway: selectedColorwayOption,
      material: selectedMaterialOption,
      sole: selectedSoleOption,
      totalPrice: baseProduct.basePrice + 
        (selectedColorwayOption?.price || 0) + 
        (selectedMaterialOption?.price || 0) + 
        (selectedSoleOption?.price || 0)
    };
  };

  const config = getCurrentConfig();

  const handleConfigChange = (type: string, value: string) => {
    if (type === "colorway") setSelectedColorway(value);
    if (type === "material") setSelectedMaterial(value);
    if (type === "sole") setSelectedSole(value);
    
    setTimeout(() => {
      onConfigurationChange?.(getCurrentConfig());
    }, 0);
  };

  return (
    <div className="w-full h-full bg-gradient-to-br from-gray-900/50 to-black/50 rounded-2xl backdrop-blur-sm border border-cyan-400/20 overflow-hidden">
      {/* Header */}
      <div className="p-6 border-b border-gray-700/50">
        <div className="flex items-center gap-3 mb-2">
          <div className="w-8 h-8 bg-gradient-to-r from-cyan-400 to-purple-500 rounded-lg flex items-center justify-center">
            <Sparkles className="w-4 h-4 text-black" />
          </div>
          <h3 className="text-xl font-bold text-white">3D Configurator</h3>
        </div>
        <p className="text-gray-400">Customize your dream shoe with real-time 3D preview</p>
      </div>

      <div className="flex h-[calc(100%-120px)]">
        {/* 3D Preview */}
        <div className="flex-1 p-6">
          <div className="relative w-full h-full bg-gradient-to-br from-gray-800/30 to-gray-900/30 rounded-xl overflow-hidden" style={{ perspective: "800px" }}>
            {/* 3D Product Display */}
            <div className="absolute inset-0 flex items-center justify-center">
              <div 
                className="transform-gpu transition-all duration-700 hover:rotateY-12 hover:rotateX-6 hover:scale-110"
                style={{ transformStyle: "preserve-3d" }}
              >
                <ImageWithFallback
                  src={config.colorway?.image || baseProduct.baseImage}
                  alt={`${baseProduct.name} - Custom Configuration`}
                  className="max-w-full max-h-full object-contain drop-shadow-2xl"
                  style={{
                    filter: selectedColorway === "hologram" 
                      ? "hue-rotate(180deg) saturate(2) brightness(1.2)" 
                      : `hue-rotate(${colorways.findIndex(c => c.id === selectedColorway) * 60}deg)`
                  }}
                />
                
                {/* Material Overlay Effect */}
                <div 
                  className="absolute inset-0 rounded-lg opacity-20 pointer-events-none"
                  style={{
                    background: selectedMaterial === "carbon-fiber" ? 
                      "repeating-linear-gradient(45deg, transparent, transparent 2px, rgba(255,255,255,0.1) 2px, rgba(255,255,255,0.1) 4px)" :
                      selectedMaterial === "liquid-metal" ?
                      "linear-gradient(135deg, rgba(192,192,192,0.3), rgba(255,255,255,0.1))" :
                      "transparent"
                  }}
                />
                
                {/* Energy Effects */}
                {selectedColorway === "hologram" && (
                  <div className="absolute inset-0 animate-pulse">
                    <div className="absolute top-1/4 left-1/4 w-4 h-4 bg-cyan-400 rounded-full animate-bounce opacity-60" />
                    <div className="absolute bottom-1/4 right-1/4 w-3 h-3 bg-purple-500 rounded-full animate-ping opacity-70" />
                    <div className="absolute top-3/4 left-3/4 w-2 h-2 bg-pink-400 rounded-full animate-pulse opacity-80" />
                  </div>
                )}
              </div>
            </div>

            {/* Configuration Badge */}
            <div className="absolute top-4 left-4">
              <Badge variant="outline" className="bg-black/60 backdrop-blur-sm border-cyan-400/30 text-cyan-400">
                <Zap className="w-3 h-3 mr-1" />
                Live Preview
              </Badge>
            </div>

            {/* Price Display */}
            <div className="absolute top-4 right-4">
              <div className="px-4 py-2 bg-gradient-to-r from-cyan-400/20 to-purple-500/20 backdrop-blur-sm rounded-full border border-cyan-400/30">
                <span className="text-white font-bold">${config.totalPrice}</span>
              </div>
            </div>
          </div>
        </div>

        {/* Configuration Panel */}
        <div className="w-80 bg-black/30 backdrop-blur-sm border-l border-gray-700/50 overflow-y-auto">
          <div className="p-6 space-y-6">
            
            {/* Colorway Selection */}
            <div>
              <div className="flex items-center gap-2 mb-4">
                <Palette className="w-4 h-4 text-cyan-400" />
                <h4 className="text-white font-semibold">Colorway</h4>
              </div>
              <div className="grid grid-cols-2 gap-3">
                {colorways.map((colorway) => (
                  <button
                    key={colorway.id}
                    onClick={() => handleConfigChange("colorway", colorway.id)}
                    className={`p-3 rounded-lg border-2 transition-all duration-300 ${
                      selectedColorway === colorway.id
                        ? "border-cyan-400 bg-cyan-400/10"
                        : "border-gray-600 hover:border-gray-500 bg-gray-800/30"
                    }`}
                  >
                    <div 
                      className="w-full h-8 rounded mb-2"
                      style={{ 
                        background: colorway.color.includes("gradient") ? colorway.color : colorway.color 
                      }}
                    />
                    <div className="text-xs text-white">{colorway.name}</div>
                    {colorway.price > 0 && (
                      <div className="text-xs text-cyan-400">+${colorway.price}</div>
                    )}
                  </button>
                ))}
              </div>
            </div>

            {/* Material Selection */}
            <div>
              <div className="flex items-center gap-2 mb-4">
                <Layers className="w-4 h-4 text-purple-400" />
                <h4 className="text-white font-semibold">Material</h4>
              </div>
              <div className="space-y-2">
                {materials.map((material) => (
                  <button
                    key={material.id}
                    onClick={() => handleConfigChange("material", material.id)}
                    className={`w-full p-3 rounded-lg border transition-all duration-300 flex items-center justify-between ${
                      selectedMaterial === material.id
                        ? "border-purple-400 bg-purple-400/10"
                        : "border-gray-600 hover:border-gray-500 bg-gray-800/30"
                    }`}
                  >
                    <div className="flex items-center gap-3">
                      <div 
                        className="w-6 h-6 rounded"
                        style={{ backgroundColor: material.color }}
                      />
                      <span className="text-white text-sm">{material.name}</span>
                    </div>
                    {material.price > 0 && (
                      <span className="text-purple-400 text-sm">+${material.price}</span>
                    )}
                  </button>
                ))}
              </div>
            </div>

            {/* Sole Technology */}
            <div>
              <div className="flex items-center gap-2 mb-4">
                <Zap className="w-4 h-4 text-pink-400" />
                <h4 className="text-white font-semibold">Sole Tech</h4>
              </div>
              <div className="space-y-2">
                {soles.map((sole) => (
                  <button
                    key={sole.id}
                    onClick={() => handleConfigChange("sole", sole.id)}
                    className={`w-full p-3 rounded-lg border transition-all duration-300 flex items-center justify-between ${
                      selectedSole === sole.id
                        ? "border-pink-400 bg-pink-400/10"
                        : "border-gray-600 hover:border-gray-500 bg-gray-800/30"
                    }`}
                  >
                    <div className="flex items-center gap-3">
                      <div 
                        className="w-6 h-6 rounded-full"
                        style={{ backgroundColor: sole.color }}
                      />
                      <span className="text-white text-sm">{sole.name}</span>
                    </div>
                    {sole.price > 0 && (
                      <span className="text-pink-400 text-sm">+${sole.price}</span>
                    )}
                  </button>
                ))}
              </div>
            </div>

            {/* Apply Configuration */}
            <Button className="w-full bg-gradient-to-r from-cyan-400 to-purple-500 hover:from-cyan-500 hover:to-purple-600 text-black font-bold py-3">
              Apply Configuration • ${config.totalPrice}
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}