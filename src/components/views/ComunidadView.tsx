'use client';

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { UsersRound, Sparkles, Send, HeartHandshake, ArrowRight, Globe, Leaf, Flame, ShieldAlert, Heart } from 'lucide-react';
import confetti from 'canvas-confetti';

interface ActivityItem {
  id: string;
  author: string;
  avatar: string;
  role: string;
  action: string;
  time: string;
  likes: number;
}

interface ProjectItem {
  id: string;
  title: string;
  desc: string;
  progress: number;
  funds: string;
  guardians: number;
  status: 'active' | 'completed' | 'paused';
}

export default function ComunidadView() {
  const [activities, setActivities] = useState<ActivityItem[]>([
    { id: '1', author: 'Luz Verde', avatar: '🥗', role: 'Alquimista Verde', action: 'Compartió una receta de quinoa y brotes fermentados en la Botica.', time: 'hace 2 min', likes: 14 },
    { id: '2', author: 'EcoCreador', avatar: '🏡', role: 'Domo Constructor', action: 'Publicó avances sobre la cubierta superior en el grupo Alquimia.', time: 'hace 5 min', likes: 27 },
    { id: '3', author: 'Alquimista', avatar: '🧘', role: 'Guía de Rituales', action: 'Meditando en la naturaleza. Sintonía grupal activa.', time: 'hace 15 min', likes: 19 },
    { id: '4', author: 'Sembrar Futuro', avatar: '🌱', role: 'Permacultor', action: 'Nuevo evento creado en el banco de semillas compartido.', time: 'hace 1 hora', likes: 38 },
  ]);

  const [projects, setProjects] = useState<ProjectItem[]>([
    { id: 'p1', title: 'Domo Alquímico 4', desc: 'Bioconstrucción con bambú y barro pránico para talleres prácticos.', progress: 84, funds: '42.5 / 50 ETH', guardians: 86, status: 'active' },
    { id: 'p2', title: 'Reforestación Valle Sur', desc: 'Siembra de 2,000 robles nativos y arbustos fitorremediadores.', progress: 45, funds: '18.0 / 40 ETH', guardians: 142, status: 'active' },
    { id: 'p3', title: 'Banco de Semillas Nativas', desc: 'Preservación de germoplasma libre de patentes corporativas.', progress: 100, funds: '15.0 / 15 ETH', guardians: 210, status: 'completed' },
  ]);

  const [newComment, setNewComment] = useState('');
  const [isTribuMember, setIsTribuMember] = useState(false);

  const handleJoin = () => {
    setIsTribuMember(true);
    confetti({
      particleCount: 150,
      spread: 80,
      origin: { y: 0.6 },
      colors: ['#34d399', '#fbbf24', '#f59e0b']
    });
  };

  const handlePostComment = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newComment.trim()) return;

    const newItem: ActivityItem = {
      id: Date.now().toString(),
      author: 'Tú (Guardián)',
      avatar: '🌱',
      role: 'Soberanía Activa',
      action: newComment,
      time: 'justo ahora',
      likes: 0
    };

    setActivities([newItem, ...activities]);
    setNewComment('');
  };

  const handleLike = (id: string) => {
    setActivities(prev => prev.map(act => {
      if (act.id === id) {
        return { ...act, likes: act.likes + 1 };
      }
      return act;
    }));
  };

  return (
    <div className="max-w-6xl mx-auto px-4 py-4 md:py-8 space-y-6">
      
      {/* 1. Main Comunidad Global Landscape Panel (Collage Mockup layout matching) */}
      <div className="relative w-full rounded-3xl overflow-hidden border border-emerald-glow/20 bg-[#020704] shadow-[0_24px_60px_rgba(0,0,0,0.85)] flex flex-col items-stretch">
        
        {/* Clean forest background accent inside the main container */}
        <div 
          className="absolute inset-0 bg-cover bg-center bg-no-repeat opacity-10 pointer-events-none select-none z-0"
          style={{ backgroundImage: "url('/templo_bg.png')" }}
        />

        {/* The split landscape block: Left (comunidad_group.png) & Right (Chat Feed) */}
        <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 items-stretch min-h-[420px]">
          
          {/* LEFT 60%: High-quality group photo (comunidad_group.png) with glass overlay */}
          <div className="lg:col-span-7 relative flex flex-col justify-between p-6 md:p-8 min-h-[300px] lg:min-h-auto overflow-hidden group">
            
            {/* The community group image itself */}
            <div 
              className="absolute inset-0 bg-cover bg-center bg-no-repeat transition-transform duration-1000 group-hover:scale-[1.01]"
              style={{ backgroundImage: "url('/comunidad_group.png')" }}
            />
            {/* Subtle elegant elven gold border vignette */}
            <div className="absolute inset-0 bg-gradient-to-t from-[#020704] via-[#020704]/40 to-[#020704]/20 z-0" />
            <div className="absolute inset-0 bg-gradient-to-r from-transparent to-[#020704]/90 z-0 hidden lg:block" />

            {/* Glowing Tag */}
            <div className="relative z-10 self-start">
              <span className="text-[8px] font-mono uppercase tracking-[0.25em] text-amber-glow font-bold bg-amber-glow/15 px-2.5 py-1 rounded-md border border-amber-glow/25">
                Red de Micelio Activo
              </span>
            </div>

            {/* Main Content */}
            <div className="relative z-10 max-w-md mt-16 space-y-3">
              <h2 className="text-2xl md:text-3xl font-extrabold text-white tracking-widest uppercase font-serif drop-shadow-[0_2px_4px_rgba(0,0,0,0.8)]">
                Comunidad Global
              </h2>
              <p className="text-[11px] md:text-xs text-emerald-glow/85 leading-relaxed font-light drop-shadow-[0_1px_2px_rgba(0,0,0,0.8)]">
                Conecta, comparte y crece junto a personas que vibran como tú. Un canal abierto para unificar nuestros latidos, cultivar soberanía alimentaria y coordinar proyectos en las ecoaldeas.
              </p>
            </div>

            {/* CTA button: Únete a la comunidad */}
            <div className="relative z-10 mt-6 self-start">
              {isTribuMember ? (
                <div className="px-5 py-3 rounded-xl bg-emerald-glow/10 border border-emerald-bright/30 flex items-center gap-2 backdrop-blur-md">
                  <span className="w-2 h-2 rounded-full bg-emerald-bright animate-ping" />
                  <span className="text-[9px] font-mono font-bold uppercase tracking-widest text-emerald-bright">
                    Sintonización Establecida
                  </span>
                </div>
              ) : (
                <button
                  onClick={handleJoin}
                  className="px-6 py-3.5 rounded-xl text-[9px] font-extrabold uppercase tracking-widest text-forest-deep bg-gradient-to-r from-emerald-glow to-emerald-bright hover:shadow-[0_0_15px_rgba(52,211,153,0.35)] transition-all cursor-pointer flex items-center gap-2 group font-mono"
                >
                  <HeartHandshake className="w-4.5 h-4.5" /> Únete a la Comunidad
                </button>
              )}
            </div>

          </div>

          {/* RIGHT 40%: Glassmorphic Chat Feed (Canales de la Ecoaldea) */}
          <div className="lg:col-span-5 p-6 md:p-8 flex flex-col justify-between border-t lg:border-t-0 lg:border-l border-emerald-glow/15 bg-forest-deep/60 backdrop-blur-md">
            <div>
              <h3 className="text-[10px] font-bold uppercase tracking-widest text-emerald-bright font-mono flex items-center gap-1.5 border-b border-emerald-glow/10 pb-3 mb-4">
                <span className="w-2 h-2 rounded-full bg-emerald-bright animate-pulse" />
                Canales de la Ecoaldea
              </h3>

              {/* Chat Messages */}
              <div className="space-y-4 max-h-[260px] overflow-y-auto pr-1 custom-scrollbar">
                {activities.map((act) => (
                  <div key={act.id} className="flex gap-3 items-start text-[10px] group/msg">
                    <span className="text-2xl p-1 bg-forest-deep/80 rounded-xl border border-emerald-glow/10 shrink-0">
                      {act.avatar}
                    </span>
                    <div className="flex-grow">
                      <div className="flex justify-between items-center">
                        <span className="font-bold text-white font-serif">{act.author}</span>
                        <span className="text-[8px] text-emerald-glow/40 font-mono">{act.time}</span>
                      </div>
                      <span className="text-[7.5px] text-amber-glow/85 uppercase tracking-widest font-mono font-bold block">
                        {act.role}
                      </span>
                      <p className="text-emerald-glow/80 font-light leading-relaxed mt-1">
                        {act.action}
                      </p>
                      <button 
                        onClick={() => handleLike(act.id)}
                        className="mt-1 flex items-center gap-1 text-[8.5px] text-emerald-glow/50 hover:text-amber-glow transition-colors cursor-pointer"
                      >
                        <Heart className="w-2.5 h-2.5" /> {act.likes}
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Input Form */}
            <form onSubmit={handlePostComment} className="flex gap-2 items-center pt-3 border-t border-emerald-glow/10 mt-4">
              <input
                type="text"
                value={newComment}
                onChange={(e) => setNewComment(e.target.value)}
                placeholder="Añadir sintonización al micelio..."
                className="flex-grow bg-forest-deep border border-emerald-glow/15 rounded-xl px-4 py-3 text-[9px] text-emerald-bright placeholder-emerald-glow/20 focus:outline-none focus:border-emerald-glow/40 transition-colors font-light"
              />
              <button
                type="submit"
                className="p-3 rounded-xl bg-forest-medium/40 border border-emerald-glow/10 text-emerald-bright hover:bg-emerald-glow hover:text-forest-deep transition-all cursor-pointer shrink-0"
              >
                <Send className="w-3.5 h-3.5" />
              </button>
            </form>
          </div>

        </div>

        {/* BOTTOM ROW: The 4 Statistics Indicators with Glowing borders */}
        <div className="border-t border-emerald-glow/15 bg-forest-deep/90 grid grid-cols-2 md:grid-cols-4 items-center divide-y md:divide-y-0 md:divide-x divide-emerald-glow/10">
          {[
            { value: '+25K', label: 'Miembros Activos' },
            { value: '+1.2K', label: 'Eventos Realizados' },
            { value: '+500', label: 'Creadores' },
            { value: '+120', label: 'Países Conectados' }
          ].map((stat, idx) => (
            <div key={idx} className="p-4 text-center">
              <p className="text-lg md:text-xl font-extrabold text-white font-mono drop-shadow-[0_0_8px_rgba(245,158,11,0.25)]">
                {stat.value}
              </p>
              <p className="text-[7.5px] uppercase tracking-widest text-emerald-glow/55 mt-0.5 font-mono">
                {stat.label}
              </p>
            </div>
          ))}
        </div>

      </div>

      {/* 2. Secondary Section: Mycelium Projects & Frequency Stats (Split layout below) */}
      <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-stretch">
        
        {/* Projects list */}
        <div className="md:col-span-8 p-6 rounded-3xl glass-panel glow-border-emerald flex flex-col justify-between">
          <div>
            <h3 className="text-[10px] font-bold uppercase tracking-widest text-emerald-bright font-mono flex items-center gap-1.5 border-b border-emerald-glow/10 pb-3 mb-4">
              <Leaf className="w-3.5 h-3.5 text-emerald-bright animate-spin-slow" />
              Proyectos Colectivos y Alquimia
            </h3>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              {projects.map((proj) => (
                <div key={proj.id} className="p-4 bg-forest-deep/60 border border-emerald-glow/5 rounded-2xl flex flex-col justify-between space-y-3">
                  <div>
                    <div className="flex justify-between items-start">
                      <h4 className="text-xs font-bold text-white font-serif">{proj.title}</h4>
                      <span className={`text-[7px] font-mono font-bold uppercase px-2 py-0.5 rounded-full border shrink-0 ${
                        proj.status === 'completed' 
                          ? 'bg-emerald-glow/10 border-emerald-bright/35 text-emerald-bright' 
                          : 'bg-amber-glow/10 border-amber-bright/35 text-amber-bright'
                      }`}>
                        {proj.status === 'completed' ? 'Sellar' : 'Activo'}
                      </span>
                    </div>
                    <p className="text-[9px] text-emerald-glow/65 mt-1 leading-relaxed font-light">{proj.desc}</p>
                  </div>
                  
                  <div className="space-y-1.5">
                    <div className="flex justify-between text-[8px] font-mono text-emerald-glow/50">
                      <span>Progreso: {proj.progress}%</span>
                      <span>Fondo: {proj.funds}</span>
                    </div>
                    <div className="w-full h-1.5 rounded-full bg-forest-medium overflow-hidden border border-emerald-glow/10">
                      <motion.div 
                        initial={{ width: 0 }}
                        animate={{ width: `${proj.progress}%` }}
                        transition={{ duration: 1.2 }}
                        className={`h-full rounded-full ${
                          proj.status === 'completed' 
                            ? 'bg-gradient-to-r from-emerald-glow to-emerald-bright' 
                            : 'bg-gradient-to-r from-amber-glow to-amber-bright'
                        }`}
                      />
                    </div>
                    <div className="flex justify-between items-center text-[7.5px] text-emerald-glow/40 pt-1">
                      <span>{proj.guardians} Guardianes</span>
                      {proj.status !== 'completed' && (
                        <button 
                          onClick={() => alert(`Conectando pasarela Web3 para apoyar: ${proj.title}`)}
                          className="text-emerald-bright hover:underline cursor-pointer font-bold flex items-center gap-0.5 uppercase tracking-wider"
                        >
                          Colaborar <ArrowRight className="w-2.5 h-2.5" />
                        </button>
                      )}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Frequency & BioStats Card */}
        <div className="md:col-span-4 p-6 rounded-3xl glass-panel glow-border-amber flex flex-col justify-between">
          <div className="space-y-4">
            <h3 className="text-[10px] font-bold uppercase tracking-widest text-amber-glow font-mono flex items-center gap-1.5 border-b border-emerald-glow/10 pb-3">
              <Flame className="w-3.5 h-3.5 text-amber-glow animate-pulse" /> Sintonía Celular
            </h3>

            <div className="p-4 rounded-2xl bg-forest-deep/60 border border-emerald-glow/5 flex flex-col items-center justify-center text-center">
              <span className="text-xl font-extrabold text-white font-mono drop-shadow-[0_0_8px_rgba(52,211,153,0.3)]">
                528 Hz
              </span>
              <span className="text-[7px] uppercase tracking-wider text-emerald-glow/40 font-mono mt-0.5">
                Frecuencia Vibracional Solfeo
              </span>
              
              {/* Waveform graphic */}
              <svg className="w-full h-8 text-emerald-bright/50 mt-3" viewBox="0 0 100 20" fill="none">
                <path d="M 0,10 Q 10,0 20,10 T 40,10 T 60,10 T 80,10 T 100,10" stroke="currentColor" strokeWidth="1" />
                <path d="M 0,10 Q 12,3 25,10 T 50,10 T 75,10 T 100,10" stroke="#f59e0b" strokeWidth="0.8" opacity="0.6" />
              </svg>
            </div>

            <div className="space-y-2 text-[9px] font-mono">
              <div className="flex justify-between items-center border-b border-emerald-glow/5 pb-1.5">
                <span className="text-emerald-glow/50 uppercase">Ciclos Solares:</span>
                <span className="text-white font-bold">422 Activos</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-emerald-glow/50 uppercase">CO2 Compensado:</span>
                <span className="text-emerald-bright font-bold">15.4 Ton/Mes</span>
              </div>
            </div>
          </div>
        </div>

      </div>

      {/* Footer info banner */}
      <div className="text-center text-[8px] uppercase tracking-[0.3em] text-emerald-glow/20 font-mono">
        [ Canal de Sincronización del Micelio de Guardianes • Conexión Activa ]
      </div>

    </div>
  );
}
