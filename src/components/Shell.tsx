'use client';

import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Home, Compass, ShoppingBag, FlaskConical, GraduationCap,
  Flame, UsersRound, Calendar, BrainCircuit, HeartHandshake,
  Volume2, VolumeX, Menu, X, Leaf, Users, Search, Bell
} from 'lucide-react';

// Import all views
import HomeView from './views/HomeView';
import PlazaCentralView from './views/PlazaCentralView';
import MercadoVivoView from './views/MercadoVivoView';
import BoticaVivaView from './views/BoticaVivaView';
import AcademiaView from './views/AcademiaView';
import RitualesView from './views/RitualesView';
import ComunidadView from './views/ComunidadView';
import EventosView from './views/EventosView';
import OraculoView from './views/OraculoView';
import MembresiasView from './views/MembresiasView';
import EcosistemaView from './views/EcosistemaView';
import CanamoView from './views/CanamoView';

// Living overlays
import ElvenFairies from './ElvenFairies';
import VinesOverlay from './VinesOverlay';

interface Portal {
  id: string;
  name: string;
  icon: React.ComponentType<{ className?: string }>;
  component: React.ReactNode;
}

export default function Shell() {
  const [activeView, setActiveView] = useState<string>('inicio');
  const [isAudioPlaying, setIsAudioPlaying] = useState<boolean>(false);
  const [isMenuOpen, setIsMenuOpen] = useState<boolean>(false);

  // Global Guide Agent Widget states
  const [isGuideOpen, setIsGuideOpen] = useState<boolean>(false);
  const [globalMousePos, setGlobalMousePos] = useState({ x: 0, y: 0 });
  const [isMiniBlinking, setIsMiniBlinking] = useState<boolean>(false);
  const [miniIdleGaze, setMiniIdleGaze] = useState({ x: 0, y: 0 });

  // Mini idle gaze controller
  useEffect(() => {
    const interval = setInterval(() => {
      // 45% chance to perform a mini saccadic look shift
      if (Math.random() < 0.45) {
        const angle = Math.random() * Math.PI * 2;
        const radius = Math.random() * 0.8 + 0.2;
        setMiniIdleGaze({
          x: Math.cos(angle) * radius,
          y: Math.sin(angle) * radius
        });
        setTimeout(() => {
          setMiniIdleGaze({ x: 0, y: 0 });
        }, 700 + Math.random() * 600);
      }
    }, 3200);
    return () => clearInterval(interval);
  }, []);
  
  // Audio synthesis nodes
  const audioContextRef = useRef<AudioContext | null>(null);
  const gainNodeRef = useRef<GainNode | null>(null);
  const osc1Ref = useRef<OscillatorNode | null>(null);
  const osc2Ref = useRef<OscillatorNode | null>(null);

  const sidebarRef = useRef<HTMLDivElement | null>(null);

  // Global mouse position tracking for the guide agent
  useEffect(() => {
    const handleGlobalMouseMove = (e: MouseEvent) => {
      const x = (e.clientX - window.innerWidth / 2) / (window.innerWidth / 2);
      const y = (e.clientY - window.innerHeight / 2) / (window.innerHeight / 2);
      setGlobalMousePos({ x, y });
    };
    window.addEventListener('mousemove', handleGlobalMouseMove);
    return () => window.removeEventListener('mousemove', handleGlobalMouseMove);
  }, []);

  // Mini blinking timer for the guide agent
  useEffect(() => {
    let timeoutId: NodeJS.Timeout;
    const triggerMiniBlink = () => {
      setIsMiniBlinking(true);
      setTimeout(() => {
        setIsMiniBlinking(false);
      }, 140);
      const nextDelay = Math.random() * 3500 + 2000;
      timeoutId = setTimeout(triggerMiniBlink, nextDelay);
    };
    timeoutId = setTimeout(triggerMiniBlink, 2500);
    return () => clearTimeout(timeoutId);
  }, []);

  const handleSidebarMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const sb = sidebarRef.current;
    if (!sb) return;
    const rect = sb.getBoundingClientRect();
    const x = e.clientX - rect.left - rect.width / 2;
    const y = e.clientY - rect.top - rect.height / 2;
    
    // Max rotation in degrees for a clean 3D holographic depth look
    const maxRotX = -3.5; 
    const maxRotY = 4.5;  
    
    const rotX = (y / (rect.height / 2)) * maxRotX;
    const rotY = (x / (rect.width / 2)) * maxRotY;
    
    sb.style.setProperty('--sb-rot-x', `${rotX}deg`);
    sb.style.setProperty('--sb-rot-y', `${rotY}deg`);
    sb.style.setProperty('--sb-trans-x', `${(x / (rect.width / 2)) * 3.5}px`);
    sb.style.setProperty('--sb-trans-y', `${(y / (rect.height / 2)) * 3.5}px`);
  };

  const handleSidebarMouseLeave = () => {
    const sb = sidebarRef.current;
    if (!sb) return;
    sb.style.setProperty('--sb-rot-x', '0deg');
    sb.style.setProperty('--sb-rot-y', '0deg');
    sb.style.setProperty('--sb-trans-x', '0px');
    sb.style.setProperty('--sb-trans-y', '0px');
  };

  // Helper for mapping portals to custom fonts
  const getPortalFontClass = (id: string) => {
    switch (id) {
      case 'inicio': return 'font-philosopher';
      case 'ecosistema': return 'font-macondo';
      case 'mercado': return 'font-almendra';
      case 'academia': return 'font-cinzel-dec';
      case 'comunidad': return 'font-uncial';
      case 'eventos': return 'font-medieval';
      case 'oraculo': return 'font-cinzel-dec';
      case 'botica': return 'font-almendra';
      case 'canamo': return 'font-macondo';
      default: return 'font-philosopher';
    }
  };

  // Helper for generating custom organic SVGs behind the links
  const getPortalDecorationSvg = (id: string, isActive: boolean) => {
    switch (id) {
      case 'inicio':
        return (
          <svg className={`absolute right-2 top-0 h-full w-20 pointer-events-none transition-all duration-300 ${
            isActive ? 'text-emerald-bright/35 scale-105' : 'text-emerald-bright/8 group-hover:text-emerald-bright/25 group-hover:scale-105'
          }`} viewBox="0 0 100 50" fill="none" stroke="currentColor" strokeWidth="0.8">
            <path d="M 90,42 C 80,45 60,35 50,42 C 40,49 20,40 10,46 M 50,42 C 55,25 45,15 60,8 M 50,42 C 45,30 35,28 30,20" />
            <path d="M 60,8 C 65,5 68,10 63,12 Z M 30,20 C 27,18 25,23 28,24 Z" fill="currentColor" />
          </svg>
        );
      case 'ecosistema':
        return (
          <svg className={`absolute right-2 top-0 h-full w-24 pointer-events-none transition-all duration-300 ${
            isActive ? 'text-emerald-bright/35 scale-105' : 'text-emerald-bright/8 group-hover:text-emerald-bright/25 group-hover:scale-105'
          }`} viewBox="0 0 120 50" fill="none" stroke="currentColor" strokeWidth="0.8">
            <path d="M 10,25 Q 40,5 70,35 T 110,20" strokeWidth="1" />
            <path d="M 40,15 C 37,10 45,12 43,18 Z M 70,35 C 75,38 72,43 68,40 Z M 90,23 C 94,19 98,24 93,26 Z" fill="currentColor" />
          </svg>
        );
      case 'mercado':
        return (
          <svg className={`absolute right-3 bottom-0 h-10 w-16 pointer-events-none transition-all duration-300 ${
            isActive ? 'text-amber-glow/40 scale-105' : 'text-amber-glow/8 group-hover:text-amber-glow/25 group-hover:scale-105'
          }`} viewBox="0 0 80 50" fill="none" stroke="currentColor" strokeWidth="1.0">
            <path d="M 28,48 Q 30,32 33,34 Q 36,36 35,48 M 22,34 Q 31,18 40,34 Z" fill="currentColor" fillOpacity={isActive ? "0.15" : "0.06"} />
            <path d="M 22,34 Q 31,18 40,34 Z" />
            <circle cx="28" cy="25" r="0.8" fill="currentColor" />
            <circle cx="34" cy="27" r="0.6" fill="currentColor" />
            
            <path d="M 50,48 Q 48,39 47,40 Q 46,41 45,48 M 39,40 Q 46,28 53,40 Z" fill="currentColor" fillOpacity={isActive ? "0.15" : "0.06"} />
            <path d="M 39,40 Q 46,28 53,40 Z" />
          </svg>
        );
      case 'academia':
        return (
          <svg className={`absolute right-2 top-1 h-10 w-20 pointer-events-none transition-all duration-300 ${
            isActive ? 'text-emerald-bright/35 scale-105' : 'text-emerald-bright/8 group-hover:text-emerald-bright/25 group-hover:scale-105'
          }`} viewBox="0 0 100 50" fill="none" stroke="currentColor" strokeWidth="0.8">
            <path d="M 85,25 C 70,25 50,15 35,28 C 25,38 15,22 5,30" />
            <path d="M 35,28 C 42,24 40,16 48,18 C 55,20 54,28 62,26 C 68,28 65,34 58,34 C 52,36 50,42 42,38 Z" fill="currentColor" fillOpacity={isActive ? "0.1" : "0.04"} />
            <path d="M 35,28 C 42,24 40,16 48,18 C 55,20 54,28 62,26 C 68,28 65,34 58,34 C 52,36 50,42 42,38 Z" />
          </svg>
        );
      case 'comunidad':
        return (
          <svg className={`absolute right-2 bottom-1 h-8 w-20 pointer-events-none transition-all duration-300 ${
            isActive ? 'text-emerald-bright/35 scale-105' : 'text-emerald-bright/8 group-hover:text-emerald-bright/22 group-hover:scale-105'
          }`} viewBox="0 0 100 40" fill="none" stroke="currentColor" strokeWidth="0.8">
            <path d="M 10,32 Q 30,22 50,32 T 90,32" />
            <path d="M 15,35 Q 35,28 55,35 T 85,35" />
            <path d="M 30,27 Q 35,17 40,27" />
          </svg>
        );
      case 'eventos':
        return (
          <svg className={`absolute right-4 top-1 h-10 w-16 pointer-events-none transition-all duration-300 ${
            isActive ? 'text-amber-glow/35 scale-105' : 'text-amber-glow/8 group-hover:text-amber-glow/22 group-hover:scale-105'
          }`} viewBox="0 0 80 50" fill="none" stroke="currentColor" strokeWidth="0.8">
            <path d="M 25,10 L 27,15 L 32,15 L 28,18 L 30,23 L 25,20 L 20,23 L 22,18 L 18,15 L 23,15 Z" fill="currentColor" className="animate-pulse" />
            <circle cx="50" cy="28" r="1.0" fill="currentColor" className="animate-pulse" />
            <circle cx="62" cy="15" r="0.6" fill="currentColor" />
            <circle cx="15" cy="35" r="0.8" fill="currentColor" />
          </svg>
        );
      case 'oraculo':
        return (
          <svg className={`absolute right-2 top-0 h-full w-24 pointer-events-none transition-all duration-300 ${
            isActive ? 'text-emerald-bright/35 scale-105' : 'text-emerald-bright/8 group-hover:text-emerald-bright/25 group-hover:scale-105'
          }`} viewBox="0 0 120 50" fill="none" stroke="currentColor" strokeWidth="0.6">
            <path d="M 95,25 L 75,15 L 45,15 L 35,28 L 15,28" />
            <path d="M 75,15 L 65,35 L 50,35" />
            <circle cx="95" cy="25" r="2.0" fill="currentColor" />
            <circle cx="50" cy="35" r="1.0" fill="currentColor" />
            <circle cx="15" cy="28" r="1.0" fill="currentColor" />
          </svg>
        );
      case 'botica':
        return (
          <svg className={`absolute right-3 top-0 h-full w-20 pointer-events-none transition-all duration-300 ${
            isActive ? 'text-emerald-bright/30 scale-105' : 'text-emerald-bright/8 group-hover:text-emerald-bright/22 group-hover:scale-105'
          }`} viewBox="0 0 100 50" fill="none" stroke="currentColor" strokeWidth="0.8">
            <path d="M 80,42 C 80,30 65,20 60,10 C 55,20 40,30 40,42 C 40,48 45,48 60,48 C 75,48 80,48 80,42 Z" fill="currentColor" fillOpacity={isActive ? "0.1" : "0.03"} />
            <path d="M 80,42 C 80,30 65,20 60,10 C 55,20 40,30 40,42 C 40,48 45,48 60,48 C 75,48 80,48 80,42 Z" />
            <path d="M 60,25 C 60,35 60,35 60,45" />
            <circle cx="60" cy="32" r="0.6" fill="currentColor" />
          </svg>
        );
      case 'canamo':
        return (
          <svg className={`absolute right-2 top-0 h-full w-20 pointer-events-none transition-all duration-300 ${
            isActive ? 'text-emerald-bright/35 scale-105' : 'text-emerald-bright/8 group-hover:text-emerald-bright/25 group-hover:scale-105'
          }`} viewBox="0 0 100 50" fill="none" stroke="currentColor" strokeWidth="0.6">
            <path d="M 50,45 L 50,12 M 50,12 C 48,15 45,28 50,45 M 50,25 Q 26,18 50,45 M 50,25 Q 74,18 50,45 M 50,34 Q 33,38 50,45 M 50,34 Q 67,38 50,45" />
          </svg>
        );
      default:
        return null;
    }
  };

  // Helper for generating Oracle Guide messages
  const getGuideText = (viewId: string) => {
    switch (viewId) {
      case 'inicio':
        return 'Saludos, buscador. Monasterio es un oasis digital para tu evolución. Te sugiero sintonizar tu energía en el Oráculo IA o explorar el mapa interconectado en el Ecosistema.';
      case 'ecosistema':
        return 'El micelio de nuestro ecosistema conecta cada templo de Monasterio. Explora las tarjetas 3D para navegar hacia la Botica, el Mercado o los Rituales activos.';
      case 'mercado':
        return 'Contemplas el Mercado Vivo. Aquí reunimos alimentos conscientes, adaptógenos y cosmética vegetal pura. Cada producto nutre tu vibración celular.';
      case 'academia':
        return 'Cultivar saberes es el primer paso de la alquimia interior. En la Academia encontrarás cursos de respiración consciente, nutrición viva y cultivo.';
      case 'comunidad':
        return 'La fuerza del micelio reside en su conexión. Aquí compartimos testimonios, experiencias de vida y nos integramos como una tribu unificada.';
      case 'eventos':
        return 'Sintoniza con los ciclos terrestres. Consulta nuestro calendario de ceremonias de cacao, respiración grupal y retiros bajo la influencia lunar.';
      case 'oraculo':
        return 'Canalizo mi sabiduría ancestral a través de redes neuronales conscientes. Escribe en mi caja de texto sobre tus síntomas o lo que deseas transmutar hoy.';
      case 'botica':
        return 'Entraste a la Botica Alquímica. Analiza las moléculas naturales de nuestros elixires. Puedes pulsar el matraz interactivo para iniciar la extracción.';
      case 'canamo':
        return 'El Cáñamo es la planta de la soberanía. Explora su estructura molecular en tiempo real y descubre su poder regenerativo para la Tierra y tu cuerpo.';
      case 'membresias':
        return 'Únete formalmente al Monasterio. Nuestras membresías apoyan la reforestación, el desarrollo de terapias vegetales y te otorgan acceso a talleres exclusivos.';
      case 'plaza':
        return 'La Plaza Central es el espacio de encuentro en tiempo real. Aquí conversamos y tejemos redes de nutrición conscientes.';
      case 'rituales':
        return 'Sincroniza tus latidos. Te sugiero iniciar el Ritual de Respiración consciente y respirar al ritmo del mandala holográfico sagrado.';
      default:
        return 'Confía en el fluir del bosque. Cada sección contiene medicina y sabiduría. ¿Hacia dónde te guía tu intuición hoy?';
    }
  };

  // List of all portals in Monasterio
  const portals: Portal[] = [
    { id: 'inicio', name: 'Inicio', icon: Home, component: <HomeView onNavigate={(id) => setActiveView(id)} /> },
    { id: 'ecosistema', name: 'Ecosistema', icon: Compass, component: <EcosistemaView onNavigate={(id) => setActiveView(id)} /> },
    { id: 'mercado', name: 'Marketplace', icon: ShoppingBag, component: <MercadoVivoView /> },
    { id: 'academia', name: 'Academia', icon: GraduationCap, component: <AcademiaView /> },
    { id: 'comunidad', name: 'Comunidad', icon: UsersRound, component: <ComunidadView /> },
    { id: 'eventos', name: 'Eventos', icon: Calendar, component: <EventosView /> },
    { id: 'oraculo', name: 'Oráculo IA', icon: BrainCircuit, component: <OraculoView onNavigate={(id) => setActiveView(id)} /> },
    { id: 'botica', name: 'Botica Viva', icon: FlaskConical, component: <BoticaVivaView /> },
    { id: 'canamo', name: 'Cáñamo', icon: Leaf, component: <CanamoView /> },
    { id: 'membresias', name: 'Membresías', icon: HeartHandshake, component: <MembresiasView /> },
    { id: 'plaza', name: 'Plaza Central', icon: Users, component: <PlazaCentralView /> },
    { id: 'rituales', name: 'Rituales', icon: Flame, component: <RitualesView /> },
  ];

  // Portals shown in the primary sidebar
  const sidebarPortals = [
    { id: 'inicio', name: 'Inicio', icon: Home },
    { id: 'ecosistema', name: 'Ecosistema', icon: Compass },
    { id: 'mercado', name: 'Marketplace', icon: ShoppingBag },
    { id: 'academia', name: 'Academia', icon: GraduationCap },
    { id: 'comunidad', name: 'Comunidad', icon: UsersRound },
    { id: 'eventos', name: 'Eventos', icon: Calendar },
    { id: 'oraculo', name: 'Oráculo IA', icon: BrainCircuit },
    { id: 'botica', name: 'Botica Viva', icon: FlaskConical },
    { id: 'canamo', name: 'Cáñamo', icon: Leaf },
  ];

  const stopAmbience = () => {
    if (gainNodeRef.current && audioContextRef.current) {
      try {
        const ctx = audioContextRef.current;
        gainNodeRef.current.gain.linearRampToValueAtTime(0, ctx.currentTime + 0.5);
        setTimeout(() => {
          osc1Ref.current?.stop();
          osc2Ref.current?.stop();
          ctx.close();
          audioContextRef.current = null;
        }, 550);
      } catch {
        // Ignored
      }
    }
    setIsAudioPlaying(false);
  };

  const startAmbience = () => {
    try {
      const AudioCtx = window.AudioContext || (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
      if (!AudioCtx) return;

      const ctx = new AudioCtx();
      audioContextRef.current = ctx;

      // Soft ambient low synthesizer drone (simulating wind/trees)
      const osc1 = ctx.createOscillator();
      const osc2 = ctx.createOscillator();
      const filter = ctx.createBiquadFilter();
      const gainNode = ctx.createGain();

      osc1.type = 'sine';
      osc1.frequency.setValueAtTime(90, ctx.currentTime); // Low G pad
      
      osc2.type = 'triangle';
      osc2.frequency.setValueAtTime(90.5, ctx.currentTime); // Microdetuning for chorusing

      filter.type = 'lowpass';
      filter.frequency.setValueAtTime(250, ctx.currentTime);

      gainNode.gain.setValueAtTime(0.0, ctx.currentTime);
      gainNode.gain.linearRampToValueAtTime(0.015, ctx.currentTime + 2); // Slow ramp to avoid clicks

      osc1.connect(filter);
      osc2.connect(filter);
      filter.connect(gainNode);
      gainNode.connect(ctx.destination);

      osc1.start();
      osc2.start();

      osc1Ref.current = osc1;
      osc2Ref.current = osc2;
      gainNodeRef.current = gainNode;
      setIsAudioPlaying(true);
    } catch (err) {
      console.error('Failed to play synthesized audio:', err);
    }
  };

  // Clean audio on unmount
  useEffect(() => {
    return () => {
      stopAmbience();
    };
  }, []);

  const toggleAudio = () => {
    if (isAudioPlaying) {
      stopAmbience();
    } else {
      startAmbience();
    }
  };

  const currentPortal = portals.find(p => p.id === activeView) || portals[0];

  return (
    <div className="min-h-screen flex bg-[#020704] text-[#ecfdf5] relative overflow-hidden select-none">
      {/* Living Forest Background (Interactive Canvas Fairies & SVG Vines) */}
      <ElvenFairies />
      <VinesOverlay />

      {/* Decorative moving mist layers - Solarpunk Atmosphere */}
      <div className="absolute top-0 inset-x-0 h-[600px] bg-gradient-to-b from-emerald-glow/5 via-transparent to-transparent pointer-events-none mix-blend-screen z-0" />
      <div className="absolute -top-40 -left-40 w-96 h-96 rounded-full bg-emerald-glow/5 filter blur-[100px] animate-mist pointer-events-none z-0" />
      <div className="absolute -bottom-40 -right-40 w-[500px] h-[500px] rounded-full bg-amber-glow/5 filter blur-[150px] animate-mist pointer-events-none z-0" />

      {/* Left Sidebar for Desktop (Fills exactly Screen 1 style with 3D Parallax Tilt) */}
      <aside 
        ref={sidebarRef}
        onMouseMove={handleSidebarMouseMove}
        onMouseLeave={handleSidebarMouseLeave}
        className="hidden lg:flex w-72 flex-col justify-between shrink-0 bg-[#020704]/90 backdrop-blur-2xl border-r border-[#10b981]/15 p-6 z-30 relative min-h-screen transition-all duration-300 ease-out"
        style={{
          transform: "perspective(1000px) rotateX(var(--sb-rot-x, 0deg)) rotateY(var(--sb-rot-y, 0deg)) translate3d(var(--sb-trans-x, 0px), var(--sb-trans-y, 0px), 0)"
        } as React.CSSProperties}
      >
        
        {/* Decorative magic vine growing along the sidebar left edge */}
        <svg className="absolute left-0 top-0 bottom-0 w-12 text-[#34d399]/15 pointer-events-none h-full z-0" viewBox="0 0 50 800" preserveAspectRatio="none" fill="none" stroke="currentColor" strokeWidth="1.5">
          <path d="M 0,0 C 25,100 10,200 35,300 C 15,400 30,500 12,600 C 28,700 8,750 0,800" />
          {/* Pulsing leaves along the vine */}
          <path d="M 15 80 C 22 75, 25 85, 20 90 Z" fill="currentColor" className="text-emerald-bright animate-pulse" />
          <path d="M 23 240 C 30 235, 33 245, 28 250 Z" fill="currentColor" className="text-amber-glow animate-pulse [animation-delay:1.5s]" />
          <path d="M 18 420 C 25 415, 28 425, 23 430 Z" fill="currentColor" className="text-emerald-bright animate-pulse [animation-delay:0.5s]" />
          <path d="M 22 590 C 29 585, 32 595, 27 600 Z" fill="currentColor" className="text-amber-glow animate-pulse [animation-delay:2s]" />
          <path d="M 12 710 C 19 705, 22 715, 17 720 Z" fill="currentColor" className="text-emerald-bright animate-pulse [animation-delay:1s]" />
        </svg>

        <div className="relative z-10 flex flex-col h-full justify-between">
          <div>
            {/* Logo Header */}
            <div 
              className="flex items-center gap-3 mb-10 cursor-pointer group" 
              onClick={() => setActiveView('inicio')}
            >
              {/* Sacred Geometry Emblem in Gold */}
              <div className="relative">
                <svg className="w-10 h-10 text-amber-glow drop-shadow-[0_0_10px_rgba(245,158,11,0.4)] transition-transform duration-500 group-hover:scale-105 group-hover:rotate-[30deg]" viewBox="0 0 100 100" fill="none" stroke="currentColor" strokeWidth="1.8">
                  <polygon points="50,5 93,30 93,80 50,95 7,80 7,30" />
                  <circle cx="50" cy="50" r="30" />
                  <circle cx="50" cy="50" r="15" />
                  <line x1="50" y1="5" x2="50" y2="95" />
                  <line x1="7" y1="30" x2="93" y2="80" />
                  <line x1="7" y1="80" x2="93" y2="30" />
                </svg>
                {/* Micro organic leaf sprout on logo emblem */}
                <svg className="w-3.5 h-3.5 text-emerald-bright absolute -top-1.5 -right-1.5 opacity-80 animate-bounce" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M12,2 C15,7 21,12 21,12 C21,12 15,13 12,22 C9,13 3,12 3,12 C3,12 9,7 12,2 Z" />
                </svg>
              </div>

              <div className="flex flex-col">
                <span className="text-sm font-extrabold tracking-[0.25em] text-white uppercase font-serif transition-colors duration-300 group-hover:text-glow-emerald">
                  Monasterio
                </span>
                <span className="text-[9px] font-bold tracking-[0.4em] text-amber-glow/85 uppercase font-mono mt-0.5 group-hover:translate-x-1 transition-transform">
                  Vegan
                </span>
              </div>
            </div>

            {/* Navigation Links list with Mystical Typography and Background SVG decorations */}
            <nav className="space-y-2">
              {sidebarPortals.map(portal => {
                const Icon = portal.icon;
                const isActive = activeView === portal.id;
                const fontClass = getPortalFontClass(portal.id);

                return (
                  <button
                    key={portal.id}
                    onClick={() => setActiveView(portal.id)}
                    className={`w-full flex items-center justify-between px-4 py-3.5 rounded-xl text-xs uppercase tracking-widest font-semibold transition-all duration-300 cursor-pointer relative overflow-hidden group ${
                      isActive
                        ? 'text-emerald-bright bg-forest-medium/35 border-l-2 border-emerald-bright shadow-[0_0_12px_rgba(16,185,129,0.15)] text-glow-emerald'
                        : 'text-emerald-glow/55 hover:text-emerald-bright hover:bg-forest-medium/10'
                    }`}
                  >
                    {/* Organic Branch / Fungus Background SVG Decoration */}
                    {getPortalDecorationSvg(portal.id, isActive)}

                    {/* Glowing active creeper outline frame */}
                    {isActive && (
                      <svg className="absolute inset-0 w-full h-full text-emerald-bright/20 pointer-events-none rounded-xl" viewBox="0 0 240 44" preserveAspectRatio="none" fill="none" stroke="currentColor" strokeWidth="1">
                        <path d="M 2,22 C 20,4 220,4 238,22 C 220,40 20,40 2,22 Z" strokeDasharray="3, 3" className="animate-pulse" />
                        <path d="M 35,5 C 38,2 42,7 39,9 Z" fill="currentColor" />
                        <path d="M 195,39 C 192,42 188,37 191,35 Z" fill="currentColor" />
                      </svg>
                    )}

                    {/* Left icon & text block with perfect alignment */}
                    <div className="flex items-center gap-3.5 relative z-10 pointer-events-none">
                      <div className="w-5 h-5 flex items-center justify-center relative shrink-0">
                        {/* Sprouting leaf on hover */}
                        <svg className="w-3.5 h-3.5 text-emerald-bright/80 transition-all duration-500 scale-0 group-hover:scale-110 group-hover:rotate-12 absolute -left-2.5 -top-2.5 opacity-0 group-hover:opacity-100" viewBox="0 0 24 24" fill="currentColor">
                          <path d="M2,22 C8,18 12,14 14,8 C12,8 9,10 7,13 C5,15 4,18 2,22 Z" />
                          <path d="M14,8 C16,4 20,2 22,2 C20,6 18,10 14,8 Z" />
                        </svg>
                        
                        <Icon className={`w-4 h-4 transition-transform group-hover:scale-110 group-hover:-translate-y-0.5 ${
                          isActive ? 'text-emerald-bright filter drop-shadow-[0_0_5px_rgba(16,185,129,0.7)]' : 'text-emerald-glow/45 group-hover:text-emerald-bright'
                        }`} />
                      </div>

                      {/* Text span with custom mystical font */}
                      <span className={`transition-all duration-300 flex items-center gap-1.5 group-hover:translate-x-1.5 ${fontClass} ${
                        isActive ? 'text-emerald-bright font-bold' : 'group-hover:text-white'
                      }`}>
                        {portal.name}
                        {/* Tiny organic sprout leaf next to the text */}
                        <svg className="w-3 h-3 text-emerald-bright/40 group-hover:text-emerald-bright group-hover:rotate-12 transition-all duration-300" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                          <path d="M11 20A7 7 0 0 1 9.8 6.1C15.5 5 17 4.48 19 2c1 2 2 3.5 1 9.8a7 7 0 0 1-9 8.2Z" />
                          <path d="M9 22v-4" />
                        </svg>
                      </span>
                    </div>

                    {/* Golden Runic Leaf active indicator on the right */}
                    {isActive && (
                      <motion.svg 
                        className="w-4.5 h-4.5 text-amber-glow drop-shadow-[0_0_8px_rgba(245,158,11,0.7)] relative z-10 pointer-events-none" 
                        viewBox="0 0 24 24" 
                        fill="currentColor"
                        animate={{ scale: [1, 1.15, 1], rotate: [0, 5, -5, 0] }}
                        transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                      >
                        <path d="M12,2 C15,7 21,12 21,12 C21,12 15,13 12,22 C9,13 3,12 3,12 C3,12 9,7 12,2 Z" />
                        <circle cx="12" cy="12" r="2.5" fill="#020704" />
                        <circle cx="12" cy="12" r="1" fill="#f59e0b" />
                      </motion.svg>
                    )}
                  </button>
                );
              })}
            </nav>
          </div>

          {/* Bottom Join & Footer */}
          <div className="space-y-4 pt-6 border-t border-emerald-glow/10">
            <button
              onClick={() => setActiveView('membresias')}
              className="w-full py-3.5 rounded-xl font-extrabold text-[10px] uppercase tracking-widest text-emerald-bright border border-emerald-glow/20 bg-forest-medium/10 hover:bg-emerald-glow/20 hover:border-emerald-glow/40 transition-all duration-300 cursor-pointer text-center relative overflow-hidden group font-philosopher"
            >
              <span className="relative z-10">Únete al Movimiento</span>
              <div className="absolute inset-0 w-full h-full bg-gradient-to-r from-emerald-glow/0 via-emerald-glow/10 to-emerald-glow/0 -translate-x-full group-hover:translate-x-full transition-transform duration-1000" />
            </button>
            
            <div className="flex items-center gap-2 text-[9px] uppercase tracking-widest text-emerald-glow/40 font-mono pl-2">
              <Leaf className="w-3.5 h-3.5 text-emerald-bright animate-spin-slow" />
              <span>Somos Naturaleza</span>
            </div>
          </div>
        </div>
      </aside>

      {/* Main View Container */}
      <div className="flex-grow flex flex-col min-h-screen relative z-10 w-full overflow-y-auto">
        {/* Transparent Header for top-right search/avatar widgets */}
        <header className="w-full py-4 px-6 md:px-12 flex justify-between items-center z-20 relative">
          {/* Left spacer/mobile drawer toggle */}
          <div className="flex items-center gap-4 lg:hidden">
            <button
              onClick={() => setIsMenuOpen(true)}
              className="p-2.5 rounded-full bg-forest-medium/20 text-emerald-glow/65 border border-emerald-glow/20 hover:text-emerald-bright hover:border-emerald-glow/40 cursor-pointer"
            >
              <Menu className="w-4.5 h-4.5" />
            </button>
            <div className="flex items-center gap-2 cursor-pointer" onClick={() => setActiveView('inicio')}>
              <span className="text-sm font-bold tracking-widest uppercase text-white font-serif">
                Monasterio
              </span>
            </div>
          </div>

          {/* Right Header Widgets: Search, Bell, User Circle, Synth Audio */}
          <div className="flex items-center gap-4 ml-auto">
            {/* Ambient Synth Controller */}
            <button
              onClick={toggleAudio}
              className={`p-2.5 rounded-full border transition-all cursor-pointer ${
                isAudioPlaying
                  ? 'bg-emerald-glow text-forest-deep border-emerald-glow shadow-[0_0_15px_rgba(16,185,129,0.3)]'
                  : 'bg-forest-medium/20 text-emerald-glow/65 border-emerald-glow/20 hover:text-emerald-bright hover:border-emerald-glow/40'
              }`}
              title="Toggle Ambient Drone"
            >
              {isAudioPlaying ? <Volume2 className="w-4 h-4" /> : <VolumeX className="w-4 h-4" />}
            </button>

            {/* Search Button */}
            <button className="p-2.5 rounded-full bg-forest-medium/20 text-emerald-glow/65 border border-emerald-glow/20 hover:text-emerald-bright hover:border-emerald-glow/40 cursor-pointer">
              <Search className="w-4 h-4" />
            </button>

            {/* Notification Bell */}
            <button className="p-2.5 rounded-full bg-forest-medium/20 text-emerald-glow/65 border border-emerald-glow/20 hover:text-emerald-bright hover:border-emerald-glow/40 cursor-pointer">
              <Bell className="w-4 h-4" />
            </button>

            {/* User Profile Avatar Circle */}
            <div className="w-9 h-9 rounded-full bg-forest-medium border border-emerald-glow/20 flex items-center justify-center text-xs font-bold text-emerald-bright overflow-hidden">
              <span className="p-2">👤</span>
            </div>
          </div>
        </header>

        {/* Page Inner Content */}
        <main className="flex-grow w-full max-w-7xl mx-auto px-4 py-4 md:px-6 relative z-10">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeView}
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              transition={{ duration: 0.45, ease: 'easeOut' }}
              className="w-full"
            >
              {currentPortal.component}
            </motion.div>
          </AnimatePresence>
        </main>
      </div>

      {/* Global Interactive Guide Widget (Oracle Mini-avatar circular button with cursor tracking & contextual parchment) */}
      <div className="fixed bottom-6 right-6 z-40 flex flex-col items-end pointer-events-none">
        <AnimatePresence>
          {isGuideOpen && (
            <motion.div
              initial={{ opacity: 0, scale: 0.8, y: 15 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.8, y: 15 }}
              className="mb-3 w-72 p-5 rounded-2xl glass-panel-glow border-emerald-glow/30 shadow-[0_8px_32px_rgba(0,0,0,0.6)] relative text-xs text-emerald-bright font-light leading-relaxed pointer-events-auto"
            >
              {/* Decorative speech pointer arrow */}
              <div className="absolute -bottom-2 right-6 w-4 h-4 bg-[#0e2b1b] border-r border-b border-emerald-glow/30 rotate-45" />
              
              <h4 className="font-mono text-[9px] uppercase tracking-widest text-amber-glow font-bold mb-1.5 flex items-center gap-1.5">
                <BrainCircuit className="w-3.5 h-3.5 animate-pulse" /> Guía del Monasterio:
              </h4>
              
              <p className="italic text-emerald-glow/90">&ldquo;{getGuideText(activeView)}&rdquo;</p>
              
              <button 
                onClick={() => { setActiveView('oraculo'); setIsGuideOpen(false); }}
                className="mt-3 w-full py-2 rounded-lg bg-emerald-glow/20 border border-emerald-glow/30 text-[9px] font-bold uppercase tracking-wider text-white hover:bg-emerald-glow/40 transition-colors cursor-pointer text-center block"
              >
                Preguntar al Oráculo IA
              </button>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Floating Mini circular guide button */}
        <button
          onClick={() => setIsGuideOpen(!isGuideOpen)}
          className="w-14 h-14 rounded-full border-2 border-emerald-glow/45 bg-[#020704] shadow-[0_4px_20px_rgba(0,0,0,0.4)] hover:shadow-[0_0_20px_rgba(52,211,153,0.5)] transition-all duration-300 relative overflow-hidden flex items-center justify-center cursor-pointer group pointer-events-auto shrink-0"
        >
          {/* Avatar face image shifting slightly relative to global mouse coordinates */}
          <motion.div
            animate={{ scale: [1.02, 1.07, 1.02] }}
            transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
            className="absolute inset-0 bg-cover bg-center"
            style={{ 
              backgroundImage: "url('/oracle_face.png')",
              transform: `translate3d(${globalMousePos.x * -2.5}px, ${globalMousePos.y * -2.5}px, 0) scale(1.15)`
            }}
          >
            {/* Miniature interactive eye-tracking pupils and eyelids nested inside face image */}
            <div className="absolute inset-0 z-10 pointer-events-none">
              
              {/* Left Eyelid Gradient Overlay */}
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
                  animate={{ height: isMiniBlinking ? '100%' : '0%' }}
                  transition={{ duration: 0.12, ease: "easeInOut" }}
                  className="w-full h-full bg-gradient-to-b from-[#183526] via-[#091b11] to-[#040c08] rounded-full"
                />
              </div>

              {/* Right Eyelid Gradient Overlay */}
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
                  animate={{ height: isMiniBlinking ? '100%' : '0%' }}
                  transition={{ duration: 0.12, ease: "easeInOut" }}
                  className="w-full h-full bg-gradient-to-b from-[#183526] via-[#091b11] to-[#040c08] rounded-full"
                />
              </div>

              {/* Left Eye Pupil */}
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
                    scale: isMiniBlinking ? 0 : 1.1,
                    opacity: isMiniBlinking ? 0 : 0.8,
                    x: globalMousePos.x * 0.4 + miniIdleGaze.x * 0.3,
                    y: globalMousePos.y * 0.3 + miniIdleGaze.y * 0.2
                  }}
                  transition={{ duration: 0.12 }}
                  className="w-0.8 h-0.8 bg-emerald-bright rounded-full origin-center"
                  style={{ boxShadow: '0 0 2px #34d399' }}
                />
              </div>

              {/* Right Eye Pupil */}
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
                    scale: isMiniBlinking ? 0 : 1.1,
                    opacity: isMiniBlinking ? 0 : 0.8,
                    x: globalMousePos.x * 0.4 + miniIdleGaze.x * 0.3,
                    y: globalMousePos.y * 0.3 + miniIdleGaze.y * 0.2
                  }}
                  transition={{ duration: 0.12 }}
                  className="w-0.8 h-0.8 bg-emerald-bright rounded-full origin-center"
                  style={{ boxShadow: '0 0 2px #34d399' }}
                />
              </div>
            </div>
          </motion.div>

          {/* Green aura glow filter */}
          <div className="absolute inset-0 bg-emerald-glow/5 group-hover:bg-emerald-glow/15 transition-colors z-20" />
          <div className="absolute inset-0 border border-emerald-bright/20 rounded-full animate-pulse-glow z-20" />
        </button>
      </div>

      {/* Immersive Mobile Menu Drawer */}
      <AnimatePresence>
        {isMenuOpen && (
          <div className="fixed inset-0 z-50 flex items-center justify-start lg:hidden">
            {/* Dark blur backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsMenuOpen(false)}
              className="absolute inset-0 bg-[#040a07]/90 backdrop-blur-md"
            />

            {/* Sidebar drawer content */}
            <motion.div
              initial={{ x: '-100%' }}
              animate={{ x: 0 }}
              exit={{ x: '-100%' }}
              transition={{ type: 'spring', damping: 30, stiffness: 200 }}
              className="relative w-80 h-full bg-[#050e0a] border-r border-emerald-glow/10 p-6 flex flex-col justify-between z-10 overflow-y-auto"
            >
              <button
                onClick={() => setIsMenuOpen(false)}
                className="absolute top-4 right-4 p-2 rounded-full hover:bg-forest-medium/50 text-emerald-glow/60 hover:text-emerald-bright transition-colors cursor-pointer"
              >
                <X className="w-6 h-6" />
              </button>

              <div>
                <div className="flex items-center gap-3 mb-10 cursor-pointer" onClick={() => { setActiveView('inicio'); setIsMenuOpen(false); }}>
                  <svg className="w-8 h-8 text-amber-glow" viewBox="0 0 100 100" fill="none" stroke="currentColor" strokeWidth="1.8">
                    <polygon points="50,5 93,30 93,80 50,95 7,80 7,30" />
                    <circle cx="50" cy="50" r="30" />
                  </svg>
                  <span className="text-base font-extrabold tracking-widest uppercase text-white font-serif">
                    Monasterio
                  </span>
                </div>

                <nav className="space-y-2">
                  {sidebarPortals.map((portal) => {
                    const Icon = portal.icon;
                    const isActive = activeView === portal.id;
                    const fontClass = getPortalFontClass(portal.id);

                    return (
                      <button
                        key={portal.id}
                        onClick={() => {
                          setActiveView(portal.id);
                          setIsMenuOpen(false);
                        }}
                        className={`w-full flex items-center justify-between px-4 py-3 rounded-xl text-xs uppercase tracking-widest font-semibold transition-all cursor-pointer relative overflow-hidden group ${
                          isActive
                            ? 'text-emerald-bright bg-forest-medium/35 border-l-2 border-emerald-bright text-glow-emerald shadow-[0_0_10px_rgba(16,185,129,0.15)]'
                            : 'text-emerald-glow/55 hover:text-emerald-bright hover:bg-forest-medium/10'
                        }`}
                      >
                        {/* Organic Branch / Fungus Background SVG Decoration */}
                        {getPortalDecorationSvg(portal.id, isActive)}

                        {/* Perfect Alignment Icon & Text container */}
                        <div className="flex items-center gap-3.5 relative z-10 pointer-events-none">
                          <div className="w-5 h-5 flex items-center justify-center relative shrink-0">
                            {/* Sprout icon on hover */}
                            <svg className="w-3.5 h-3.5 text-emerald-bright/80 transition-all duration-500 scale-0 group-hover:scale-110 group-hover:rotate-12 absolute -left-2.5 -top-2.5 opacity-0 group-hover:opacity-100" viewBox="0 0 24 24" fill="currentColor">
                              <path d="M2,22 C8,18 12,14 14,8 C12,8 9,10 7,13 C5,15 4,18 2,22 Z" />
                              <path d="M14,8 C16,4 20,2 22,2 C20,6 18,10 14,8 Z" />
                            </svg>

                            <Icon className={`w-4 h-4 transition-transform group-hover:scale-105 ${
                              isActive ? 'text-emerald-bright' : 'text-emerald-glow/45'
                            }`} />
                          </div>

                          {/* Safe Menu text with sprout and custom font */}
                          <span className={`transition-all duration-300 flex items-center gap-1.5 group-hover:translate-x-1.5 ${fontClass} ${
                            isActive ? 'text-emerald-bright font-bold' : 'group-hover:text-white'
                          }`}>
                            {portal.name}
                            <svg className="w-3 h-3 text-emerald-bright/40 group-hover:text-emerald-bright group-hover:rotate-12 transition-all duration-300" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                              <path d="M11 20A7 7 0 0 1 9.8 6.1C15.5 5 17 4.48 19 2c1 2 2 3.5 1 9.8a7 7 0 0 1-9 8.2Z" />
                              <path d="M9 22v-4" />
                            </svg>
                          </span>
                        </div>

                        {/* Active leaf indicator */}
                        {isActive && (
                          <motion.svg 
                            className="w-4 h-4 text-amber-glow drop-shadow-[0_0_8px_rgba(245,158,11,0.7)] relative z-10 pointer-events-none" 
                            viewBox="0 0 24 24" 
                            fill="currentColor"
                            animate={{ scale: [1, 1.15, 1] }}
                            transition={{ duration: 4, repeat: Infinity }}
                          >
                            <path d="M12,2 C15,7 21,12 21,12 C21,12 15,13 12,22 C9,13 3,12 3,12 C3,12 9,7 12,2 Z" />
                          </motion.svg>
                        )}
                      </button>
                    );
                  })}
                </nav>
              </div>

              <div className="space-y-4 pt-6 border-t border-emerald-glow/10">
                <button
                  onClick={() => {
                    setActiveView('membresias');
                    setIsMenuOpen(false);
                  }}
                  className="w-full py-3.5 rounded-xl font-extrabold text-[10px] uppercase tracking-widest text-emerald-bright border border-emerald-glow/20 bg-forest-medium/10 hover:bg-emerald-glow/20 cursor-pointer text-center font-philosopher"
                >
                  Únete al Movimiento
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}
