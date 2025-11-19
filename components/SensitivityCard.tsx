import React from 'react';
import { SensitivityConfig } from '../types';
import { Target, Zap, Eye, Crosshair, MousePointer2 } from 'lucide-react';

interface Props {
  title: string;
  data: SensitivityConfig;
  buttonSize: number;
  type: 'high' | 'low';
}

const SensitivityCard: React.FC<Props> = ({ title, data, buttonSize, type }) => {
  const isHigh = type === 'high';
  
  const items = [
    { label: 'General', value: data.general, icon: Zap },
    { label: 'Mira Punto Rojo', value: data.redDot, icon: Target },
    { label: 'Mira 2x', value: data.scope2x, icon: Crosshair },
    { label: 'Mira 4x', value: data.scope4x, icon: Crosshair },
    { label: 'Francotirador', value: data.sniper, icon: Crosshair },
    { label: 'Cámara Libre', value: data.freeLook, icon: Eye },
  ];

  return (
    <div className={`relative overflow-hidden rounded-xl p-1 ${isHigh ? 'bg-gradient-to-br from-red-600 to-orange-600' : 'bg-gradient-to-br from-blue-600 to-cyan-600'}`}>
      <div className="bg-black/90 backdrop-blur-xl rounded-lg p-5 h-full flex flex-col">
        <div className="flex justify-between items-start mb-6">
          <h3 className={`text-xl md:text-2xl font-heading font-bold text-transparent bg-clip-text bg-gradient-to-r ${isHigh ? 'from-red-400 to-orange-400' : 'from-blue-400 to-cyan-400'}`}>
            {title}
          </h3>
          {/* Specific Button Size for this Sens */}
          <div className={`flex flex-col items-center p-2 rounded-lg border ${isHigh ? 'border-red-500/30 bg-red-500/10' : 'border-blue-500/30 bg-blue-500/10'}`}>
             <MousePointer2 size={16} className={isHigh ? 'text-red-400' : 'text-blue-400'} />
             <span className="text-[10px] text-gray-400 uppercase font-bold mt-1">Botón</span>
             <span className="text-xl font-heading font-bold text-white">{buttonSize}%</span>
          </div>
        </div>
        
        <div className="space-y-4 flex-grow">
          {items.map((item) => (
            <div key={item.label} className="group">
              <div className="flex justify-between text-sm text-gray-400 mb-1">
                <span className="flex items-center gap-2">
                  <item.icon size={14} />
                  {item.label}
                </span>
                <div className="flex items-center gap-1">
                    <span className="font-bold text-white">{item.value}</span>
                    <span className="text-[10px] text-gray-600">/200</span>
                </div>
              </div>
              <div className="h-2 w-full bg-gray-800 rounded-full overflow-hidden">
                <div 
                  className={`h-full rounded-full transition-all duration-1000 ease-out ${isHigh ? 'bg-red-500' : 'bg-blue-500'}`}
                  style={{ width: `${Math.min((item.value / 200) * 100, 100)}%` }}
                ></div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default SensitivityCard;