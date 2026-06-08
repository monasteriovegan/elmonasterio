'use client';

import React, { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Sparkles, BrainCircuit, ArrowRight, Compass, Flame, Info, Eye } from 'lucide-react';

interface RecommendedLink {
  label: string;
  viewId: string;
  icon: string;
}

interface OracleResponse {
  message: string;
  recommendations: RecommendedLink[];
}

interface OraculoViewProps {
  onNavigate: (viewId: string) => void;
}

export default function OraculoView({ onNavigate }: OraculoViewProps) {
  const [inputText, setInputText] = useState('');
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [oracleAnswer, setOracleAnswer] = useState<OracleResponse | null>(null);

  const cardRef = useRef<HTMLDivElement | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  // Character interactive states
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });
  const [isBlinking, setIsBlinking] = useState(false);
  const [displayedMessage, setDisplayedMessage] = useState('');
  const [isTalking, setIsTalking] = useState(false);

  // Typewriter effect for Oracle speech
  useEffect(() => {
    if (!oracleAnswer) {
      setDisplayedMessage('');
      setIsTalking(false);
      return;
    }

    setIsTalking(true);
    setDisplayedMessage('');
    let i = 0;
    const message = oracleAnswer.message;
    
    const interval = setInterval(() => {
      if (i < message.length) {
        setDisplayedMessage((prev) => prev + message.charAt(i));
        i++;
      } else {
        setIsTalking(false);
        clearInterval(interval);
      }
    }, 25); // Speed of typewriter

    return () => clearInterval(interval);
  }, [oracleAnswer]);

  // Randomized natural blink timer
  useEffect(() => {
    let timeoutId: NodeJS.Timeout;
    
    const triggerBlink = () => {
      setIsBlinking(true);
      setTimeout(() => {
        setIsBlinking(false);
      }, 140); // Eyelids stay closed for 140ms
      
      const nextDelay = Math.random() * 4000 + 2500; // Blink every 2.5s to 6.5s
      timeoutId = setTimeout(triggerBlink, nextDelay);
    };

    timeoutId = setTimeout(triggerBlink, 3000);
    return () => clearTimeout(timeoutId);
  }, []);

  // Canvas particle system for the aura energy
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animationId: number;
    let width = canvas.width = canvas.offsetWidth || 350;
    let height = canvas.height = canvas.offsetHeight || 466;

    const handleResize = () => {
      if (!canvas) return;
      width = canvas.width = canvas.offsetWidth || 350;
      height = canvas.height = canvas.offsetHeight || 466;
    };
    window.addEventListener('resize', handleResize);

    interface Particle {
      x: number;
      y: number;
      vx: number;
      vy: number;
      size: number;
      life: number;
      maxLife: number;
      opacity: number;
      color: string;
      pulseOffset: number;
    }

    let particles: Particle[] = [];

    const spawnParticle = () => {
      // Color matching states: Green (Standby/Analyzing) or Gold (Answered)
      const isGold = oracleAnswer && !isAnalyzing && Math.random() > 0.4;
      const color = isGold ? 'rgba(251, 191, 36, 0.8)' : 'rgba(52, 211, 153, 0.8)';
      
      // Spawn centered around face / third eye area (head level)
      const x = width / 2 + (Math.random() * 90 - 45); 
      const y = height * 0.38 + (Math.random() * 70 - 35);
      
      particles.push({
        x,
        y,
        vx: (Math.random() * 0.5 - 0.25),
        vy: -(Math.random() * 0.8 + 0.4),
        size: Math.random() * 2.2 + 0.6,
        life: 0,
        maxLife: Math.random() * 100 + 70,
        opacity: Math.random() * 0.4 + 0.3,
        color,
        pulseOffset: Math.random() * Math.PI * 2
      });
    };

    const render = () => {
      ctx.clearRect(0, 0, width, height);

      // Radial glowing aura backdrop behind the head
      const radialGlow = ctx.createRadialGradient(
        width / 2, height * 0.38, 5,
        width / 2, height * 0.38, 120
      );
      
      const auraColor = isAnalyzing 
        ? 'rgba(52, 211, 153, 0.14)' 
        : oracleAnswer 
          ? 'rgba(251, 191, 36, 0.11)' 
          : 'rgba(16, 185, 129, 0.08)';
          
      radialGlow.addColorStop(0, auraColor);
      radialGlow.addColorStop(1, 'rgba(0,0,0,0)');
      
      ctx.fillStyle = radialGlow;
      ctx.beginPath();
      ctx.arc(width / 2, height * 0.38, 120, 0, Math.PI * 2);
      ctx.fill();

      // Spawn rate adjustments
      const rate = isAnalyzing ? 0.75 : isTalking ? 0.45 : 0.18;
      if (Math.random() < rate && particles.length < 90) {
        spawnParticle();
      }

      // Draw and update
      particles.forEach((p) => {
        p.life++;
        p.y += p.vy * (isAnalyzing ? 1.4 : 1.0);
        p.x += p.vx + Math.sin(p.life / 12 + p.pulseOffset) * 0.22;

        const ageRatio = p.life / p.maxLife;
        const currentOpacity = p.opacity * (1 - ageRatio);

        ctx.fillStyle = p.color;
        ctx.globalAlpha = currentOpacity;
        ctx.shadowBlur = 5;
        ctx.shadowColor = p.color;

        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
        ctx.fill();

        ctx.shadowBlur = 0;
      });

      ctx.globalAlpha = 1.0;
      particles = particles.filter((p) => p.life < p.maxLife && p.y > 0);

      animationId = requestAnimationFrame(render);
    };

    render();

    return () => {
      window.removeEventListener('resize', handleResize);
      cancelAnimationFrame(animationId);
    };
  }, [isAnalyzing, isTalking, oracleAnswer]);

  const handleCardMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const card = cardRef.current;
    if (!card) return;
    const rect = card.getBoundingClientRect();
    const x = (e.clientX - rect.left - rect.width / 2) / (rect.width / 2);
    const y = (e.clientY - rect.top - rect.height / 2) / (rect.height / 2);
    card.style.setProperty('--card-mouse-x', x.toString());
    card.style.setProperty('--card-mouse-y', y.toString());
    setMousePos({ x, y });
  };

  const handleCardMouseLeave = () => {
    const card = cardRef.current;
    if (!card) return;
    card.style.setProperty('--card-mouse-x', '0');
    card.style.setProperty('--card-mouse-y', '0');
    setMousePos({ x: 0, y: 0 });
  };

  const getHoloColor = () => {
    if (isAnalyzing) return '#34d399'; // Rapid emerald green
    if (oracleAnswer) return '#fbbf24'; // Golden amber on answer unlocked
    return '#10b981'; // Default forest emerald
  };

  const holoColor = getHoloColor();

  // Natural idle gaze drift (saccades) when mouse is idle
  const [idleGaze, setIdleGaze] = useState({ x: 0, y: 0 });

  useEffect(() => {
    if (mousePos.x !== 0 || mousePos.y !== 0) {
      setIdleGaze({ x: 0, y: 0 });
      return;
    }

    const interval = setInterval(() => {
      // 45% chance to perform a natural saccadic look shift
      if (Math.random() < 0.45) {
        const angle = Math.random() * Math.PI * 2;
        const radius = Math.random() * 1.6 + 0.4; // subtle shift in pixels
        setIdleGaze({
          x: Math.cos(angle) * radius,
          y: Math.sin(angle) * radius
        });

        // Drift back to center after a short look
        setTimeout(() => {
          setIdleGaze({ x: 0, y: 0 });
        }, 600 + Math.random() * 800);
      }
    }, 2800);

    return () => clearInterval(interval);
  }, [mousePos]);

  // Combined pupil tracking: tracks cursor if inside card, otherwise drifts naturally
  const pupilX = mousePos.x !== 0 ? mousePos.x * 2.2 : idleGaze.x; 
  const pupilY = mousePos.y !== 0 ? mousePos.y * 1.6 : idleGaze.y;

  const moodSuggestions = [
    { text: 'Necesito calmar mi mente y descansar', icon: '🌙', mood: 'calma' },
    { text: 'Busco elevar mi energía creativa', icon: '☀️', mood: 'energia' },
    { text: 'Quiero sanar mi digestión con plantas', icon: '🌱', mood: 'botanica' },
    { text: 'Deseo aprender a cocinar de forma consciente', icon: '🍳', mood: 'cocina' },
  ];

  const oracleDatabase: Record<string, OracleResponse> = {
    calma: {
      message: 'El susurro del bosque te recuerda que no hay prisa. Tu sistema nervioso requiere desacelerar para regenerar sus receptores esenciales. Te sugiero sumergirte en el silencio del crepúsculo y purificar tu canal mental.',
      recommendations: [
        { label: 'Hacer el Ritual de Descanso Estelar', viewId: 'rituales', icon: '🌙' },
        { label: 'Ver Elixir de Sueño en la Botica', viewId: 'botica', icon: '🧴' },
      ],
    },
    energia: {
      message: 'La fuerza solar reside latente en tus células. Para activarla, debemos limpiar los bloqueos metabólicos y activar la respiración pránica de fuego. El enraizamiento activo pondrá tu mente al servicio de tu propósito.',
      recommendations: [
        { label: 'Hacer el Ritual de Energía Solar', viewId: 'rituales', icon: '☀️' },
        { label: 'Taller Colectivo de Breathwork (Online)', viewId: 'eventos', icon: '📅' },
      ],
    },
    botanica: {
      message: 'Las plantas son condensadores de luz y sabiduría terrestre. Para equilibrar tu microbiota y desinflamar tu cuerpo físico, te sugiero integrar tinturas de adaptógenos de amplio espectro prensados en frío.',
      recommendations: [
        { label: 'Analizar el Aceite de Cáñamo en la Botica', viewId: 'botica', icon: '🧪' },
        { label: 'Estudiar Nutrición Práctica en la Academia', viewId: 'academia', icon: '🥑' },
      ],
    },
    cocina: {
      message: 'Cocinar es el acto supremo de la alquimia cotidiana. Al fermentar y tratar los alimentos vivos de forma consciente, estás pre-digiriendo los nutrientes y honrando la energía solar contenida en la materia orgánica.',
      recommendations: [
        { label: 'Curso de Alta Cocina Vegetal en la Academia', viewId: 'academia', icon: '🍳' },
        { label: 'Descubrir el Pan de Masa Madre en el Mercado', viewId: 'mercado', icon: '🍞' },
      ],
    },
    general: {
      message: 'Las frecuencias de tu campo energético están en constante flujo. Acepta este momento de transición y mantente atento a los pequeños rituales de tu día a día. Tu evolución es la evolución de la Tierra.',
      recommendations: [
        { label: 'Explorar el Ecosistema', viewId: 'ecosistema', icon: '🧭' },
        { label: 'Unirse al Ritual del Cacao', viewId: 'rituales', icon: '🔥' },
      ],
    },
  };

  const triggerOracle = (mood: string) => {
    setIsAnalyzing(true);
    setOracleAnswer(null);
    
    setTimeout(() => {
      const response = oracleDatabase[mood] || oracleDatabase.general;
      setOracleAnswer(response);
      setIsAnalyzing(false);
    }, 1500);
  };

  const handleCustomSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!inputText.trim()) return;

    let detectedMood = 'general';
    const text = inputText.toLowerCase();
    
    if (text.includes('dormir') || text.includes('calma') || text.includes('estres') || text.includes('ansiedad') || text.includes('relaj')) {
      detectedMood = 'calma';
    } else if (text.includes('energia') || text.includes('fuerza') || text.includes('cansado') || text.includes('vitalidad') || text.includes('foco')) {
      detectedMood = 'energia';
    } else if (text.includes('planta') || text.includes('remedio') || text.includes('aceite') || text.includes('hierba') || text.includes('botica')) {
      detectedMood = 'botanica';
    } else if (text.includes('cocin') || text.includes('receta') || text.includes('vegan') || text.includes('comida') || text.includes('ferment')) {
      detectedMood = 'cocina';
    }

    triggerOracle(detectedMood);
    setInputText('');
  };

  return (
    <div className="max-w-6xl mx-auto px-4 py-8 md:py-12 bg-grid-pattern relative">
      {/* Immersive glow background */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[350px] h-[350px] rounded-full bg-emerald-glow/5 blur-[120px] pointer-events-none animate-breathe" />

      {/* Header */}
      <div className="mb-10 text-center lg:text-left">
        <h2 className="text-3xl md:text-5xl font-bold tracking-tight text-white flex items-center justify-center lg:justify-start gap-3">
          <BrainCircuit className="w-8 md:w-10 h-8 md:h-10 text-emerald-glow animate-pulse" />
          Tu Oráculo IA
        </h2>
        <p className="mt-2 text-emerald-glow/60 max-w-xl font-light">
          Conocimiento ancestral, tecnología consciente. Cuéntame qué aspecto de tu bienestar deseas transformar hoy.
        </p>
      </div>

      {/* Responsive columns */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start relative z-10">
        
        {/* Left Column: Glowing Bioluminescent Oracle Portrait with 3D Parallax & Active Hologram HUD */}
        <div className="lg:col-span-5 flex flex-col items-center">
          <div 
            ref={cardRef}
            onMouseMove={handleCardMouseMove}
            onMouseLeave={handleCardMouseLeave}
            className="relative w-full max-w-sm aspect-[3/4] rounded-3xl overflow-hidden glass-panel border border-emerald-glow/20 shadow-[0_8px_32px_rgba(0,0,0,0.5)] flex flex-col justify-end p-6 transition-all duration-300 ease-out group/oracleCard cursor-pointer"
            style={{
              '--card-mouse-x': '0',
              '--card-mouse-y': '0',
              transform: 'perspective(1000px) rotateX(calc(var(--card-mouse-y) * -7deg)) rotateY(calc(var(--card-mouse-x) * 7deg))',
              transformStyle: 'preserve-3d'
            } as React.CSSProperties}
          >
            
            <div className="absolute inset-0 overflow-hidden flex items-center justify-center z-0">
              {/* Parent: Handles cursor parallax translation smoothly */}
              <motion.div
                animate={{
                  x: mousePos.x * -18,
                  y: mousePos.y * -18,
                }}
                transition={{
                  type: "spring",
                  stiffness: 90,
                  damping: 20
                }}
                className="relative h-full aspect-square"
              >
                {/* Child: Handles living breathing (idle), vocal bobbing (talking), or rapid jitter (analyzing) */}
                <motion.div
                  animate={
                    isAnalyzing
                      ? {
                          scale: [1.04, 1.07, 1.04],
                          y: [0, -1, 1, -1, 0],
                          rotate: [0, -0.4, 0.4, -0.4, 0],
                        }
                      : isTalking
                      ? {
                          scale: [1.03, 1.06, 1.05, 1.07, 1.03],
                          y: [0, -5, 2, -3, 0],
                          rotate: [0, 1.2, -0.8, 0.5, 0],
                        }
                      : {
                          scale: [1.02, 1.06, 1.02],
                          y: [0, -4, 0],
                          rotate: [0, 0.4, -0.4, 0],
                        }
                  }
                  transition={
                    isAnalyzing
                      ? {
                          scale: { duration: 1.2, repeat: Infinity, ease: "easeInOut" },
                          y: { duration: 0.15, repeat: Infinity, ease: "linear" },
                          rotate: { duration: 0.15, repeat: Infinity, ease: "linear" }
                        }
                      : isTalking
                      ? {
                          duration: 2.5,
                          repeat: Infinity,
                          ease: "easeInOut"
                        }
                      : {
                          duration: 6,
                          repeat: Infinity,
                          ease: "easeInOut"
                        }
                  }
                  className="w-full h-full bg-cover bg-center"
                  style={{ 
                    backgroundImage: "url('/oracle_face.png')",
                  }}
                >
                {/* Face Glowing Markings / Runes (Locked to skin coordinate) */}
                <div className="absolute inset-0 z-10 pointer-events-none">
                  {/* Left Cheek Rune */}
                  <div 
                    className="absolute" 
                    style={{ 
                      left: '33%', 
                      top: '47.5%', 
                      transform: 'translate(-50%, -50%)' 
                    }}
                  >
                    <motion.svg
                      width="18"
                      height="18"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke={holoColor}
                      strokeWidth="1.2"
                      animate={{ opacity: isAnalyzing ? [0.4, 0.95, 0.4] : [0.25, 0.6, 0.25] }}
                      transition={{ duration: isAnalyzing ? 1.2 : 3.5, repeat: Infinity }}
                      style={{ filter: `drop-shadow(0 0 3px ${holoColor})` }}
                    >
                      <path d="M 4,4 L 12,20 L 20,4 M 12,10 L 12,20" />
                    </motion.svg>
                  </div>

                  {/* Right Cheek Rune */}
                  <div 
                    className="absolute" 
                    style={{ 
                      left: '67%', 
                      top: '47.5%', 
                      transform: 'translate(-50%, -50%)' 
                    }}
                  >
                    <motion.svg
                      width="18"
                      height="18"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke={holoColor}
                      strokeWidth="1.2"
                      animate={{ opacity: isAnalyzing ? [0.4, 0.95, 0.4] : [0.25, 0.6, 0.25] }}
                      transition={{ duration: isAnalyzing ? 1.2 : 3.5, repeat: Infinity, delay: 0.2 }}
                      style={{ filter: `drop-shadow(0 0 3px ${holoColor})` }}
                    >
                      <path d="M 20,4 L 12,20 L 4,4 M 12,10 L 12,20" />
                    </motion.svg>
                  </div>

                  {/* Forehead Runic Third Eye (Spiritual connection symbol) */}
                  <div 
                    className="absolute" 
                    style={{ 
                      left: '50%', 
                      top: '28.5%', 
                      transform: 'translate(-50%, -50%)' 
                    }}
                  >
                    <motion.svg 
                      animate={{ 
                        rotate: 360,
                        scale: isAnalyzing ? [0.95, 1.25, 0.95] : [0.9, 1.05, 0.9] 
                      }}
                      transition={{ 
                        rotate: { duration: isAnalyzing ? 3 : 12, repeat: Infinity, ease: 'linear' },
                        scale: { duration: 2.5, repeat: Infinity, ease: 'easeInOut' }
                      }}
                      className="w-4.5 h-4.5"
                      viewBox="0 0 24 24" 
                      fill="none" 
                      stroke={holoColor} 
                      strokeWidth="1.2"
                      style={{ filter: "drop-shadow(0 0 4px " + holoColor + ")" }}
                    >
                      <circle cx="12" cy="12" r="5" strokeDasharray="3, 2" />
                      <path d="M12,2 L12,6 M12,18 L12,22 M2,12 L6,12 M18,12 L22,12" />
                      <circle cx="12" cy="12" r="1.5" fill={holoColor} />
                    </motion.svg>
                  </div>
                </div>

                {/* Interactive Eye & Mouth Overlay (Locked to face image coordinates) */}
                <div className="absolute inset-0 z-20 pointer-events-none">
                  
                  {/* Left Eyelid Gradient Overlay for organic blinking over the real portrait eyes */}
                  <div 
                    className="absolute overflow-hidden rounded-full" 
                    style={{ 
                      left: '41%', 
                      top: '40.2%', 
                      width: '6.8%',
                      height: '3.2%',
                      transform: 'translate(-50%, -50%)' 
                    }}
                  >
                    <motion.div
                      initial={{ height: 0 }}
                      animate={{ height: isBlinking ? '100%' : '0%' }}
                      transition={{ duration: 0.12, ease: "easeInOut" }}
                      className="w-full h-full bg-gradient-to-b from-[#183526] via-[#091b11] to-[#040c08] rounded-full"
                    />
                  </div>

                  {/* Right Eyelid Gradient Overlay for organic blinking over the real portrait eyes */}
                  <div 
                    className="absolute overflow-hidden rounded-full" 
                    style={{ 
                      left: '59%', 
                      top: '40.2%', 
                      width: '6.8%',
                      height: '3.2%',
                      transform: 'translate(-50%, -50%)' 
                    }}
                  >
                    <motion.div
                      initial={{ height: 0 }}
                      animate={{ height: isBlinking ? '100%' : '0%' }}
                      transition={{ duration: 0.12, ease: "easeInOut" }}
                      className="w-full h-full bg-gradient-to-b from-[#183526] via-[#091b11] to-[#040c08] rounded-full"
                    />
                  </div>

                  {/* Left Eye Soft Iris Sparkle Glow tracking the cursor (Disappears when blinking) */}
                  <div 
                    className="absolute" 
                    style={{ 
                      left: '41%', 
                      top: '40.2%', 
                      transform: 'translate(-50%, -50%)' 
                    }}
                  >
                    <motion.div
                      animate={{ 
                        scale: isBlinking ? 0 : (isAnalyzing ? [1, 1.25, 1] : 1),
                        opacity: isBlinking ? 0 : 0.75,
                        x: pupilX,
                        y: pupilY
                      }}
                      transition={{ duration: 0.15 }}
                      style={{
                        boxShadow: `0 0 8px ${holoColor}`,
                        backgroundColor: holoColor
                      }}
                      className="w-1.5 h-1.5 rounded-full filter blur-[0.2px]"
                    />
                  </div>

                  {/* Right Eye Soft Iris Sparkle Glow tracking the cursor (Disappears when blinking) */}
                  <div 
                    className="absolute" 
                    style={{ 
                      left: '59%', 
                      top: '40.2%', 
                      transform: 'translate(-50%, -50%)' 
                    }}
                  >
                    <motion.div
                      animate={{ 
                        scale: isBlinking ? 0 : (isAnalyzing ? [1, 1.25, 1] : 1),
                        opacity: isBlinking ? 0 : 0.75,
                        x: pupilX,
                        y: pupilY
                      }}
                      transition={{ duration: 0.15 }}
                      style={{
                        boxShadow: `0 0 8px ${holoColor}`,
                        backgroundColor: holoColor
                      }}
                      className="w-1.5 h-1.5 rounded-full filter blur-[0.2px]"
                    />
                  </div>

                  {/* Spiritual Voice Ripples emanating from mouth */}
                  {isTalking && (
                    <div
                      className="absolute"
                      style={{
                        left: '50%',
                        top: '59.5%',
                        transform: 'translate(-50%, -50%)'
                      }}
                    >
                      <motion.div
                        animate={{ scale: [1, 2.5], opacity: [0.8, 0] }}
                        transition={{ duration: 1.2, repeat: Infinity, ease: "easeOut" }}
                        className="w-8 h-3 rounded-full border border-emerald-bright/50 origin-center"
                        style={{ filter: "drop-shadow(0 0 3px #34d399)" }}
                      />
                      <motion.div
                        animate={{ scale: [1, 1.8], opacity: [0.6, 0] }}
                        transition={{ duration: 1.2, repeat: Infinity, ease: "easeOut", delay: 0.4 }}
                        className="w-8 h-3 rounded-full border border-amber-glow/40 origin-center"
                        style={{ filter: "drop-shadow(0 0 3px #f59e0b)" }}
                      />
                    </div>
                  )}

                  {/* Talking mouth overlay to simulate talking lips */}
                  <div 
                    className="absolute" 
                    style={{ 
                      left: '50%', 
                      top: '59.5%', 
                      transform: 'translate(-50%, -50%)' 
                    }}
                  >
                    <motion.div
                      animate={isTalking ? {
                        scaleY: [1, 1.8, 0.7, 1.5, 1],
                        scaleX: [1, 0.95, 1.05, 0.98, 1],
                        opacity: [0.75, 0.95, 0.75]
                      } : {
                        scaleY: 1,
                        scaleX: 1,
                        opacity: 0
                      }}
                      transition={{
                        duration: 0.4,
                        repeat: Infinity,
                        ease: "easeInOut"
                      }}
                      style={{
                        width: '18px',
                        height: '5px',
                        backgroundColor: '#1b3f2f',
                        border: `1px solid ${holoColor}`,
                        boxShadow: `0 0 5px ${holoColor}`,
                        borderRadius: '50%'
                      }}
                    />
                  </div>
                </div>
              </motion.div>
            </motion.div>
            </div>

            {/* Glowing filters */}
            <div className="absolute inset-0 bg-gradient-to-t from-[#040a07] via-transparent to-[#040a07]/20 z-0 pointer-events-none" />
            <div className="absolute inset-0 bg-emerald-glow/5 mix-blend-screen pointer-events-none animate-pulse-glow z-0" />

            {/* Particles Canvas (Aura energy) */}
            <canvas 
              ref={canvasRef} 
              className="absolute inset-0 z-0 rounded-3xl pointer-events-none" 
            />

            {/* Active Hologram Grid Scanners & Neural Networks */}
            <div className="absolute inset-0 pointer-events-none z-10 flex items-center justify-center">
              <svg className="w-full h-full p-8" viewBox="0 0 200 260" fill="none" xmlns="http://www.w3.org/2000/svg">
                <defs>
                  <filter id="holo-glow" x="-25%" y="-25%" width="150%" height="150%">
                    <feGaussianBlur stdDeviation="4" result="blur" />
                    <feComposite in="SourceGraphic" in2="blur" operator="over" />
                  </filter>
                </defs>

                {/* Rotating holographic reticles */}
                <motion.g
                  animate={{ rotate: isAnalyzing ? 360 : 45 }}
                  transition={{
                    duration: isAnalyzing ? 2.5 : 18,
                    repeat: Infinity,
                    ease: "linear"
                  }}
                  style={{ transformOrigin: '100px 110px' }}
                >
                  <circle cx="100" cy="110" r="75" stroke={holoColor} strokeWidth="0.8" strokeDasharray="10, 8" opacity="0.4" style={{ filter: "url(#holo-glow)" }} />
                  <circle cx="100" cy="110" r="48" stroke={holoColor} strokeWidth="0.6" strokeDasharray="4, 4" opacity="0.5" />
                </motion.g>

                <motion.g
                  animate={{ rotate: isAnalyzing ? -360 : -45 }}
                  transition={{
                    duration: isAnalyzing ? 3.5 : 24,
                    repeat: Infinity,
                    ease: "linear"
                  }}
                  style={{ transformOrigin: '100px 110px' }}
                >
                  <circle cx="100" cy="110" r="62" stroke={holoColor} strokeWidth="0.5" strokeDasharray="15, 6, 2, 6" opacity="0.35" />
                  <line x1="100" y1="42" x2="100" y2="52" stroke={holoColor} strokeWidth="1.2" opacity="0.6" />
                  <line x1="100" y1="168" x2="100" y2="178" stroke={holoColor} strokeWidth="1.2" opacity="0.6" />
                  <line x1="32" y1="110" x2="42" y2="110" stroke={holoColor} strokeWidth="1.2" opacity="0.6" />
                  <line x1="158" y1="110" x2="168" y2="110" stroke={holoColor} strokeWidth="1.2" opacity="0.6" />
                </motion.g>

                {/* Holographic Micelio connection strands */}
                <g opacity="0.3">
                  <line x1="38" y1="68" x2="100" y2="110" stroke={holoColor} strokeWidth="0.6" strokeDasharray="2, 2" />
                  <line x1="162" y1="78" x2="100" y2="110" stroke={holoColor} strokeWidth="0.6" strokeDasharray="2, 2" />
                  <line x1="58" y1="172" x2="100" y2="110" stroke={holoColor} strokeWidth="0.6" strokeDasharray="2, 2" />
                  <line x1="142" y1="158" x2="100" y2="110" stroke={holoColor} strokeWidth="0.6" strokeDasharray="2, 2" />
                  
                  <circle cx="38" cy="68" r="3.5" fill={holoColor} className="animate-pulse" />
                  <circle cx="162" cy="78" r="3" fill={holoColor} />
                  <circle cx="58" cy="172" r="2.5" fill={holoColor} />
                  <circle cx="142" cy="158" r="3.5" fill={holoColor} className="animate-pulse" />
                </g>

                {/* Floating data runes streams */}
                <g opacity="0.5" className="font-mono text-[7px]" fill={holoColor}>
                  <text x="18" y="55" className="animate-pulse">ᚠ</text>
                  <text x="18" y="78">ᚢ</text>
                  <text x="18" y="101" className="animate-pulse" style={{ animationDelay: '0.5s' }}>ᚦ</text>
                  <text x="18" y="124">ᚩ</text>
                  <text x="18" y="147">ᚱ</text>

                  <text x="172" y="55">ᛉ</text>
                  <text x="172" y="78" className="animate-pulse" style={{ animationDelay: '1s' }}>ᛏ</text>
                  <text x="172" y="101">ᛒ</text>
                  <text x="172" y="124" className="animate-pulse" style={{ animationDelay: '1.5s' }}>ᛖ</text>
                  <text x="172" y="147">ᛗ</text>
                </g>
              </svg>

              {/* Sweeping laser scanner line over face */}
              <div 
                className="absolute top-0 left-0 w-full h-[2px] shadow-[0_0_12px_rgba(52,211,153,0.9)] animate-scanner animate-float" 
                style={{ 
                  backgroundColor: holoColor,
                  animationDuration: isAnalyzing ? '1.5s' : '4.5s',
                  boxShadow: `0 0 12px ${holoColor}`
                }} 
              />
            </div>

            {/* Glowing borders and rings */}
            <div className="absolute top-4 left-4 w-4 h-4 border-t-2 border-l-2 border-emerald-bright/60 z-10" />
            <div className="absolute top-4 right-4 w-4 h-4 border-t-2 border-r-2 border-emerald-bright/60 z-10" />
            <div className="absolute bottom-4 left-4 w-4 h-4 border-b-2 border-l-2 border-emerald-bright/60 z-10" />
            <div className="absolute bottom-4 right-4 w-4 h-4 border-b-2 border-r-2 border-emerald-bright/60 z-10" />

            <div className="relative z-10 text-center bg-forest-deep/80 backdrop-blur-md border border-emerald-glow/15 p-4 rounded-2xl w-full">
              <h4 className="text-xs font-bold uppercase tracking-widest text-amber-glow font-mono flex items-center justify-center gap-1.5">
                <BrainCircuit className="w-3.5 h-3.5 animate-pulse" /> Lectora Alquímica
              </h4>
              <p className="text-[10px] text-emerald-glow/70 mt-1 leading-snug font-light">
                {isTalking ? 'Canalizando sabiduría en tiempo real...' : 'Canalización digital activa a través de los micelios.'}
              </p>
            </div>
          </div>
        </div>

        {/* Right Column: Interaction Form and Readings */}
        <div className="lg:col-span-7 space-y-6">
          
          {/* Custom prompt form */}
          <form onSubmit={handleCustomSubmit} className="p-6 rounded-3xl glass-panel glow-border-emerald">
            <h3 className="text-xs uppercase font-extrabold tracking-widest text-emerald-bright mb-4 flex items-center gap-1.5">
              <Sparkles className="w-4 h-4" /> ¿Qué quieres transformar hoy?
            </h3>
            
            <div className="flex flex-col sm:flex-row gap-4">
              <input
                type="text"
                value={inputText}
                onChange={(e) => setInputText(e.target.value)}
                placeholder="Ej. Me cuesta concentrarme y dormir, busco calma..."
                className="flex-grow bg-forest-deep/60 border border-emerald-glow/15 rounded-2xl px-5 py-4 text-emerald-bright placeholder-emerald-glow/30 focus:outline-none focus:border-emerald-glow/50 transition-colors"
              />
              <button
                type="submit"
                disabled={isAnalyzing || isTalking}
                className="px-8 py-4 rounded-2xl font-bold text-forest-deep bg-gradient-to-r from-emerald-glow to-emerald-bright hover:shadow-[0_0_15px_rgba(16,185,129,0.3)] transition-all shrink-0 cursor-pointer disabled:opacity-50"
              >
                {isAnalyzing ? 'Interpretando...' : 'Hablar con el Oráculo'}
              </button>
            </div>
          </form>

          {/* Quick choices */}
          <div>
            <p className="text-[10px] text-emerald-glow/40 uppercase tracking-widest mb-3 text-center lg:text-left">Sintonizaciones Rápidas</p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {moodSuggestions.map(s => (
                <button
                  key={s.mood}
                  onClick={() => triggerOracle(s.mood)}
                  disabled={isAnalyzing || isTalking}
                  className="p-4 rounded-2xl glass-panel hover:border-amber-glow/30 hover:bg-forest-medium/20 text-left flex items-center gap-3.5 transition-all cursor-pointer group disabled:opacity-50"
                >
                  <span className="text-3xl p-1 rounded-xl bg-forest-deep/50 border border-emerald-glow/10 group-hover:scale-105 transition-transform">{s.icon}</span>
                  <div>
                    <h4 className="text-[10px] font-extrabold uppercase tracking-widest text-emerald-bright">
                      Sintonizar
                    </h4>
                    <p className="text-xs text-emerald-glow/70 mt-0.5 leading-tight group-hover:text-white transition-colors font-light">
                      {s.text}
                    </p>
                  </div>
                </button>
              ))}
            </div>
          </div>

          {/* Oracle output */}
          <AnimatePresence mode="wait">
            {isAnalyzing && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="text-center py-6 text-emerald-glow/60 text-xs font-mono tracking-widest animate-pulse"
              >
                [CONECTANDO CON LA RED DE MICELIOS... INTERPRETANDO SÍNTOMAS]
              </motion.div>
            )}

            {oracleAnswer && !isAnalyzing && (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                className="p-8 rounded-3xl glass-panel-glow border-amber-glow/20 relative overflow-hidden"
              >
                <div className="absolute -bottom-6 -right-6 text-9xl text-amber-glow/5 select-none font-serif">
                  ⚗️
                </div>

                <h3 className="text-sm uppercase tracking-widest font-bold text-amber-glow flex items-center gap-2 mb-3">
                  <Compass className="w-4.5 h-4.5" /> Lectura Alquímica
                </h3>
                
                <p className="text-emerald-glow/95 leading-relaxed font-light text-sm md:text-base italic min-h-[60px]">
                  &ldquo;{displayedMessage}&rdquo;
                  {isTalking && <span className="inline-block w-1.5 h-4.5 bg-emerald-bright ml-1 animate-pulse" />}
                </p>

                {oracleAnswer.recommendations.length > 0 && !isTalking && (
                  <motion.div 
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ duration: 0.5 }}
                    className="mt-8 pt-6 border-t border-emerald-glow/10"
                  >
                    <h4 className="text-[10px] uppercase tracking-widest font-bold text-emerald-bright mb-4">
                      Sendas de Transformación Recomendadas:
                    </h4>
                    <div className="flex flex-col sm:flex-row gap-3">
                      {oracleAnswer.recommendations.map((rec, idx) => (
                        <button
                          key={idx}
                          onClick={() => onNavigate(rec.viewId)}
                          className="flex-grow p-4 rounded-2xl bg-forest-deep/60 border border-emerald-glow/10 hover:border-emerald-glow/30 flex items-center justify-between text-left hover:bg-forest-medium/20 transition-all cursor-pointer group"
                        >
                          <span className="flex items-center gap-2.5 text-xs text-white">
                            <span className="text-xl">{rec.icon}</span>
                            {rec.label}
                          </span>
                          <ArrowRight className="w-4 h-4 text-emerald-bright group-hover:translate-x-1 transition-transform" />
                        </button>
                      ))}
                    </div>
                  </motion.div>
                )}
              </motion.div>
            )}
          </AnimatePresence>
        </div>

      </div>
    </div>
  );
}
