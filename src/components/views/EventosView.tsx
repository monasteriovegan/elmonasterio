'use client';

import React, { useState } from 'react';
import { motion as m, AnimatePresence } from 'framer-motion';
import { Calendar, MapPin, Clock, User, Sparkles, Flame, Compass, ChevronRight } from 'lucide-react';
import confetti from 'canvas-confetti';

interface EventItem {
  id: string;
  day: string;
  month: string;
  title: string;
  type: string;
  location: string;
  host: string;
  hostAvatar: string; // text representation or initial
  description: string;
  time: string;
  spotsLeft: number;
}

export default function EventosView() {
  const [activeCategory, setActiveCategory] = useState('Todos');
  const [confirmedEvents, setConfirmedEvents] = useState<Record<string, boolean>>({});
  const [selectedEventId, setSelectedEventId] = useState<string>('1');

  const categories = ['Todos', 'Ceremonias', 'Talleres', 'Retiros', 'Festivales'];

  const events: EventItem[] = [
    {
      id: '1',
      day: '25',
      month: 'JUN',
      title: 'Ceremonia de Cacao Luna Nueva',
      type: 'Ceremonias',
      location: 'Domo Meditación (Virtual)',
      host: 'Mateo Cacao',
      hostAvatar: 'MC',
      time: '18:00 - 20:30',
      description: 'Conexión pránica profunda con los latidos del corazón, abriendo canales de amor y sanación con cacao ceremonial.',
      spotsLeft: 14,
    },
    {
      id: '2',
      day: '02',
      month: 'JUL',
      title: 'Meditación Colectiva del Fuego',
      type: 'Ceremonias',
      location: 'Santuario del Fuego (Presencial)',
      host: 'Santuario del Fuego',
      hostAvatar: 'SF',
      time: '20:00 - 22:00',
      description: 'Una inmersión rítmica de tambores chamánicos, danza pránica y meditación guiada alrededor del fuego ancestral.',
      spotsLeft: 8,
    },
    {
      id: '3',
      day: '14',
      month: 'JUL',
      title: 'Taller de Alquimia Herbal Práctica',
      type: 'Talleres',
      location: 'Domo Alquimia (Híbrido)',
      host: 'Elena Rostova',
      hostAvatar: 'ER',
      time: '16:00 - 19:00',
      description: 'Aprende a formular y destilar extractos espagíricos y tinturas madre adaptógenas para balance biológico.',
      spotsLeft: 22,
    },
    {
      id: '4',
      day: '28',
      month: 'AGO',
      title: 'Retiro Consciente del Valle del Elqui',
      type: 'Retiros',
      location: 'Monasterio Elqui (Presencial)',
      host: 'Comunidad Monasterio',
      hostAvatar: 'CM',
      time: '3 Días de Inmersión',
      description: 'Desintoxicación celular integral, alimentación alcalina viva, yoga astral y observación de constelaciones en silencio.',
      spotsLeft: 5,
    },
  ];

  const handleRSVP = (ev: EventItem, e: React.MouseEvent) => {
    e.stopPropagation();
    if (confirmedEvents[ev.id]) return;

    confetti({
      particleCount: 100,
      spread: 70,
      origin: { y: 0.6 },
      colors: ['#34d399', '#fbbf24', '#059669']
    });

    setConfirmedEvents(prev => ({ ...prev, [ev.id]: true }));
  };

  const filteredEvents = activeCategory === 'Todos' 
    ? events 
    : events.filter(e => e.type === activeCategory);

  const selectedEvent = events.find(e => e.id === selectedEventId) || events[0];

  return (
    <div className="max-w-6xl mx-auto px-4 py-4 md:py-8">
      {/* Container holding full-bleed background & layouts */}
      <div className="relative w-full min-h-[640px] rounded-3xl overflow-hidden border border-emerald-glow/20 bg-[#020704] shadow-[0_24px_60px_rgba(0,0,0,0.8)] flex flex-col justify-between">
        
        {/* Full-bleed events_bg.png image backdrop */}
        <div 
          className="absolute inset-0 bg-cover bg-center bg-no-repeat pointer-events-none select-none z-0"
          style={{ backgroundImage: "url('/eventos_bg.png')" }}
        />
        {/* Soft magical dark overlays */}
        <div className="absolute inset-0 bg-gradient-to-r from-[#020704]/90 via-[#020704]/60 to-[#020704]/90 z-0" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#020704] via-transparent to-[#020704]/30 z-0" />

        {/* Top Header & Category Pills Bar */}
        <div className="relative z-10 p-6 md:p-8 flex flex-col md:flex-row justify-between items-start md:items-center gap-4 border-b border-emerald-glow/10 bg-forest-deep/30 backdrop-blur-sm">
          <div>
            <span className="text-[9px] uppercase tracking-[0.25em] font-mono text-emerald-bright font-bold flex items-center gap-1.5">
              <Sparkles className="w-3.5 h-3.5 animate-pulse text-amber-glow" /> Encuentros Comunitarios
            </span>
            <h2 className="text-xl md:text-2xl font-extrabold text-white tracking-widest uppercase font-serif mt-1">
              Eventos Sagrados
            </h2>
          </div>

          {/* Category Pills (Glassmorphic Spanish labels) */}
          <div className="flex flex-wrap gap-2">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => {
                  setActiveCategory(cat);
                  // Auto-select first in category
                  const first = events.find(e => cat === 'Todos' || e.type === cat);
                  if (first) setSelectedEventId(first.id);
                }}
                className={`px-4 py-2 rounded-xl text-[10px] uppercase font-bold tracking-widest transition-all cursor-pointer ${
                  activeCategory === cat
                    ? 'bg-emerald-glow text-forest-deep shadow-[0_0_12px_rgba(16,185,129,0.35)] border border-emerald-bright'
                    : 'bg-forest-deep/60 text-emerald-glow/70 border border-emerald-glow/15 hover:border-emerald-glow/40 hover:text-white'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* Mid Content Section: Left Bonfire Sacred Geometry & Right Event Feed list */}
        <div className="relative z-10 flex-grow grid grid-cols-1 lg:grid-cols-12 gap-6 p-6 md:p-8 items-stretch">
          
          {/* Left Side: Campaign area campfire with rotating hologram mandala overlay */}
          <div className="lg:col-span-5 flex flex-col justify-between relative min-h-[300px] lg:min-h-auto rounded-2xl border border-emerald-glow/10 bg-forest-deep/20 backdrop-blur-md p-6 overflow-hidden">
            
            {/* The campfire area glow overlay */}
            <div className="absolute -left-10 -bottom-10 w-44 h-44 rounded-full bg-amber-glow/10 filter blur-[50px] animate-pulse" />
            <div className="absolute right-10 top-10 w-36 h-36 rounded-full bg-emerald-glow/5 filter blur-[60px]" />

            {/* Glowing Sacred Geometry Mandala rotating at the bottom-left */}
            <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 lg:translate-x-0 lg:translate-y-0 lg:left-6 lg:bottom-6 lg:top-auto w-36 h-36 opacity-75">
              <m.svg
                animate={{ rotate: 360 }}
                transition={{ duration: 25, repeat: Infinity, ease: 'linear' }}
                className="w-full h-full text-amber-glow overflow-visible drop-shadow-[0_0_15px_rgba(245,158,11,0.55)]"
                viewBox="0 0 100 100"
                fill="none"
                stroke="currentColor"
                strokeWidth="0.8"
              >
                {/* Seed of life rings */}
                <circle cx="50" cy="50" r="15" />
                <circle cx="50" cy="35" r="15" />
                <circle cx="50" cy="65" r="15" />
                <circle cx="35" cy="50" r="15" />
                <circle cx="65" cy="50" r="15" />
                <circle cx="39.4" cy="39.4" r="15" />
                <circle cx="60.6" cy="39.4" r="15" />
                <circle cx="39.4" cy="60.6" r="15" />
                <circle cx="60.6" cy="60.6" r="15" />
                {/* Outer star and concentric guides */}
                <circle cx="50" cy="50" r="30" strokeDasharray="4, 3" className="text-emerald-bright/50" />
                <circle cx="50" cy="50" r="42" strokeWidth="0.5" />
                <polygon points="50,8 86.4,71 13.6,71" strokeWidth="0.4" className="text-emerald-bright/40" />
                <polygon points="50,92 13.6,29 86.4,29" strokeWidth="0.4" className="text-emerald-bright/40" />
              </m.svg>
            </div>

            {/* Context Title & Description */}
            <div className="relative z-10">
              <span className="text-[8px] font-mono uppercase tracking-[0.3em] text-amber-glow font-bold bg-amber-glow/10 px-2 py-0.5 rounded-md border border-amber-glow/20">
                Frecuencia Vibracional Activa
              </span>
              <h3 className="text-sm font-bold text-white font-serif mt-3">
                Unión Física y Digital
              </h3>
              <p className="text-[10px] text-emerald-glow/70 mt-2 leading-relaxed font-light">
                Cada evento en Monasterio enlaza transmisiones virtuales fluidas con celebraciones vivas en nuestros domos geodésicos terrestres. Sintonízate con los ciclos solares y lunares para sanar colectivamente.
              </p>
            </div>

            {/* Quick Active Event Overview Box */}
            <div className="relative z-10 mt-16 p-4 rounded-xl bg-forest-deep/60 border border-emerald-glow/10 backdrop-blur-md">
              <h4 className="text-[10px] font-bold text-white font-mono uppercase flex items-center gap-1.5">
                <Flame className="w-3.5 h-3.5 text-amber-glow animate-pulse" /> Sintonización Actual
              </h4>
              <p className="text-[10px] text-emerald-glow/85 mt-1 leading-snug font-light">
                {selectedEvent.title} - {selectedEvent.time}
              </p>
              <div className="mt-3 flex justify-between items-center text-[9px] font-bold text-emerald-bright uppercase font-mono">
                <span>Cupos: {selectedEvent.spotsLeft} Libres</span>
                <span>Frecuencia: {selectedEvent.type}</span>
              </div>
            </div>

          </div>

          {/* Right Side: Feed of Events list (Translucent Glassmorphic Scrollable Panel) */}
          <div className="lg:col-span-7 flex flex-col justify-start space-y-3 max-h-[440px] overflow-y-auto pr-2 custom-scrollbar">
            <AnimatePresence mode="popLayout">
              {filteredEvents.map((ev) => {
                const isSelected = selectedEventId === ev.id;
                const isConfirmed = confirmedEvents[ev.id];

                return (
                  <m.div
                    key={ev.id}
                    layoutId={`event-card-${ev.id}`}
                    onClick={() => setSelectedEventId(ev.id)}
                    className={`p-4 rounded-2xl cursor-pointer transition-all duration-300 border text-left relative overflow-hidden group flex flex-col md:flex-row justify-between items-start md:items-center gap-4 ${
                      isSelected
                        ? 'bg-forest-medium/40 border-emerald-bright/50 shadow-[0_8px_24px_rgba(5,150,105,0.15)]'
                        : 'bg-forest-deep/80 border-emerald-glow/10 hover:border-emerald-glow/30 hover:bg-forest-medium/20'
                    }`}
                  >
                    {/* Left Date / Presenter Avatar / Main text Block */}
                    <div className="flex items-start gap-4">
                      {/* Date Badge */}
                      <div className="flex flex-col items-center p-2.5 px-3.5 rounded-xl bg-amber-glow/10 border border-amber-glow/20 text-amber-glow font-mono shrink-0">
                        <span className="text-xs font-bold leading-none">{ev.day}</span>
                        <span className="text-[8px] font-light leading-none mt-1 uppercase">{ev.month}</span>
                      </div>

                      {/* Presenter Avatar with glowing gradient circle frames */}
                      <div className="w-10 h-10 rounded-full bg-gradient-to-br from-emerald-bright to-amber-glow p-[1.5px] shrink-0 shadow-md">
                        <div className="w-full h-full rounded-full bg-[#020704] flex items-center justify-center text-[10px] font-bold text-white uppercase">
                          {ev.hostAvatar}
                        </div>
                      </div>

                      {/* Info Text */}
                      <div>
                        <span className="text-[8px] uppercase font-bold tracking-widest text-emerald-bright font-mono">
                          {ev.type} • {ev.time}
                        </span>
                        <h3 className="text-xs md:text-sm font-bold text-white group-hover:text-emerald-bright transition-colors mt-0.5 leading-snug">
                          {ev.title}
                        </h3>
                        <p className="text-[10px] text-emerald-glow/60 font-light mt-1 leading-snug line-clamp-2">
                          {ev.description}
                        </p>
                        <div className="flex items-center gap-3 mt-2 text-[9px] text-emerald-glow/40 font-mono">
                          <span className="flex items-center gap-1"><MapPin className="w-3 h-3 text-emerald-bright/60" /> {ev.location}</span>
                          <span className="flex items-center gap-1"><User className="w-3 h-3 text-amber-glow/60" /> {ev.host}</span>
                        </div>
                      </div>
                    </div>

                    {/* Right Confirmation Button / State */}
                    <div className="shrink-0 w-full md:w-auto pt-2 md:pt-0 border-t md:border-t-0 border-emerald-glow/5 flex justify-end">
                      {isConfirmed ? (
                        <span className="px-4 py-2 rounded-xl text-[9px] uppercase tracking-widest font-bold text-emerald-bright bg-emerald-glow/15 border border-emerald-glow/25 text-center flex items-center gap-1.5 font-mono">
                          Registrado ✓
                        </span>
                      ) : (
                        <button
                          onClick={(e) => handleRSVP(ev, e)}
                          className="px-4 py-2 rounded-xl text-[9px] uppercase tracking-widest font-extrabold text-forest-deep bg-gradient-to-r from-emerald-glow to-emerald-bright hover:shadow-[0_0_12px_rgba(52,211,153,0.35)] transition-all cursor-pointer font-mono"
                        >
                          Reservar
                        </button>
                      )}
                    </div>

                  </m.div>
                );
              })}
            </AnimatePresence>
          </div>

        </div>

        {/* Footer Ambient Info */}
        <div className="relative z-10 p-4 border-t border-emerald-glow/10 bg-forest-deep/40 text-center text-[8px] uppercase tracking-[0.3em] text-emerald-glow/30 font-mono">
          [ Calendario Sincronizado en Tiempo Real • Frecuencia 432Hz • Domos Conectados ]
        </div>

      </div>
    </div>
  );
}
