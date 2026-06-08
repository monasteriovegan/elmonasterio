'use client';

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Flame, Wind, Play, CheckCircle2, RotateCcw, ArrowRight, Sparkles, X, Heart } from 'lucide-react';
import confetti from 'canvas-confetti';

interface Ritual {
  id: string;
  name: string;
  category: string;
  duration: string;
  icon: string;
  description: string;
  steps: string[];
  color: string;
}

export default function RitualesView() {
  const [activeCategoryTab, setActiveCategoryTab] = useState<string>('Ritual de Cacao');
  const [activeRitual, setActiveRitual] = useState<Ritual | null>(null);
  const [ritualStep, setRitualStep] = useState<number>(0);
  const [intention, setIntention] = useState<string>('');
  const [breathingPhase, setBreathingPhase] = useState<'Inhala' | 'Retén' | 'Exhala' | 'Vacío'>('Inhala');
  const [breathingSeconds, setBreathingSeconds] = useState<number>(4);
  const [isBreathingActive, setIsBreathingActive] = useState<boolean>(true);

  // Breathing Box interval (4s Inhale, 4s Hold, 4s Exhale, 4s Hold)
  useEffect(() => {
    if (!isBreathingActive) return;

    const interval = setInterval(() => {
      setBreathingSeconds((prev) => {
        if (prev <= 1) {
          setBreathingPhase((phase) => {
            switch (phase) {
              case 'Inhala':
                return 'Retén';
              case 'Retén':
                return 'Exhala';
              case 'Exhala':
                return 'Vacío';
              case 'Vacío':
                return 'Inhala';
              default:
                return 'Inhala';
            }
          });
          return 4;
        }
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(interval);
  }, [isBreathingActive]);

  const getScale = () => {
    switch (breathingPhase) {
      case 'Inhala':
        return 1.25;
      case 'Retén':
        return 1.25;
      case 'Exhala':
        return 0.9;
      case 'Vacío':
        return 0.9;
      default:
        return 1;
    }
  };

  const getStrokeColor = () => {
    switch (breathingPhase) {
      case 'Inhala':
        return '#34d399'; // Emerald bright
      case 'Retén':
        return '#fbbf24'; // Amber bright
      case 'Exhala':
        return '#06b6d4'; // Cyan
      case 'Vacío':
        return '#a78bfa'; // Purple
      default:
        return '#34d399';
    }
  };

  const rituales: Ritual[] = [
    {
      id: 'cacao',
      name: 'Ritual de Cacao',
      category: 'Apertura de Corazón',
      duration: '15 min',
      icon: '🍫',
      description: 'Una meditación guiada activa para conectar con tu centro y activar la molécula de la felicidad mediante el cacao puro.',
      steps: [
        'Prepara 20g de cacao ceremonial en agua caliente (75°C) batiendo vigorosamente.',
        'Sostén la taza tibia contra tu pecho y define tu intención profunda para este momento.',
        'Sincroniza tu respiración: inhala la fragancia del cacao y exhala soltando todas las tensiones del día.',
        'Bebe despacio y con gratitud profunda, permitiendo que la teobromina expanda tu flujo de energía del corazón.'
      ],
      color: 'from-amber-700 to-amber-950'
    },
    {
      id: 'energia',
      name: 'Ritual de Energía',
      category: 'Foco y Claridad',
      duration: '5 min',
      icon: '☀️',
      description: 'Movimiento consciente y respiración de fuego para despertar tus canales biológicos en la mañana.',
      steps: [
        'Párate con los pies firmemente apoyados en la tierra, mirando hacia el este.',
        'Realiza 15 respiraciones pránicas profundas de fuelle para oxigenar tu torrente sanguíneo.',
        'Estira tus brazos hacia el cielo absorbiendo conscientemente la luz solar y la vitalidad.',
        'Establece tu compromiso: ¿En qué vas a enfocar hoy tu fuerza creativa?'
      ],
      color: 'from-yellow-600 to-amber-900'
    },
    {
      id: 'descanso',
      name: 'Ritual de Descanso',
      category: 'Calma y Sueño',
      duration: '10 min',
      icon: '🌙',
      description: 'Filtra la luz del día y apaga el ruido cognitivo antes de entrar en tu descanso nocturno.',
      steps: [
        'Atenúa las luces de tu espacio y aplica aceite de lavanda en tus sienes.',
        'Recuéstate en una posición cómoda sintiendo la fuerza de la gravedad natural en la tierra.',
        'Realiza la respiración 4-7-8 para apaciguar el sistema nervioso simpático.',
        'Entrega el control del día a la noche y agradece a tu cuerpo por su amorosa labor.'
      ],
      color: 'from-indigo-800 to-slate-950'
    },
    {
      id: 'concentracion',
      name: 'Ritual de Concentración',
      category: 'Claridad Cognitiva',
      duration: '7 min',
      icon: '🧠',
      description: 'Estimulación sensorial y anclaje mental mediante aceites esenciales y respiración alterna.',
      steps: [
        'Coloca una gota de romero o menta en tus palmas y frótalas activamente.',
        'Inhala profundamente tres veces haciendo copa con tus manos sobre tu rostro.',
        'Realiza 10 ciclos de respiración alterna (Nadi Shodhana) para equilibrar los hemisferios cerebrales.',
        'Escribe tu único foco del bloque de trabajo actual y elimina distracciones.'
      ],
      color: 'from-cyan-700 to-slate-900'
    },
    {
      id: 'abundancia',
      name: 'Ritual de Abundancia',
      category: 'Agradecimiento',
      duration: '8 min',
      icon: '🌾',
      description: 'Sintonización con la frecuencia del agradecimiento profundo por la abundancia presente en la vida.',
      steps: [
        'Cierra los ojos y visualiza tres abundancias intangibles presentes en tu vida actual.',
        'Agradece en silencio por el aire, el agua pura y tu maravillosa capacidad de sanar.',
        'Regala mentalmente un deseo sincero de bienestar a alguien con quien tengas tensión.',
        'Declara: Estoy abierto a recibir y distribuir la abundancia infinita de la Tierra.'
      ],
      color: 'from-emerald-700 to-emerald-950'
    },
    {
      id: 'amor',
      name: 'Ritual de Amor Propio',
      category: 'Integración',
      duration: '10 min',
      icon: '💖',
      description: 'Automasaje de enraizamiento y afirmaciones de compasión celular para integrar tu luz y sombra.',
      steps: [
        'Coloca una mano sobre el corazón y otra sobre el plexo solar sintiendo tu calor.',
        'Acepta con compasión absoluta el estado actual de tu cuerpo físico sin juzgarlo.',
        'Respira profundamente enviando luz a cualquier zona de tu cuerpo que acumule tensión.',
        'Afirma en tu mente: Soy suficiente tal y como soy aquí y ahora.'
      ],
      color: 'from-rose-700 to-rose-950'
    }
  ];

  const handleStartRitual = (ritual: Ritual) => {
    setActiveRitual(ritual);
    setRitualStep(0);
    setIntention('');
  };

  const nextStep = () => {
    if (!activeRitual) return;
    if (ritualStep === 1 && !intention.trim() && activeRitual.id === 'cacao') {
      alert('Por favor, escribe tu intención antes de continuar.');
      return;
    }

    if (ritualStep < activeRitual.steps.length - 1) {
      setRitualStep(prev => prev + 1);
    } else {
      confetti({
        particleCount: 120,
        spread: 80,
        origin: { y: 0.6 },
        colors: ['#34d399', '#fbbf24', '#a78bfa']
      });
      setRitualStep(prev => prev + 1);
    }
  };

  const selectedCategoryRitual = rituales.find(r => r.name === activeCategoryTab || `Ritual de ${r.name.replace('Ritual de ', '')}` === activeCategoryTab) || rituales[0];

  return (
    <div className="max-w-6xl mx-auto px-4 py-4 md:py-8">
      {/* Immersive landscape cover screen */}
      <div className="relative w-full min-h-[640px] rounded-3xl overflow-hidden border border-emerald-glow/20 bg-[#020704] shadow-[0_24px_60px_rgba(0,0,0,0.8)] flex flex-col justify-between p-6 md:p-8">
        
        {/* Full-bleed background of the stone circle altar */}
        <div 
          className="absolute inset-0 bg-cover bg-center bg-no-repeat pointer-events-none select-none z-0 transition-transform duration-10000"
          style={{ backgroundImage: "url('/rituales_bg.png')" }}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#020704]/90 via-[#020704]/30 to-[#020704]/80 z-0" />

        {/* Top Header Grid */}
        <div className="relative z-10 grid grid-cols-1 md:grid-cols-12 gap-4 items-start w-full">
          
          {/* Top Left: Title */}
          <div className="md:col-span-6">
            <span className="text-[9px] uppercase tracking-[0.25em] font-mono text-emerald-bright font-bold flex items-center gap-1.5">
              <Flame className="w-3.5 h-3.5 animate-pulse text-amber-glow" /> Alineación Energética
            </span>
            <h2 className="text-xl md:text-3xl font-extrabold text-white tracking-widest uppercase font-serif mt-1">
              Rituales y Alquimia
            </h2>
            <p className="text-emerald-glow/70 text-[10px] md:text-xs mt-2 leading-relaxed font-light max-w-md">
              Momentos de respiración y conexión guiada. Respira al compás del holograma sagrado central en el altar de piedra para equilibrar tus biomas celulares.
            </p>
          </div>

          {/* Top Right: Real-time box breathing phase text indicator */}
          <div className="md:col-span-6 flex flex-col items-end text-right">
            <span className="text-[8px] font-mono tracking-widest uppercase text-emerald-bright/50">
              Respiración de Caja Activa
            </span>
            <h3 
              className="text-lg md:text-xl font-bold font-serif tracking-widest uppercase transition-colors duration-500 mt-1"
              style={{ color: getStrokeColor() }}
            >
              {breathingPhase === 'Vacío' ? 'Retén Vacío' : breathingPhase}
            </h3>
            <span className="text-[10px] text-emerald-glow/60 font-mono">
              Sostener por: {breathingSeconds}s
            </span>
          </div>

        </div>

        {/* Box-Breathing Mandala Overlay Centered directly over the mockup stone altar (approx 50% left, 43% top) */}
        <div 
          className="absolute left-1/2 top-[43%] -translate-x-1/2 -translate-y-1/2 z-10 flex flex-col items-center justify-center w-48 h-48 md:w-56 md:h-56"
        >
          {/* Concentric rotating glowing sacred mandala circles */}
          <motion.div
            animate={{ scale: getScale() }}
            transition={{ duration: 4, ease: "easeInOut" }}
            className="w-full h-full relative flex items-center justify-center"
          >
            <svg className="w-full h-full" viewBox="0 0 200 200" fill="none">
              <defs>
                <filter id="altar-glow" x="-20%" y="-20%" width="140%" height="140%">
                  <feGaussianBlur stdDeviation="5" result="blur" />
                  <feComposite in="SourceGraphic" in2="blur" operator="over" />
                </filter>
              </defs>

              {/* Concentric lines */}
              <motion.circle 
                cx="100" cy="100" r="80" 
                stroke={getStrokeColor()} strokeWidth="1" strokeDasharray="5, 5" 
                animate={{ rotate: 360 }}
                transition={{ duration: 30, repeat: Infinity, ease: "linear" }}
                style={{ filter: "url(#altar-glow)" }}
                opacity="0.65"
              />
              <motion.circle 
                cx="100" cy="100" r="66" 
                stroke={getStrokeColor()} strokeWidth="0.8" strokeDasharray="10, 4" 
                animate={{ rotate: -360 }}
                transition={{ duration: 18, repeat: Infinity, ease: "linear" }}
                opacity="0.5"
              />

              {/* Inner geometric structure */}
              <motion.g
                animate={{ rotate: 360 }}
                transition={{ duration: 60, repeat: Infinity, ease: "linear" }}
                style={{ transformOrigin: "100px 100px" }}
              >
                <circle cx="100" cy="100" r="40" stroke={getStrokeColor()} strokeWidth="0.6" opacity="0.4" />
                <circle cx="100" cy="100" r="26" stroke={getStrokeColor()} strokeWidth="1" opacity="0.75" style={{ filter: "url(#altar-glow)" }} />
                
                {/* 6 Seed of life rings */}
                {[0, 60, 120, 180, 240, 300].map((angle, idx) => {
                  const rad = (angle * Math.PI) / 180;
                  const cx = 100 + 26 * Math.cos(rad);
                  const cy = 100 + 26 * Math.sin(rad);
                  return (
                    <circle key={idx} cx={cx} cy={cy} r="26" stroke={getStrokeColor()} strokeWidth="0.6" opacity="0.3" />
                  );
                })}
              </motion.g>

              {/* Central Core */}
              <circle cx="100" cy="100" r="10" stroke={getStrokeColor()} strokeWidth="1" opacity="0.6" />
              <circle cx="100" cy="100" r="4" fill={getStrokeColor()} style={{ filter: "url(#altar-glow)" }} />
            </svg>
          </motion.div>
          
          <button 
            onClick={() => setIsBreathingActive(!isBreathingActive)}
            className="absolute bottom-[-20px] px-3 py-1 rounded-full text-[8px] font-mono tracking-widest text-emerald-bright border border-emerald-bright/20 bg-forest-deep/80 hover:bg-forest-medium/50 transition-all cursor-pointer pointer-events-auto"
          >
            {isBreathingActive ? 'PAUSAR GUÍA' : 'REANUDAR GUÍA'}
          </button>
        </div>

        {/* Bottom Banner Selector (Screen 4 footer style) */}
        <div className="relative z-10 w-full mt-auto">
          <div className="flex justify-between items-center mb-3">
            <span className="text-[8px] font-mono uppercase tracking-[0.25em] text-white/40">
              Sintonías Energéticas Disponibles
            </span>
            <span className="text-[8px] font-mono text-emerald-bright/60 uppercase">
              SELECCIONADO: {selectedCategoryRitual.name} ({selectedCategoryRitual.duration})
            </span>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-6 gap-3">
            {rituales.map((rit) => {
              const tabName = `Ritual de ${rit.name.replace('Ritual de ', '')}`;
              const isActive = activeCategoryTab === tabName || activeCategoryTab === rit.name;

              return (
                <button
                  key={rit.id}
                  onClick={() => {
                    setActiveCategoryTab(rit.name);
                    handleStartRitual(rit);
                  }}
                  className={`p-3.5 rounded-xl border text-center flex flex-col items-center justify-center gap-2 transition-all cursor-pointer group ${
                    isActive
                      ? 'border-emerald-bright bg-forest-medium/40 shadow-[0_0_12px_rgba(52,211,153,0.2)]'
                      : 'border-emerald-glow/15 bg-forest-deep/80 hover:border-emerald-glow/40 hover:bg-forest-medium/20'
                  }`}
                >
                  <span className={`text-xl p-2 rounded-lg transition-transform group-hover:scale-105 ${
                    isActive ? 'bg-emerald-glow text-forest-deep' : 'bg-forest-deep text-emerald-glow/65'
                  }`}>
                    {rit.icon}
                  </span>
                  <span className={`text-[8.5px] font-bold tracking-widest uppercase transition-colors ${
                    isActive ? 'text-white' : 'text-emerald-glow/70 group-hover:text-white'
                  }`}>
                    {rit.name}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

      </div>

      {/* Screen-Wide Guided Ritual Wizard Modal Overlay */}
      <AnimatePresence>
        {activeRitual && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setActiveRitual(null)}
              className="absolute inset-0 bg-[#020704]/95 backdrop-blur-md"
            />

            {/* Inmersive guided ritual wizard panel */}
            <motion.div
              initial={{ opacity: 0, scale: 0.9, y: 30 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 30 }}
              className="relative w-full max-w-lg bg-gradient-to-br from-[#041109] to-[#010603] border border-emerald-glow/30 rounded-3xl overflow-hidden shadow-2xl p-6 md:p-8 flex flex-col justify-between min-h-[420px] z-10 text-left"
            >
              {/* Close Button */}
              <button
                onClick={() => setActiveRitual(null)}
                className="absolute top-4 right-4 p-2 rounded-full hover:bg-forest-medium/50 text-emerald-glow/60 hover:text-white transition-colors cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>

              {ritualStep < activeRitual.steps.length ? (
                /* Guided steps layout */
                <div className="flex-grow flex flex-col justify-between space-y-8">
                  <div>
                    <span className="text-[8.5px] font-mono tracking-widest text-amber-glow uppercase font-bold px-2 py-0.5 rounded bg-amber-glow/10 border border-amber-glow/20">
                      Paso {ritualStep + 1} de {activeRitual.steps.length} • {activeRitual.category}
                    </span>
                    <h3 className="text-lg md:text-xl font-bold text-white font-serif mt-4 flex items-center gap-2">
                      <span className="text-2xl">{activeRitual.icon}</span> {activeRitual.name}
                    </h3>
                  </div>

                  {/* Intention Input Step */}
                  {ritualStep === 1 && activeRitual.id === 'cacao' && (
                    <div className="space-y-2.5">
                      <span className="text-[9px] text-emerald-glow/65 uppercase tracking-wider block font-bold font-mono">
                        Escribe tu intención para este Ritual:
                      </span>
                      <input
                        type="text"
                        value={intention}
                        onChange={(e) => setIntention(e.target.value)}
                        placeholder="Ej. Abrir mi pecho, relajar mi mente y agradecer..."
                        className="w-full bg-[#050e0a] border border-emerald-glow/20 rounded-xl py-3.5 px-5 text-emerald-bright placeholder-emerald-glow/20 focus:outline-none focus:border-amber-glow transition-all text-xs"
                      />
                    </div>
                  )}

                  <div className="flex-grow flex items-center">
                    <p className="text-sm md:text-base text-emerald-glow/90 font-light leading-relaxed italic border-l-2 border-emerald-bright/30 pl-4">
                      &ldquo;{activeRitual.steps[ritualStep]}&rdquo;
                    </p>
                  </div>

                  {/* Controls */}
                  <div className="flex gap-3 pt-4 border-t border-emerald-glow/10">
                    <button
                      onClick={nextStep}
                      className="flex-1 py-3 rounded-xl text-[10px] uppercase tracking-widest font-extrabold text-forest-deep bg-gradient-to-r from-emerald-glow to-emerald-bright hover:shadow-[0_0_12px_rgba(52,211,153,0.3)] transition-all cursor-pointer flex items-center justify-center gap-1.5 font-mono"
                    >
                      {ritualStep === activeRitual.steps.length - 1 ? 'Sellar Ritual' : 'Siguiente'}
                      <ArrowRight className="w-3.5 h-3.5" />
                    </button>
                    <button
                      onClick={() => setActiveRitual(null)}
                      className="px-5 py-3 rounded-xl text-[10px] uppercase tracking-widest font-bold text-emerald-glow hover:text-white bg-transparent border border-emerald-glow/20 hover:border-emerald-glow/50 transition-all cursor-pointer font-mono"
                    >
                      Cancelar
                    </button>
                  </div>
                </div>
              ) : (
                /* Celebration Completed layout */
                <div className="flex-grow flex flex-col justify-between items-center text-center space-y-6 py-4">
                  <div className="w-16 h-16 rounded-full bg-emerald-glow/10 border border-emerald-bright/30 flex items-center justify-center text-3xl animate-bounce">
                    🙏
                  </div>

                  <div>
                    <h3 className="text-xl font-bold text-white font-serif">¡Sintonización Completada!</h3>
                    <p className="text-[11px] text-emerald-glow/70 mt-2 leading-relaxed font-light max-w-sm">
                      Has completado el ritual con conciencia pura y devoción a tu bienestar. Que este estado de paz y armonía te guíe durante el resto del día.
                    </p>
                  </div>

                  {intention && (
                    <div className="w-full max-w-xs p-4 rounded-xl bg-amber-glow/5 border border-amber-glow/15 text-xs text-left relative">
                      <Heart className="w-4 h-4 text-amber-glow absolute top-4 right-4 animate-pulse" />
                      <span className="text-[8px] font-mono text-amber-glow font-bold uppercase tracking-wider">
                        Tu Intención Sintonizada:
                      </span>
                      <p className="text-white italic mt-1 font-light">&ldquo;{intention}&rdquo;</p>
                    </div>
                  )}

                  <div className="flex gap-2 w-full pt-4 border-t border-emerald-glow/10">
                    <button
                      onClick={() => handleStartRitual(activeRitual)}
                      className="flex-1 py-3 rounded-xl text-[9px] uppercase tracking-widest font-extrabold text-emerald-bright border border-emerald-glow/25 bg-forest-medium/20 hover:bg-forest-medium/30 transition-all cursor-pointer font-mono flex items-center justify-center gap-1"
                    >
                      <RotateCcw className="w-3.5 h-3.5" /> Volver a Iniciar
                    </button>
                    <button
                      onClick={() => setActiveRitual(null)}
                      className="flex-1 py-3 rounded-xl text-[9px] uppercase tracking-widest font-extrabold text-forest-deep bg-gradient-to-r from-emerald-glow to-emerald-bright hover:shadow-[0_0_10px_rgba(52,211,153,0.25)] transition-all cursor-pointer font-mono"
                    >
                      Volver al Templo
                    </button>
                  </div>
                </div>
              )}

            </motion.div>

          </div>
        )}
      </AnimatePresence>
    </div>
  );
}
