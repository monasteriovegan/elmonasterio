'use client';

import React, { useState, useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import { Leaf, ArrowRight, ShoppingBag, FlaskConical, Flame, UsersRound, HeartHandshake, Compass } from 'lucide-react';

interface HomeViewProps {
  onNavigate: (viewId: string) => void;
}

interface Spore {
  id: number;
  size: number;
  left: string;
  delay: number;
  duration: number;
  xOffset: number;
}

interface BottomCategory {
  name: string;
  viewId: string;
  icon: React.ComponentType<{ className?: string }>;
}

export default function HomeView({ onNavigate }: HomeViewProps) {
  const [spores, setSpores] = useState<Spore[]>([]);
  const containerRef = useRef<HTMLDivElement | null>(null);

  // Generate spore data safely on client mount
  useEffect(() => {
    const timer = setTimeout(() => {
      setSpores(
        Array.from({ length: 18 }).map((_, i) => ({
          id: i,
          size: Math.random() * 5 + 3, // 3px to 8px
          left: `${Math.random() * 100}%`,
          delay: Math.random() * 8,
          duration: Math.random() * 12 + 10, // 10s to 22s
          xOffset: Math.random() * 16 - 8,
        }))
      );
    }, 0);
    return () => clearTimeout(timer);
  }, []);

  // Volumetric 3D Parallax Tracking
  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const handleMouseMove = (e: MouseEvent) => {
      const { clientX, clientY } = e;
      const x = (clientX - window.innerWidth / 2) / (window.innerWidth / 2);
      const y = (clientY - window.innerHeight / 2) / (window.innerHeight / 2);
      container.style.setProperty('--mouse-x', x.toString());
      container.style.setProperty('--mouse-y', y.toString());
    };

    window.addEventListener('mousemove', handleMouseMove);
    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
    };
  }, []);

  const categories: BottomCategory[] = [
    { name: 'Alimentación', viewId: 'mercado', icon: ShoppingBag },
    { name: 'Movimiento', viewId: 'rituales', icon: Flame },
    { name: 'Bienestar', viewId: 'membresias', icon: HeartHandshake },
    { name: 'Botica', viewId: 'botica', icon: FlaskConical },
    { name: 'Alquimia', viewId: 'oraculo', icon: Compass },
    { name: 'Comunidad', viewId: 'comunidad', icon: UsersRound },
  ];

  // Text reveal animation variants
  const sentence = {
    hidden: { opacity: 1 },
    visible: {
      opacity: 1,
      transition: {
        delay: 0.1,
        staggerChildren: 0.05,
      },
    },
  };

  const letter = {
    hidden: { opacity: 0, y: 15 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.8, ease: 'easeOut' as const },
    },
  };

  const titleText1 = "Bienvenido a un";
  const titleText2 = "nuevo estilo de vida.";

  return (
    <div 
      ref={containerRef}
      className="relative min-h-[82vh] flex flex-col justify-between items-center px-4 py-10 md:py-16 overflow-hidden rounded-3xl my-2"
      style={{
        '--mouse-x': '0',
        '--mouse-y': '0',
      } as React.CSSProperties}
    >
      {/* Immersive Background Image with Inverse Parallax */}
      <div 
        className="absolute inset-0 bg-cover bg-center bg-no-repeat transition-transform duration-300 ease-out z-0"
        style={{ 
          backgroundImage: "url('/solarpunk_hero_bg.png')",
          transform: "translate3d(calc(var(--mouse-x) * -22px), calc(var(--mouse-y) * -22px), 0) scale(1.08)"
        }}
      />

      {/* Cinematic Nature overlays */}
      <div className="absolute inset-0 bg-gradient-to-t from-[#020704] via-black/45 to-[#020704]/85 mix-blend-multiply z-0" />
      <div className="absolute inset-0 bg-gradient-to-r from-[#020704]/55 via-transparent to-[#020704]/55 z-0" />
      
      {/* Soft volumetric mist drift */}
      <div className="absolute inset-0 pointer-events-none opacity-40 mix-blend-screen overflow-hidden z-0">
        <div className="absolute -inset-[20%] bg-gradient-radial from-emerald-glow/5 via-transparent to-transparent blur-3xl animate-mist" />
        <div className="absolute -inset-[30%] bg-gradient-radial from-amber-glow/5 via-transparent to-transparent blur-3xl animate-mist [animation-delay:4s]" />
      </div>

      {/* Bioluminescent Spores */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden z-10">
        {spores.map((spore) => (
          <motion.div
            key={spore.id}
            initial={{ y: '110vh', opacity: 0 }}
            animate={{ 
              y: '-10vh', 
              opacity: [0, 0.7, 0.7, 0],
              x: ['0vw', `${spore.xOffset}vw`, '0vw'] 
            }}
            transition={{
              duration: spore.duration,
              repeat: Infinity,
              delay: spore.delay,
              ease: 'linear',
            }}
            className="absolute rounded-full bg-gradient-to-r from-emerald-bright to-amber-bright filter blur-[1px] shadow-[0_0_10px_rgba(16,185,129,0.8)]"
            style={{
              width: spore.size,
              height: spore.size,
              left: spore.left,
            }}
          />
        ))}
      </div>

      {/* Water Reflection filter */}
      <div className="absolute bottom-0 inset-x-0 h-32 pointer-events-none z-10 mix-blend-screen opacity-35">
        <div className="w-full h-full bg-gradient-to-t from-emerald-glow/10 to-transparent backdrop-blur-[2px]" />
      </div>

      {/* Top Brand Tag (Static for readability) */}
      <div 
        className="relative z-20 flex items-center gap-2 px-4 py-2 rounded-full glass-panel border border-emerald-glow/15 text-emerald-bright tracking-widest text-[9px] uppercase font-mono shadow-[0_0_15px_rgba(16,185,129,0.05)]"
      >
        <Leaf className="w-3 h-3 animate-spin-slow text-emerald-bright" />
        Soberanía e Innovación Colectiva
      </div>

      {/* Center Copy & Emblem (Static for readability) */}
      <div 
        className="relative z-20 w-full max-w-3xl flex flex-col items-center text-center my-auto px-4 space-y-6"
      >
        
        {/* Sacred Geometry Monasterio Gold Emblem */}
        <motion.div
          animate={{ y: [0, -4, 0] }}
          transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut' }}
          className="mb-2"
        >
          <svg className="w-16 h-16 text-amber-glow drop-shadow-[0_0_12px_rgba(245,158,11,0.45)]" viewBox="0 0 100 100" fill="none" stroke="currentColor" strokeWidth="1.5">
            <polygon points="50,5 93,30 93,80 50,95 7,80 7,30" />
            <circle cx="50" cy="50" r="30" />
            <circle cx="50" cy="50" r="15" />
            <line x1="50" y1="5" x2="50" y2="95" />
            <line x1="7" y1="30" x2="93" y2="80" />
            <line x1="7" y1="80" x2="93" y2="30" />
          </svg>
        </motion.div>

        <motion.span 
          initial={{ opacity: 0, letterSpacing: '0.1em' }}
          animate={{ opacity: 0.9, letterSpacing: '0.45em' }}
          transition={{ duration: 1.5 }}
          className="text-[10px] uppercase font-extrabold tracking-[0.45em] text-amber-glow/90 drop-shadow-[0_2px_5px_rgba(0,0,0,0.5)] font-mono"
        >
          Monasterio Vegan
        </motion.span>

        {/* Cinematic Character-by-Character Reveals */}
        <motion.h1
          variants={sentence}
          initial="hidden"
          animate="visible"
          className="text-4xl md:text-5xl lg:text-6xl font-extralight tracking-tight text-white leading-tight font-serif"
        >
          {titleText1.split("").map((char, index) => (
            <motion.span key={char + "-" + index} variants={letter}>
              {char}
            </motion.span>
          ))}
          <br />
          <span className="font-semibold text-white drop-shadow-[0_2px_15px_rgba(16,185,129,0.2)]">
            {titleText2.split("").map((char, index) => (
              <motion.span key={char + "-" + index} variants={letter}>
                {char}
              </motion.span>
            ))}
          </span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 1.2 }}
          className="text-xs md:text-sm text-emerald-glow/85 max-w-lg font-light tracking-wide leading-relaxed"
        >
          Nutre tu cuerpo, expande tu conciencia <br />
          y transforma el mundo.
        </motion.p>

        {/* Action Button: Explorar el Ecosistema */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 1.5 }}
          className="pt-4"
        >
          <button
            onClick={() => onNavigate('ecosistema')}
            className="px-8 py-3.5 rounded-full font-bold text-xs uppercase tracking-widest text-emerald-bright border border-emerald-bright/35 bg-forest-medium/20 hover:bg-emerald-bright hover:text-forest-deep transition-all duration-300 transform hover:scale-102 hover:shadow-[0_0_20px_rgba(16,185,129,0.35)] flex items-center justify-center gap-2.5 cursor-pointer relative overflow-hidden group"
          >
            <span className="relative z-10 flex items-center gap-2">
              Explorar el Ecosistema
              <ArrowRight className="w-4 h-4" />
            </span>
            <div className="absolute inset-0 w-full h-full bg-gradient-to-r from-emerald-bright/0 via-emerald-bright/10 to-emerald-bright/0 -translate-x-full group-hover:translate-x-full transition-transform duration-1000" />
          </button>
        </motion.div>
      </div>

      {/* Bottom Horizontal Categories (Static for readability) */}
      <div 
        className="relative z-20 w-full max-w-5xl border-t border-emerald-glow/10 pt-6 mt-6"
      >
        <div className="grid grid-cols-3 md:grid-cols-6 gap-3">
          {categories.map((cat, idx) => {
            const Icon = cat.icon;

            return (
              <button
                key={cat.name}
                onClick={() => onNavigate(cat.viewId)}
                className="p-3.5 rounded-2xl glass-panel text-center flex flex-col items-center justify-center gap-2 transition-all duration-300 cursor-pointer group hover:bg-forest-medium/20 hover:border-emerald-glow/30"
              >
                <div className="p-2 rounded-xl bg-forest-medium/40 border border-emerald-glow/5 text-emerald-glow/70 group-hover:text-emerald-bright group-hover:bg-emerald-glow/10 transition-colors">
                  <Icon className="w-4.5 h-4.5" />
                </div>
                <span className="text-[9px] uppercase tracking-widest font-bold text-emerald-glow/60 group-hover:text-white transition-colors">
                  {cat.name}
                </span>
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}
