import React, { useState } from 'react';
import { 
  DeviceType, 
  LagLevel, 
  GameVersion, 
  AimMode, 
  UserData, 
  FingerSize,
  AiResponse
} from './types';
import ButtonPositionSelector from './components/ButtonPositionSelector';
import SensitivityCard from './components/SensitivityCard';
import { generateSensitivity } from './services/geminiService';
import { Smartphone, Cpu, ChevronRight, RotateCcw, Loader2, Info, Settings2, Shield, Hand, Lightbulb, Zap } from 'lucide-react';

// Initial Empty State
const initialUserData: UserData = {
  deviceType: DeviceType.PHONE,
  deviceModel: '',
  androidVersion: '',
  lagLevel: LagLevel.LOW,
  ram: '',
  fps: '',
  gameVersion: GameVersion.NORMAL,
  buttonPosition: null,
  movementStyle: '',
  aimMode: AimMode.DEFAULT,
  likesRedNumbers: true,
  knowsAimLift: true,
  hasScreenProtector: false,
  usesFingerSleeves: false,
  fingerSize: FingerSize.MEDIUM
};

const App: React.FC = () => {
  const [step, setStep] = useState<number>(1);
  const [userData, setUserData] = useState<UserData>(initialUserData);
  const [loading, setLoading] = useState<boolean>(false);
  const [result, setResult] = useState<AiResponse | null>(null);

  const handleNext = () => {
    if (step === 1) {
      if (!userData.deviceModel || !userData.androidVersion || !userData.ram || !userData.fps) {
        alert("Por favor completa todos los campos técnicos, incluyendo la marca y modelo.");
        return;
      }
    }
    if (step === 2 && !userData.buttonPosition) {
      alert("Por favor marca la posición del botón.");
      return;
    }
    if (step === 3) {
        if (!userData.movementStyle) {
            alert("Por favor indica tu estilo de movimiento.");
            return;
        }
      generateResults();
      return;
    }
    setStep(prev => prev + 1);
  };

  const generateResults = async () => {
    setLoading(true);
    const data = await generateSensitivity(userData);
    setResult(data);
    setLoading(false);
    setStep(4);
  };

  const resetApp = () => {
    setStep(1);
    setUserData(initialUserData);
    setResult(null);
  };

  const renderStep1 = () => (
    <div className="space-y-5 animate-in fade-in slide-in-from-right duration-500">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {/* Device Type */}
        <div>
          <label className="block text-xs uppercase tracking-wider text-red-500 mb-2 font-bold">Tipo de Dispositivo</label>
          <select 
            className="w-full bg-gray-900 border border-gray-800 rounded-lg p-3 focus:border-red-500 focus:outline-none transition-colors text-white"
            value={userData.deviceType}
            onChange={(e) => setUserData({...userData, deviceType: e.target.value as DeviceType})}
          >
            {Object.values(DeviceType).map(t => <option key={t} value={t}>{t}</option>)}
          </select>
        </div>

        {/* Device Model - NEW FIELD */}
        <div>
          <label className="block text-xs uppercase tracking-wider text-red-500 mb-2 font-bold">Marca y Modelo</label>
          <input 
            type="text" 
            placeholder="Ej. Samsung A50, iPhone 13, Xiaomi Note 10"
            className="w-full bg-gray-900 border border-gray-800 rounded-lg p-3 focus:border-red-500 focus:outline-none text-white"
            value={userData.deviceModel}
            onChange={(e) => setUserData({...userData, deviceModel: e.target.value})}
          />
        </div>

        {/* Android Version */}
        <div>
          <label className="block text-xs uppercase tracking-wider text-red-500 mb-2 font-bold">Versión Android/OS</label>
          <input 
            type="text" 
            placeholder="Ej. 13, 14, iOS 17"
            className="w-full bg-gray-900 border border-gray-800 rounded-lg p-3 focus:border-red-500 focus:outline-none text-white"
            value={userData.androidVersion}
            onChange={(e) => setUserData({...userData, androidVersion: e.target.value})}
          />
        </div>

        {/* Lag */}
        <div>
          <label className="block text-xs uppercase tracking-wider text-red-500 mb-2 font-bold">¿Tienes Lag?</label>
          <select 
            className="w-full bg-gray-900 border border-gray-800 rounded-lg p-3 focus:border-red-500 focus:outline-none text-white"
            value={userData.lagLevel}
            onChange={(e) => setUserData({...userData, lagLevel: e.target.value as LagLevel})}
          >
            {Object.values(LagLevel).map(t => <option key={t} value={t}>{t}</option>)}
          </select>
        </div>

        {/* RAM */}
        <div>
          <label className="block text-xs uppercase tracking-wider text-red-500 mb-2 font-bold">RAM (GB)</label>
          <input 
            type="number" 
            placeholder="Ej. 4, 6, 8, 12"
            className="w-full bg-gray-900 border border-gray-800 rounded-lg p-3 focus:border-red-500 focus:outline-none text-white"
            value={userData.ram}
            onChange={(e) => setUserData({...userData, ram: e.target.value})}
          />
        </div>

         {/* FPS */}
         <div>
          <label className="block text-xs uppercase tracking-wider text-red-500 mb-2 font-bold">FPS Promedio</label>
          <input 
            type="number" 
            placeholder="Ej. 60, 90"
            className="w-full bg-gray-900 border border-gray-800 rounded-lg p-3 focus:border-red-500 focus:outline-none text-white"
            value={userData.fps}
            onChange={(e) => setUserData({...userData, fps: e.target.value})}
          />
        </div>

        {/* Game Version */}
        <div>
          <label className="block text-xs uppercase tracking-wider text-red-500 mb-2 font-bold">Versión del Juego</label>
          <select 
            className="w-full bg-gray-900 border border-gray-800 rounded-lg p-3 focus:border-red-500 focus:outline-none text-white"
            value={userData.gameVersion}
            onChange={(e) => setUserData({...userData, gameVersion: e.target.value as GameVersion})}
          >
            {Object.values(GameVersion).map(t => <option key={t} value={t}>{t}</option>)}
          </select>
        </div>

        {/* Screen Protector Question - Helps with touch sensitivity */}
        <div className="md:col-span-2 bg-gray-900/50 p-3 rounded-lg border border-gray-800 hover:border-gray-700 transition-colors">
            <div className="flex items-center justify-between cursor-pointer" onClick={() => setUserData({...userData, hasScreenProtector: !userData.hasScreenProtector})}>
                <div className="flex items-center gap-3">
                    <Shield className={`w-5 h-5 ${userData.hasScreenProtector ? 'text-blue-500' : 'text-gray-500'}`} />
                    <span className="text-sm font-bold text-gray-300">¿Usas Protector de Pantalla? (Vidrio/Cerámica)</span>
                </div>
                <div className={`w-12 h-6 rounded-full p-1 flex items-center transition-colors duration-300 ${userData.hasScreenProtector ? 'bg-blue-600 justify-end' : 'bg-gray-700 justify-start'}`}>
                    <div className="w-4 h-4 bg-white rounded-full shadow-md"></div>
                </div>
            </div>
        </div>
      </div>
    </div>
  );

  const renderStep2 = () => (
    <div className="animate-in fade-in slide-in-from-right duration-500 flex flex-col items-center">
      <ButtonPositionSelector 
        currentPosition={userData.buttonPosition}
        onSelect={(pos) => setUserData({...userData, buttonPosition: pos})} 
      />
      
      <div className="mt-8 text-center max-w-xs">
        <div className="bg-red-900/20 border border-red-900/50 p-3 rounded-lg">
            <Info className="inline-block w-4 h-4 text-red-400 mr-2"/>
            <span className="text-xs text-red-200">La IA usará la posición exacta para calcular el arrastre del dedo necesario para el Headshot.</span>
        </div>
      </div>
    </div>
  );

  const renderStep3 = () => (
    <div className="space-y-6 animate-in fade-in slide-in-from-right duration-500">
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
             <div>
                <label className="block text-xs uppercase tracking-wider text-red-500 mb-2 font-bold">Estilo de Movimiento</label>
                <input 
                    type="text" 
                    placeholder="Ej. Insano, Táctico, Rápido"
                    className="w-full bg-gray-900 border border-gray-800 rounded-lg p-3 focus:border-red-500 focus:outline-none text-white"
                    value={userData.movementStyle}
                    onChange={(e) => setUserData({...userData, movementStyle: e.target.value})}
                />
            </div>

            {/* Finger Size Question - Helps with button size */}
            <div>
                <label className="block text-xs uppercase tracking-wider text-red-500 mb-2 font-bold flex items-center gap-2">
                    <Hand size={14}/> Tamaño de Dedos
                </label>
                <select 
                    className="w-full bg-gray-900 border border-gray-800 rounded-lg p-3 focus:border-red-500 focus:outline-none text-white"
                    value={userData.fingerSize}
                    onChange={(e) => setUserData({...userData, fingerSize: e.target.value as FingerSize})}
                >
                    {Object.values(FingerSize).map(t => <option key={t} value={t}>{t}</option>)}
                </select>
            </div>
        </div>

        <div>
          <label className="block text-xs uppercase tracking-wider text-red-500 mb-2 font-bold">Modo de Mira</label>
          <select 
            className="w-full bg-gray-900 border border-gray-800 rounded-lg p-3 focus:border-red-500 focus:outline-none text-white"
            value={userData.aimMode}
            onChange={(e) => setUserData({...userData, aimMode: e.target.value as AimMode})}
          >
            {Object.values(AimMode).map(t => <option key={t} value={t}>{t}</option>)}
          </select>
        </div>

        {/* Dediles o Talco Toggle */}
        <div className="bg-gray-900/50 p-3 rounded-lg border border-gray-800 hover:border-gray-700 transition-colors">
            <div className="flex items-center justify-between cursor-pointer" onClick={() => setUserData({...userData, usesFingerSleeves: !userData.usesFingerSleeves})}>
                <div className="flex items-center gap-3">
                    <Zap className={`w-5 h-5 ${userData.usesFingerSleeves ? 'text-yellow-400' : 'text-gray-500'}`} />
                    <span className="text-sm font-bold text-gray-300">¿Usas Dediles o Talco? (Menos fricción)</span>
                </div>
                 <div className={`w-12 h-6 rounded-full p-1 flex items-center transition-colors duration-300 ${userData.usesFingerSleeves ? 'bg-yellow-600 justify-end' : 'bg-gray-700 justify-start'}`}>
                    <div className="w-4 h-4 bg-white rounded-full shadow-md"></div>
                </div>
            </div>
        </div>

        <div className="grid grid-cols-2 gap-4">
            <div 
                className={`p-4 rounded-lg border cursor-pointer transition-all ${userData.likesRedNumbers ? 'bg-red-900/20 border-red-500' : 'bg-gray-900 border-gray-800'}`}
                onClick={() => setUserData({...userData, likesRedNumbers: !userData.likesRedNumbers})}
            >
                <h4 className="font-bold mb-1">¿Full Rojos?</h4>
                <p className="text-xs text-gray-400">{userData.likesRedNumbers ? 'SÍ, Solo rojos' : 'Lo que caiga'}</p>
            </div>

            <div 
                className={`p-4 rounded-lg border cursor-pointer transition-all ${userData.knowsAimLift ? 'bg-red-900/20 border-red-500' : 'bg-gray-900 border-gray-800'}`}
                onClick={() => setUserData({...userData, knowsAimLift: !userData.knowsAimLift})}
            >
                <h4 className="font-bold mb-1">Levantar Mira</h4>
                <p className="text-xs text-gray-400">{userData.knowsAimLift ? 'SÍ, Domino la técnica' : 'No mucho'}</p>
            </div>
        </div>
    </div>
  );

  const renderResults = () => {
    if (!result) return null;

    return (
      <div className="animate-in zoom-in duration-500 space-y-8">
        <div className="text-center bg-gray-900/50 p-4 rounded-xl border border-gray-800">
            <h2 className="text-xl font-heading text-white mb-2">Análisis de IA</h2>
            <p className="text-gray-400 text-sm leading-relaxed">{result.analysis}</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <SensitivityCard 
                title="ALTA (RUSH)" 
                data={result.highSensitivity} 
                buttonSize={result.highButtonSize} 
                type="high" 
            />
            <SensitivityCard 
                title="BAJA (PRECISA)" 
                data={result.lowSensitivity} 
                buttonSize={result.lowButtonSize} 
                type="low" 
            />
        </div>

        {/* Tips Section */}
        <div className="bg-gray-900/80 border border-red-900/30 rounded-xl p-6 shadow-lg">
            <h3 className="text-xl font-heading text-red-500 mb-4 flex items-center gap-2">
                <Lightbulb className="w-6 h-6" /> Consejos Pro para Pegar Rojos
            </h3>
            <ul className="space-y-3">
                {result.tips.map((tip, index) => (
                    <li key={index} className="flex items-start gap-3 text-sm text-gray-300 border-b border-gray-800 pb-2 last:border-0 last:pb-0">
                        <span className="bg-red-900/40 text-red-400 font-bold rounded px-2 py-0.5 text-xs mt-0.5">#{index + 1}</span>
                        {tip}
                    </li>
                ))}
            </ul>
        </div>

        <button 
            onClick={resetApp}
            className="w-full py-4 bg-gray-800 hover:bg-gray-700 text-white font-bold rounded-xl transition-all flex items-center justify-center gap-2 uppercase tracking-widest"
        >
            <RotateCcw size={20} /> Generar Nueva Configuración
        </button>
      </div>
    );
  };

  return (
    <div className="min-h-screen cyber-grid flex flex-col items-center py-10 px-4">
      {/* Header */}
      <header className="text-center mb-10">
        <h1 className="text-4xl md:text-6xl font-heading font-black uppercase tracking-tighter text-transparent bg-clip-text bg-gradient-to-b from-white to-gray-500 mb-2">
          Sensi<span className="text-red-600">Pro</span> AI
        </h1>
        <p className="text-red-500 font-bold tracking-widest text-sm md:text-base uppercase">
          Creador de Sensibilidades 100% Rojos
        </p>
      </header>

      {/* Main Container */}
      <main className="w-full max-w-4xl bg-black/60 backdrop-blur-lg border border-gray-800 rounded-2xl shadow-2xl p-6 md:p-8 relative overflow-hidden">
        {/* Neon Border Effect */}
        <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-red-600 to-transparent opacity-50"></div>
        
        {loading ? (
            <div className="flex flex-col items-center justify-center py-20 space-y-4">
                <Loader2 className="w-16 h-16 text-red-600 animate-spin" />
                <h3 className="text-xl font-heading animate-pulse">Generando Configuración Perfecta...</h3>
                <p className="text-gray-500 text-sm">Optimizando para {userData.deviceModel || userData.deviceType}...</p>
            </div>
        ) : step < 4 ? (
            <>
                {/* Progress Bar */}
                <div className="flex justify-between mb-8 relative">
                    <div className="absolute top-1/2 left-0 w-full h-0.5 bg-gray-800 -z-10"></div>
                    {[1, 2, 3].map((i) => (
                        <div 
                            key={i}
                            className={`w-10 h-10 rounded-full flex items-center justify-center font-bold transition-all duration-300 border-4 ${step >= i ? 'bg-red-600 border-red-900 text-white' : 'bg-gray-900 border-gray-800 text-gray-500'}`}
                        >
                            {i === 1 && <Smartphone size={18} />}
                            {i === 2 && <Settings2 size={18} />}
                            {i === 3 && <Cpu size={18} />}
                        </div>
                    ))}
                </div>

                {/* Step Title */}
                <h2 className="text-2xl font-heading font-bold mb-6 flex items-center gap-3">
                    <span className="text-red-500">0{step}.</span> 
                    {step === 1 ? 'Info del Dispositivo' : step === 2 ? 'Posición de Disparo' : 'Estilo de Juego'}
                </h2>

                {/* Content */}
                <div className="mb-8">
                    {step === 1 && renderStep1()}
                    {step === 2 && renderStep2()}
                    {step === 3 && renderStep3()}
                </div>

                {/* Navigation */}
                <div className="flex justify-end">
                    <button 
                        onClick={handleNext}
                        className="group relative px-8 py-3 bg-red-600 hover:bg-red-700 text-white font-bold rounded-lg transition-all hover:shadow-[0_0_20px_rgba(220,38,38,0.5)] overflow-hidden"
                    >
                        <span className="relative z-10 flex items-center gap-2">
                           {step === 3 ? 'GENERAR SENSIBILIDAD' : 'SIGUIENTE'} <ChevronRight size={20} />
                        </span>
                    </button>
                </div>
            </>
        ) : (
            renderResults()
        )}
      </main>

      <footer className="mt-10 text-gray-600 text-sm">
        Powered by Google Gemini AI
      </footer>
    </div>
  );
};

export default App;