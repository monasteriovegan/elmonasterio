'use client';

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FlaskConical, Sparkles, Thermometer, ShieldCheck, HeartPulse, X, Settings2, RefreshCw } from 'lucide-react';

interface BoticaCategory {
  name: string;
  desc: string;
  icon: string;
}

interface Bubble {
  id: number;
  x: number;
  size: number;
  duration: number;
  delay: number;
}

export default function BoticaVivaView() {
  const [activeCategory, setActiveCategory] = useState<string>('Plantas Medicinales');
  const [isModalOpen, setIsModalOpen] = useState<boolean>(false);
  const [extractProgress, setExtractProgress] = useState<number>(0);
  const [temperature, setTemperature] = useState<number>(37.5);
  const [purity, setPurity] = useState<number>(94.8);
  const [bubbles, setBubbles] = useState<Bubble[]>([]);

  useEffect(() => {
    // Generate bubbles for the boiling flask animation inside the laboratory modal
    setBubbles(
      Array.from({ length: 20 }).map((_, i) => ({
        id: i,
        x: Math.random() * 52 + 24, // Keep bubbles centered in flask belly
        size: Math.random() * 3.5 + 1.2,
        duration: Math.random() * 1.8 + 1.2,
        delay: Math.random() * 2.5,
      }))
    );
  }, [isModalOpen]);

  // Handle periodic value updates for molecular diagnostics
  useEffect(() => {
    if (!isModalOpen) return;
    const interval = setInterval(() => {
      setTemperature(prev => +(prev + (Math.random() * 0.8 - 0.4)).toFixed(1));
      setPurity(prev => {
        const val = +(prev + (Math.random() * 0.2 - 0.1)).toFixed(2);
        return val > 99.9 ? 99.9 : val < 90.0 ? 90.0 : val;
      });
    }, 1500);
    return () => clearInterval(interval);
  }, [isModalOpen]);

  const categories: BoticaCategory[] = [
    { name: 'Plantas Medicinales', desc: 'Hojas, raíces y flores deshidratadas de recolección silvestre y cultivo orgánico ancestral.', icon: '🌱' },
    { name: 'Extractos Naturales', desc: 'Macerados en frío y tinturas madre para asimilación celular inmediata.', icon: '🧪' },
    { name: 'Cáñamo Terapéutico', desc: 'Fitocannabinoides puros para el balance homeostático y modulación del dolor.', icon: '🌿' },
    { name: 'Fórmulas Alquímicas', desc: 'Sinergias botánicas de alta concentración diseñadas para balance sistémico.', icon: '⚗️' },
    { name: 'Tónicos y Elixires', desc: 'Hidrosoles purificados y elixires lunares destilados en alambique de cobre.', icon: '🧴' },
    { name: 'Herramientas Alquímicas', desc: 'Morteros tallados en piedra, quemadores de resinas y difusores de arcilla.', icon: '💎' },
  ];

  const handleStartExtraction = () => {
    setExtractProgress(0);
    const interval = setInterval(() => {
      setExtractProgress(prev => {
        if (prev >= 100) {
          clearInterval(interval);
          return 100;
        }
        return prev + 5;
      });
    }, 120);
  };

  const selectedCategory = categories.find(c => c.name === activeCategory) || categories[0];

  return (
    <div className="max-w-6xl mx-auto px-4 py-4 md:py-8">
      {/* Immersive cover panel matching events & rituals */}
      <div className="relative w-full min-h-[640px] rounded-3xl overflow-hidden border border-emerald-glow/20 bg-[#020704] shadow-[0_24px_60px_rgba(0,0,0,0.8)] flex flex-col justify-between p-6 md:p-8">
        
        {/* Full-bleed background of the alchemist workshop */}
        <div 
          className="absolute inset-0 bg-cover bg-center bg-no-repeat pointer-events-none select-none z-0"
          style={{ backgroundImage: "url('/botica_bg.png')" }}
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#020704]/90 via-[#020704]/40 to-transparent z-0" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#020704] via-transparent to-[#020704]/20 z-0" />

        {/* Top Header */}
        <div className="relative z-10 max-w-xl">
          <span className="text-[9px] uppercase tracking-[0.25em] font-mono text-emerald-bright font-bold flex items-center gap-1.5">
            <FlaskConical className="w-3.5 h-3.5 animate-pulse text-amber-glow" /> Laboratorio Botánico
          </span>
          <h2 className="text-xl md:text-3xl font-extrabold text-white tracking-widest uppercase font-serif mt-1">
            Botica Viva
          </h2>
          <p className="text-emerald-glow/70 text-xs mt-3 leading-relaxed font-light">
            Medicina natural y científica para tu balance biológico. Formulamos elixires y adaptógenos orgánicos de alta pureza molecular que actúan en sinergia con tu sistema inmune y nervioso.
          </p>

          {/* Active Category Description Panel */}
          <div className="mt-6 p-5 rounded-2xl bg-[#030906]/85 border border-emerald-glow/20 backdrop-blur-md">
            <span className="text-[8px] font-mono uppercase font-bold text-amber-glow tracking-widest px-2 py-0.5 rounded-full bg-amber-glow/10 border border-amber-glow/20">
              Fitoquímica Activa
            </span>
            <h3 className="text-xs font-bold text-white font-serif mt-3 flex items-center gap-2">
              <span className="text-lg">{selectedCategory.icon}</span> {selectedCategory.name}
            </h3>
            <p className="text-[10px] text-emerald-glow/70 mt-1.5 leading-relaxed font-light">
              {selectedCategory.desc}
            </p>
          </div>

          {/* Start Extraction button which triggers the interactive modal */}
          <div className="mt-6">
            <button
              onClick={() => {
                setIsModalOpen(true);
                handleStartExtraction();
              }}
              className="px-6 py-3.5 rounded-xl text-[10px] uppercase tracking-widest font-extrabold text-forest-deep bg-gradient-to-r from-emerald-glow to-emerald-bright hover:shadow-[0_0_15px_rgba(52,211,153,0.35)] transition-all cursor-pointer font-mono flex items-center gap-2"
            >
              <FlaskConical className="w-4 h-4" /> EXPLORAR BOTICA
            </button>
          </div>
        </div>

        {/* Bottom Banner Row: Horizontal Category Selector with Gold Border Aesthetics */}
        <div className="relative z-10 w-full mt-12">
          <span className="text-[8px] font-mono uppercase tracking-[0.25em] text-white/40 block mb-3 text-center md:text-left">
            Sintonías de la Botica
          </span>
          <div className="grid grid-cols-2 md:grid-cols-6 gap-3">
            {categories.map((cat) => {
              const isActive = activeCategory === cat.name;

              return (
                <button
                  key={cat.name}
                  onClick={() => setActiveCategory(cat.name)}
                  className={`p-3.5 rounded-xl border text-center flex flex-col items-center justify-center gap-2 transition-all cursor-pointer group ${
                    isActive
                      ? 'border-amber-glow bg-forest-medium/40 shadow-[0_0_12px_rgba(245,158,11,0.2)]'
                      : 'border-emerald-glow/15 bg-forest-deep/80 hover:border-emerald-glow/40 hover:bg-forest-medium/20'
                  }`}
                >
                  <span className={`text-xl p-2 rounded-lg transition-transform group-hover:scale-105 ${
                    isActive ? 'bg-amber-glow text-forest-deep' : 'bg-forest-deep text-emerald-glow/60'
                  }`}>
                    {cat.icon}
                  </span>
                  <span className={`text-[8.5px] font-bold tracking-widest uppercase transition-colors ${
                    isActive ? 'text-white' : 'text-emerald-glow/70 group-hover:text-white'
                  }`}>
                    {cat.name}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

      </div>

      {/* Laboratory Interactive Modal Overlay */}
      <AnimatePresence>
        {isModalOpen && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsModalOpen(false)}
              className="absolute inset-0 bg-[#020704]/90 backdrop-blur-md"
            />

            {/* Glassmorphic laboratory dialog */}
            <motion.div
              initial={{ opacity: 0, scale: 0.9, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 20 }}
              className="relative w-full max-w-2xl bg-[#040e09]/95 border border-emerald-glow/30 rounded-3xl overflow-hidden shadow-2xl p-6 md:p-8 flex flex-col md:flex-row gap-6 z-10"
            >
              {/* Close Button */}
              <button
                onClick={() => setIsModalOpen(false)}
                className="absolute top-4 right-4 p-2 rounded-full hover:bg-forest-medium/50 text-emerald-glow/60 hover:text-white transition-colors cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>

              {/* Left Column: Glassmorphic Boiling Flask visualizer */}
              <div className="flex-1 flex flex-col items-center justify-center border border-emerald-glow/15 bg-forest-deep/30 rounded-2xl p-6 relative">
                
                {/* Micro particle scanner grid backdrop */}
                <div className="absolute inset-0 bg-grid-pattern opacity-10 rounded-2xl" />

                <svg className="w-40 h-48 drop-shadow-[0_0_20px_rgba(52,211,153,0.45)] relative z-10" viewBox="0 0 100 120" fill="none">
                  <defs>
                    <linearGradient id="fluid-grad-modal" x1="0%" y1="0%" x2="0%" y2="100%">
                      <stop offset="0%" stopColor="#10b981" stopOpacity="0.85" />
                      <stop offset="100%" stopColor="#042f20" stopOpacity="0.95" />
                    </linearGradient>
                    <linearGradient id="fluid-grad-modal-light" x1="0%" y1="0%" x2="0%" y2="100%">
                      <stop offset="0%" stopColor="#34d399" stopOpacity="0.65" />
                      <stop offset="100%" stopColor="#10b981" stopOpacity="0.8" />
                    </linearGradient>
                    <mask id="flask-mask-modal">
                      <path d="M42 20 h16 v22 L83 95 A8 8 0 0 1 76 106 H24 A8 8 0 0 1 17 95 L42 42 Z" fill="white" />
                    </mask>
                  </defs>

                  {/* Masked Liquid */}
                  <g mask="url(#flask-mask-modal)">
                    <rect x="0" y="55" width="100" height="60" fill="url(#fluid-grad-modal)" />

                    {/* Active waves */}
                    <motion.path 
                      d="M 0 62 Q 25 58, 50 62 T 100 62 L 100 120 L 0 120 Z" 
                      fill="url(#fluid-grad-modal-light)"
                      animate={{
                        d: [
                          "M 0 62 Q 25 57, 50 62 T 100 62 L 100 120 L 0 120 Z",
                          "M 0 59 Q 25 64, 50 59 T 100 59 L 100 120 L 0 120 Z",
                          "M 0 62 Q 25 57, 50 62 T 100 62 L 100 120 L 0 120 Z"
                        ]
                      }}
                      transition={{
                        duration: 2.2,
                        repeat: Infinity,
                        ease: "easeInOut"
                      }}
                    />

                    {/* Bubbles */}
                    {bubbles.map((b) => (
                      <motion.circle
                        key={b.id}
                        cx={b.x}
                        cy={105}
                        r={b.size}
                        fill="#6ee7b7"
                        opacity="0.85"
                        animate={{
                          y: [0, -70],
                          opacity: [0, 0.95, 0.95, 0],
                          x: [0, Math.sin(b.id) * 3, 0]
                        }}
                        transition={{
                          duration: b.duration,
                          repeat: Infinity,
                          delay: b.delay,
                          ease: "easeOut"
                        }}
                      />
                    ))}
                  </g>

                  {/* Flask contour */}
                  <path 
                    d="M42 20 h16 v22 L83 95 A8 8 0 0 1 76 106 H24 A8 8 0 0 1 17 95 L42 42 Z" 
                    stroke="#10b981" 
                    strokeWidth="2.5" 
                    strokeLinecap="round" 
                    strokeLinejoin="round" 
                  />
                  <rect x="37" y="16" width="26" height="4" rx="2" fill="#10b981" />
                </svg>

                {/* Concentric glowing scan beams */}
                <div className="absolute top-[68px] left-[15%] w-[70%] h-[2px] bg-[#34d399] shadow-[0_0_12px_#34d399] animate-scanner" />

                <div className="mt-4 flex items-center gap-2">
                  <div className="w-2.5 h-2.5 rounded-full bg-emerald-bright animate-ping" />
                  <span className="text-[9px] font-mono tracking-widest text-emerald-bright font-bold uppercase">
                    Ebullición Activa • {temperature} °C
                  </span>
                </div>
              </div>

              {/* Right Column: Interactive diagnostics & progress */}
              <div className="flex-1 flex flex-col justify-between space-y-5">
                <div>
                  <span className="text-[8px] font-mono tracking-widest text-amber-glow uppercase font-bold">
                    Extracción Molecular
                  </span>
                  <h3 className="text-base font-bold text-white font-serif mt-1">
                    Sintonizador Fitoquímico
                  </h3>
                  <p className="text-[10px] text-emerald-glow/75 mt-2 leading-relaxed font-light">
                    Analizando tintura fitoquímica concentrada de <strong className="text-white">{selectedCategory.name}</strong>. Nuestro alambique molecular purifica terpenos y lípidos bioactivos a baja temperatura para preservar la integridad molecular.
                  </p>
                </div>

                {/* Diagnostics panel */}
                <div className="p-4 rounded-xl bg-forest-deep/60 border border-emerald-glow/15 space-y-2.5 font-mono text-[9px]">
                  <div className="flex justify-between items-center border-b border-emerald-glow/5 pb-1.5">
                    <span className="text-emerald-glow/60 uppercase flex items-center gap-1">
                      <Thermometer className="w-3 h-3 text-amber-glow" /> Temp. Destilación:
                    </span>
                    <span className="text-white font-bold">{temperature} °C</span>
                  </div>
                  <div className="flex justify-between items-center border-b border-emerald-glow/5 pb-1.5">
                    <span className="text-emerald-glow/60 uppercase flex items-center gap-1">
                      <ShieldCheck className="w-3 h-3 text-emerald-bright" /> Pureza Fitoquímica:
                    </span>
                    <span className="text-emerald-bright font-bold">{purity}%</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-emerald-glow/60 uppercase flex items-center gap-1">
                      <HeartPulse className="w-3 h-3 text-pink-400" /> Frecuencia Celular:
                    </span>
                    <span className="text-amber-glow font-bold">528 Hz</span>
                  </div>
                </div>

                {/* Progress bar container */}
                <div className="space-y-2">
                  <div className="flex justify-between items-center text-[8.5px] uppercase font-bold tracking-widest font-mono">
                    <span className="text-emerald-glow/60">Destilando Esencia...</span>
                    <span className="text-emerald-bright">{extractProgress}%</span>
                  </div>
                  <div className="w-full h-2 rounded-full bg-forest-deep overflow-hidden border border-emerald-glow/10">
                    <motion.div 
                      className="h-full bg-gradient-to-r from-emerald-bright to-amber-glow rounded-full"
                      style={{ width: `${extractProgress}%` }}
                    />
                  </div>
                </div>

                {/* Control Actions */}
                <div className="flex gap-2">
                  <button
                    onClick={handleStartExtraction}
                    disabled={extractProgress > 0 && extractProgress < 100}
                    className="flex-1 py-2.5 rounded-xl text-[9px] uppercase tracking-widest font-extrabold text-forest-deep bg-gradient-to-r from-emerald-glow to-emerald-bright hover:shadow-[0_0_10px_rgba(52,211,153,0.25)] transition-all cursor-pointer font-mono flex items-center justify-center gap-1.5 disabled:opacity-50"
                  >
                    <RefreshCw className="w-3 h-3" /> Reiniciar Extracción
                  </button>
                  <button
                    onClick={() => setIsModalOpen(false)}
                    className="px-4 py-2.5 rounded-xl text-[9px] uppercase tracking-widest font-bold text-emerald-bright border border-emerald-glow/20 bg-forest-medium/10 hover:bg-forest-medium/20 transition-all cursor-pointer font-mono"
                  >
                    Cerrar
                  </button>
                </div>

              </div>

            </motion.div>

          </div>
        )}
      </AnimatePresence>
    </div>
  );
}
