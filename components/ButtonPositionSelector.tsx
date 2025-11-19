import React, { useState, useRef, useEffect } from 'react';
import { Maximize2, Check } from 'lucide-react';
import { ButtonPosition } from '../types';

interface Props {
  currentPosition: ButtonPosition | null;
  onSelect: (pos: ButtonPosition) => void;
}

const ButtonPositionSelector: React.FC<Props> = ({ currentPosition, onSelect }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [tempPosition, setTempPosition] = useState<ButtonPosition | null>(currentPosition);
  const containerRef = useRef<HTMLDivElement>(null);

  // Function to toggle fullscreen
  const toggleFullScreen = async (active: boolean) => {
    try {
      if (active) {
        const elem = document.documentElement;
        if (elem.requestFullscreen) {
          await elem.requestFullscreen();
        }
      } else {
        if (document.fullscreenElement) {
          await document.exitFullscreen();
        }
      }
    } catch (err) {
      console.error("Error attempting to enable full-screen mode:", err);
    }
  };

  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
      toggleFullScreen(true);
    } else {
      document.body.style.overflow = 'auto';
      toggleFullScreen(false);
    }
    return () => {
      document.body.style.overflow = 'auto';
      // Ensure we exit fullscreen if component unmounts while open
      if (document.fullscreenElement) {
         document.exitFullscreen().catch(e => console.error(e));
      }
    };
  }, [isOpen]);

  const handleScreenClick = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!containerRef.current) return;

    const rect = containerRef.current.getBoundingClientRect();
    // Calculate percentage relative to the container
    const x = ((e.clientX - rect.left) / rect.width) * 100;
    const y = ((e.clientY - rect.top) / rect.height) * 100;

    const newPos = { x: Math.round(x), y: Math.round(y) };
    setTempPosition(newPos);
  };

  const confirmSelection = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (tempPosition) {
      onSelect(tempPosition);
      setIsOpen(false);
    }
  };

  if (!isOpen) {
    return (
      <div className="w-full max-w-md mx-auto text-center">
         <p className="text-center text-gray-400 mb-4 text-sm">
           Configura la ubicación exacta de tu botón para mayor precisión.
        </p>
        <button 
          onClick={() => setIsOpen(true)}
          className="w-full py-8 border-2 border-dashed border-red-500/50 rounded-xl bg-gray-900/50 hover:bg-gray-900 hover:border-red-500 transition-all flex flex-col items-center justify-center group"
        >
          {currentPosition ? (
            <div className="flex flex-col items-center text-red-400">
              <Check className="w-10 h-10 mb-2" />
              <span className="font-heading text-xl font-bold">Posición Guardada</span>
              <span className="text-xs mt-1 opacity-70">X: {currentPosition.x}% | Y: {currentPosition.y}%</span>
            </div>
          ) : (
            <div className="flex flex-col items-center text-gray-400 group-hover:text-white">
              <Maximize2 className="w-10 h-10 mb-2" />
              <span className="font-heading text-xl font-bold uppercase">Abrir Selector Full Screen</span>
              <span className="text-xs mt-1 opacity-70">Modo Pantalla Completa Real</span>
            </div>
          )}
        </button>
      </div>
    );
  }

  return (
    <div className="fixed inset-0 z-[9999] bg-black flex items-center justify-center">
      {/* Full Screen Touch Area */}
      <div 
        ref={containerRef}
        onClick={handleScreenClick}
        className="relative w-full h-full cursor-crosshair bg-gray-900"
      >
        {/* Background Grid */}
        <div className="absolute inset-0 opacity-20 pointer-events-none" 
             style={{ backgroundImage: 'radial-gradient(circle, #ef4444 1px, transparent 1px)', backgroundSize: '40px 40px' }}>
        </div>
        
        {/* Instruction Overlay (fades out if pos selected or just stays small) */}
        <div className="absolute top-4 left-0 right-0 text-center pointer-events-none select-none px-4 z-10">
          <div className="bg-black/70 backdrop-blur-md inline-block px-4 py-2 rounded-full border border-red-500/30 shadow-lg">
             <p className="text-white text-sm font-bold uppercase tracking-widest">
                Toca donde tienes el botón de disparo
             </p>
          </div>
        </div>

         {/* Landscape orientation hint (visible only on portrait) */}
        <div className="absolute inset-0 pointer-events-none md:hidden opacity-20 flex items-center justify-center">
            <span className="transform -rotate-90 text-6xl font-bold text-white opacity-10 tracking-widest whitespace-nowrap">
                MEJOR EN HORIZONTAL
            </span>
        </div>

        {/* The Marker */}
        {tempPosition && (
          <div 
            className="absolute w-16 h-16 border-2 border-red-500 rounded-full flex items-center justify-center transform -translate-x-1/2 -translate-y-1/2 shadow-[0_0_20px_#ef4444] bg-red-500/20 backdrop-blur-sm transition-all duration-100"
            style={{ left: `${tempPosition.x}%`, top: `${tempPosition.y}%` }}
          >
            <div className="w-1 h-1 bg-white rounded-full absolute"></div>
            <div className="w-full h-full border border-white/30 rounded-full animate-ping absolute opacity-50"></div>
            <span className="absolute -bottom-8 bg-black/80 text-red-500 text-[10px] font-bold px-2 py-1 rounded border border-red-500/30 whitespace-nowrap">
              X:{tempPosition.x} Y:{tempPosition.y}
            </span>
          </div>
        )}

        {/* Confirm Button */}
        {tempPosition && (
            <div className="absolute bottom-12 left-0 right-0 flex justify-center px-4 pointer-events-none z-20">
                <button 
                    onClick={confirmSelection}
                    className="pointer-events-auto bg-red-600 hover:bg-red-500 text-white font-bold py-4 px-12 rounded-full shadow-[0_0_30px_rgba(220,38,38,0.8)] flex items-center gap-2 text-lg animate-in slide-in-from-bottom-4 fade-in duration-300 border-2 border-red-400"
                >
                    <Check size={24} /> GUARDAR POSICIÓN
                </button>
            </div>
        )}

        {/* Cancel/Close Button */}
        <button 
          onClick={(e) => { e.stopPropagation(); setIsOpen(false); }}
          className="absolute top-4 right-4 bg-gray-800/80 text-white p-3 rounded-full hover:bg-red-600 hover:text-white pointer-events-auto z-20 transition-colors border border-gray-600"
        >
          <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="18" y1="6" x2="6" y2="18"></line><line x1="6" y1="6" x2="18" y2="18"></line></svg>
        </button>
      </div>
    </div>
  );
};

export default ButtonPositionSelector;