'use client';

import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Leaf, Heart, ShieldAlert, Sparkles, Compass, HelpCircle, Layers } from 'lucide-react';

interface CanamoCategory {
  name: string;
  desc: string;
  icon: string;
}

export default function CanamoView() {
  const [activeTab, setActiveTab] = useState<string>('Nutrición');

  const categories: CanamoCategory[] = [
    { name: 'Nutrición', desc: 'Semillas de cáñamo, aceites ricos en Omega 3/6, proteínas veganas de fácil digestión.', icon: '🥑' },
    { name: 'Bienestar', desc: 'Tinturas de fitocannabinoides para alivio de estrés, balance emocional y sueño lúcido.', icon: '🧘' },
    { name: 'Cosmética', desc: 'Regeneración dérmica profunda, cremas hidratantes con fitolípidos activos.', icon: '🧴' },
    { name: 'Textiles', desc: 'Fibras naturales ultra-resistentes, transpirables y de bajísimo consumo hídrico.', icon: '👕' },
    { name: 'Construcción', desc: 'Hempcrete (hormigón de cáñamo), aislantes térmicos con huella de carbono negativa.', icon: '🏡' },
    { name: 'Medicina', desc: 'Extractos moleculares para tratamiento de inflamación crónica y dolores físicos.', icon: '🧪' },
  ];

  const handleExplore = () => {
    alert(`Iniciando viaje interactivo por las propiedades del Cáñamo en la Ecoaldea.`);
  };

  return (
    <div className="relative min-h-[85vh] w-full rounded-3xl overflow-hidden py-12 px-6 bg-grid-pattern">
      {/* Background image representing dark forest with a glowing hemp leaf & full-screen scan line */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none z-0">
        <div 
          className="absolute inset-0 bg-cover bg-center bg-no-repeat opacity-20 mix-blend-lighten scale-105"
          style={{ backgroundImage: "url('/canamo_leaf.png')" }}
        />
        {/* Full-width sweeping neon laser line */}
        <div className="absolute top-0 left-0 w-full h-[2px] bg-gradient-to-r from-transparent via-emerald-bright to-transparent animate-scanner shadow-[0_0_15px_rgba(52,211,153,0.8)]" />
      </div>
      <div className="absolute inset-0 bg-gradient-to-t from-[#040a07] via-black/40 to-[#040a07] pointer-events-none" />

      {/* Volumetric green glow */}
      <div className="absolute top-1/3 right-1/4 w-80 h-80 bg-emerald-glow/5 rounded-full blur-[100px] pointer-events-none" />

      <div className="relative z-10 max-w-6xl mx-auto flex flex-col justify-between min-h-[70vh]">
        {/* Main Header */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-7 space-y-6 text-center lg:text-left">
            <span className="text-[10px] uppercase tracking-widest font-mono text-emerald-bright font-bold">La Senda del Cáñamo</span>
            <h2 className="text-3xl md:text-5xl font-extrabold text-white leading-tight font-serif">
              Cáñamo: El Futuro Natural
            </h2>
            <p className="text-emerald-glow/70 text-xs md:text-sm font-light leading-relaxed max-w-xl">
              Explora todos los usos y beneficios de esta planta milenaria. Desde la fitorremediación de suelos hasta materiales de construcción y medicina molecular, el cáñamo es el pilar de nuestra civilización regenerativa.
            </p>
            <div className="pt-2">
              <button
                onClick={handleExplore}
                className="px-6 py-3 rounded-full text-xs font-bold uppercase tracking-widest text-emerald-bright border border-emerald-bright/30 bg-forest-medium/20 hover:bg-emerald-bright hover:text-forest-deep transition-all duration-300 cursor-pointer"
              >
                Explorar Cáñamo
              </button>
            </div>
          </div>

          {/* Right graphic area representing the plant structure */}
          <div className="lg:col-span-5 flex justify-center">
            <motion.div
              animate={{ y: [0, -6, 0] }}
              transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut' }}
              className="w-full max-w-sm p-6 rounded-3xl glass-panel-glow border-emerald-glow/20 relative"
            >
              <h3 className="text-[10px] font-extrabold uppercase tracking-widest text-amber-glow mb-4 flex items-center gap-1.5 font-mono">
                <Sparkles className="w-3.5 h-3.5" /> Ficha Técnica Botánica
              </h3>

              {/* Molecular Scanner Box */}
              <div className="h-40 w-full rounded-2xl bg-[#030906]/70 border border-emerald-glow/15 relative overflow-hidden flex items-center justify-center mb-4">
                {/* Glowing leaf vector representation */}
                <Leaf className="w-16 h-16 text-emerald-bright/20 animate-pulse" />

                {/* Laser scan line sweeping down */}
                <div className="absolute top-0 left-0 w-full h-[2px] bg-emerald-bright shadow-[0_0_10px_rgba(52,211,153,0.95)] animate-scanner" />

                {/* Scanning overlay HUD grid */}
                <div className="absolute inset-0 bg-grid-pattern opacity-25 pointer-events-none" />

                {/* Scanning live metadata text */}
                <div className="absolute top-2 left-3 font-mono text-[7px] text-emerald-bright/70 uppercase tracking-wider animate-pulse">
                  SCANNING FITO-COMPUESTOS...
                </div>
                <div className="absolute bottom-2 right-3 font-mono text-[7px] text-amber-glow/90 uppercase tracking-widest">
                  CANNABIDIOL: 18.5% | THC: 0.0%
                </div>
              </div>

              <div className="space-y-3 text-xs font-mono">
                <div className="p-2.5 bg-forest-deep/60 rounded-xl border border-emerald-glow/5 flex justify-between items-center">
                  <span className="text-[9px] text-emerald-glow/50 uppercase">Absorción de CO2</span>
                  <span className="text-emerald-bright font-bold">15 Ton / Hectárea</span>
                </div>
                <div className="p-2.5 bg-forest-deep/60 rounded-xl border border-emerald-glow/5 flex justify-between items-center">
                  <span className="text-[9px] text-emerald-glow/50 uppercase">Consumo de Agua</span>
                  <span className="text-white font-bold">1/4 vs Algodón</span>
                </div>
                <div className="p-2.5 bg-forest-deep/60 rounded-xl border border-emerald-glow/5 flex justify-between items-center">
                  <span className="text-[9px] text-emerald-glow/50 uppercase">Ciclo de Cultivo</span>
                  <span className="text-white font-bold">120 Días</span>
                </div>
              </div>
            </motion.div>
          </div>
        </div>

        {/* Bottom Horizontal Selectors (Mimicking the mockup footer) */}
        <div className="mt-12">
          <h4 className="text-[10px] uppercase font-bold text-white/40 tracking-widest mb-4 text-center lg:text-left">Áreas de Impacto y Aplicaciones</h4>
          <div className="grid grid-cols-2 sm:grid-cols-6 gap-3">
            {categories.map((cat) => {
              const isActive = activeTab === cat.name;

              return (
                <button
                  key={cat.name}
                  onClick={() => {
                    setActiveTab(cat.name);
                    alert(`Sintonizando Cáñamo: ${cat.name} - ${cat.desc}`);
                  }}
                  className={`p-4 rounded-2xl glass-panel text-center flex flex-col items-center justify-center gap-2.5 transition-all cursor-pointer group hover:scale-102 ${
                    isActive
                      ? 'border-emerald-glow/40 bg-forest-medium/40 shadow-[0_0_15px_rgba(16,185,129,0.15)]'
                      : 'border-emerald-glow/10 hover:border-emerald-glow/20'
                  }`}
                >
                  <span className={`text-2xl p-2 rounded-xl transition-all duration-300 ${
                    isActive ? 'bg-emerald-glow text-forest-deep' : 'bg-forest-medium/40 text-emerald-glow/60 group-hover:bg-emerald-glow/10 group-hover:text-emerald-bright'
                  }`}>
                    {cat.icon}
                  </span>
                  <span className={`text-[10px] font-bold tracking-wider uppercase transition-colors ${
                    isActive ? 'text-white' : 'text-emerald-glow/70 group-hover:text-emerald-bright'
                  }`}>
                    {cat.name}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

      </div>
    </div>
  );
}
