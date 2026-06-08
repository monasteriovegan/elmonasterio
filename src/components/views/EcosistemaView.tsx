'use client';

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Compass, BrainCircuit, FlaskConical, UsersRound, Calendar, 
  ShoppingBag, Flame, HeartHandshake, Leaf, Users, Map, Network, ArrowRight, Sparkles 
} from 'lucide-react';

interface EcosistemaNode {
  id: string;
  name: string;
  sub: string;
  desc: string;
  metric: string;
  x: number; // exact coordinates mapped to background pixels
  y: number;
}

interface EcosistemaViewProps {
  onNavigate: (viewId: string) => void;
}

export default function EcosistemaView({ onNavigate }: EcosistemaViewProps) {
  const [hoveredId, setHoveredId] = useState<string | null>(null);

  const nodes: EcosistemaNode[] = [
    { 
      id: 'inicio', 
      name: 'TÚ (Tu Esencia)', 
      sub: 'El Centro del Ser', 
      desc: 'El núcleo de tu experiencia en el Monasterio. Desde aquí irradias energía y conectas con cada templo.', 
      metric: 'Esencia: 432 Hz', 
      x: 50.0, 
      y: 47.0 
    },
    { 
      id: 'comunidad', 
      name: 'Comunidad Viva', 
      sub: 'Conecta, Comparte, Crece Juntos', 
      desc: 'El corazón del micelio. Red social conscientemente unida para la co-creación y el apoyo mutuo.', 
      metric: 'Tribu: 142 Activos', 
      x: 50.0, 
      y: 21.0 
    },
    { 
      id: 'academia', 
      name: 'Academia Ancestral', 
      sub: 'Soberanía y Saberes', 
      desc: 'Talleres prácticos de fitoterapia, nutrición basada en plantas, permacultura y soberanía cognitiva.', 
      metric: 'Cursos: 12 Activos', 
      x: 23.0, 
      y: 31.0 
    },
    { 
      id: 'eventos', 
      name: 'Eventos del Bosque', 
      sub: 'Experiencias Transformadoras', 
      desc: 'Ceremonias de cacao colectivas, meditaciones de respiración y retiros bajo ciclos celestes.', 
      metric: 'Próximo: Hoy 18:00', 
      x: 14.0, 
      y: 54.0 
    },
    { 
      id: 'mercado', 
      name: 'Marketplace', 
      sub: 'Alimentos y Tinturas Vivas', 
      desc: 'Productos de botánica pura, extractos adaptógenos y superalimentos provistos por la tierra.', 
      metric: 'Productos: 48 Libres', 
      x: 31.0, 
      y: 72.0 
    },
    { 
      id: 'canamo', 
      name: 'Cáñamo Regenerativo', 
      sub: 'Sustentabilidad y Fibra Activa', 
      desc: 'Investigación en fitorremediación de suelos, textiles sustentables y terapéutica vegetal.', 
      metric: 'Remediación Activa', 
      x: 69.0, 
      y: 72.0 
    },
    { 
      id: 'botica', 
      name: 'Botica Alquímica', 
      sub: 'Medicina Fitolípida Pura', 
      desc: 'Laboratorio de destilación adaptógena de tinturas madre y balance homeostático.', 
      metric: 'Pureza: 99.8%', 
      x: 86.0, 
      y: 54.0 
    },
    { 
      id: 'oraculo', 
      name: 'Oráculo IA', 
      sub: 'Tu Guía en el Camino', 
      desc: 'Canalización digital fitoterapéutica y adaptógena a través de redes neuronales conscientes.', 
      metric: 'Red: ONLINE', 
      x: 77.0, 
      y: 31.0 
    }
  ];

  const hoveredNode = nodes.find(n => n.id === hoveredId);

  return (
    <div className="max-w-6xl mx-auto px-4 py-6 md:py-10">
      
      {/* Header aligned with the mockup title style */}
      <div className="mb-6 flex justify-between items-center">
        <div>
          <h2 className="text-xl md:text-2xl font-extrabold tracking-widest text-[#ecfdf5] uppercase font-serif flex items-center gap-2">
            <Compass className="w-5 h-5 text-emerald-bright animate-spin-slow" />
            2. Ecosistema Interconectado
          </h2>
          <p className="text-[10px] text-emerald-glow/60 uppercase tracking-widest font-mono mt-0.5">
            Micelios de sabiduría natural y tecnología consciente
          </p>
        </div>
      </div>

      {/* Main Map Container with fixed aspect ratio matching the mockup layout exactly */}
      <div className="relative w-full aspect-[2.1/1] rounded-3xl overflow-hidden shadow-[0_20px_50px_rgba(0,0,0,0.75)] border border-emerald-glow/20 bg-[#020704] group/map">
        
        {/* Breathtaking background image copied from the mockup */}
        <img 
          src="/ecosistema_map.png" 
          alt="Ecosistema Interconectado" 
          className="absolute inset-0 w-full h-full object-cover z-0 pointer-events-none select-none transition-transform duration-1000 group-hover/map:scale-[1.01]" 
        />
        
        {/* Soft mist animation layer */}
        <div className="absolute inset-0 bg-gradient-to-t from-[#020704]/40 via-transparent to-[#020704]/20 pointer-events-none z-10" />

        {/* Dynamic connection lines SVG overlay */}
        {hoveredNode && hoveredNode.id !== 'inicio' && (
          <svg className="absolute inset-0 w-full h-full pointer-events-none z-10 overflow-visible">
            <defs>
              <linearGradient id="glow-grad" x1={`${hoveredNode.x}%`} y1={`${hoveredNode.y}%`} x2="50%" y2="47%">
                <stop offset="0%" stopColor="#34d399" />
                <stop offset="100%" stopColor="#fbbf24" />
              </linearGradient>
            </defs>

            {/* Glowing line beam */}
            <motion.line
              x1={`${hoveredNode.x}%`}
              y1={`${hoveredNode.y}%`}
              x2="50%"
              y2="47%"
              stroke="url(#glow-grad)"
              strokeWidth="2.8"
              initial={{ pathLength: 0, opacity: 0 }}
              animate={{ pathLength: 1, opacity: [0.4, 0.95, 0.4] }}
              transition={{ 
                pathLength: { duration: 0.45, ease: "easeOut" },
                opacity: { duration: 1.5, repeat: Infinity, ease: "easeInOut" }
              }}
              style={{ filter: "drop-shadow(0 0 8px #10b981)" }}
            />

            {/* Energy particle traveling along the connection line */}
            <motion.circle
              r="4.5"
              fill="#fbbf24"
              animate={{
                cx: [`${hoveredNode.x}%`, `50%`],
                cy: [`${hoveredNode.y}%`, `47%`],
                opacity: [0, 1, 1, 0]
              }}
              transition={{
                duration: 1.1,
                repeat: Infinity,
                ease: "easeInOut"
              }}
              style={{ filter: "drop-shadow(0 0 6px #fbbf24)" }}
            />
          </svg>
        )}

        {/* Hotspots layer (Placed in exact mockup pixels) */}
        {nodes.map((node) => {
          const isHovered = hoveredId === node.id;

          return (
            <div
              key={node.id}
              style={{
                left: `${node.x}%`,
                top: `${node.y}%`,
              }}
              className="absolute -translate-x-1/2 -translate-y-1/2 z-20"
            >
              {/* Rotating sacred geometry hologram SVG on hover */}
              <AnimatePresence>
                {isHovered && (
                  <motion.div
                    initial={{ opacity: 0, scale: 0.6, rotate: -45 }}
                    animate={{ opacity: 1, scale: 1, rotate: 0 }}
                    exit={{ opacity: 0, scale: 0.6, rotate: 45 }}
                    transition={{ duration: 0.35, ease: "easeOut" }}
                    className="absolute inset-0 flex items-center justify-center pointer-events-none"
                  >
                    <svg className="w-18 h-18 text-emerald-bright overflow-visible" viewBox="0 0 100 100">
                      <circle
                        cx="50"
                        cy="50"
                        r="34"
                        stroke="currentColor"
                        strokeWidth="1.2"
                        strokeDasharray="6, 4"
                        fill="none"
                        className="animate-spin-slow"
                        style={{ filter: "drop-shadow(0 0 4px #10b981)" }}
                      />
                      <circle
                        cx="50"
                        cy="50"
                        r="24"
                        stroke="#fbbf24"
                        strokeWidth="0.8"
                        strokeDasharray="3, 3"
                        fill="none"
                        style={{ 
                          filter: "drop-shadow(0 0 3px #fbbf24)",
                          animation: "spin 6s linear infinite reverse"
                        }}
                      />
                      <polygon
                        points="50,16 79,67 21,67"
                        stroke="currentColor"
                        strokeWidth="0.5"
                        fill="none"
                        style={{ 
                          transformOrigin: "50px 50px",
                          animation: "spin 12s linear infinite"
                        }}
                      />
                    </svg>
                  </motion.div>
                )}
              </AnimatePresence>

              {/* Invisible interactive hover button hotspot */}
              <button
                onMouseEnter={() => setHoveredId(node.id)}
                onMouseLeave={() => setHoveredId(null)}
                onClick={() => onNavigate(node.id)}
                className={`w-14 h-14 rounded-full border transition-all duration-300 pointer-events-auto flex items-center justify-center cursor-pointer ${
                  isHovered 
                    ? 'border-emerald-bright bg-forest-medium/35 shadow-[0_0_20px_rgba(52,211,153,0.4)] scale-110' 
                    : 'border-transparent bg-transparent hover:border-emerald-glow/20'
                }`}
                title={node.name}
              >
                {/* Micro-particle pulse inside button when hovered */}
                {isHovered && (
                  <span className="w-2.5 h-2.5 rounded-full bg-[#f59e0b] animate-ping" />
                )}
              </button>

              {/* Floating description card overlay */}
              <AnimatePresence>
                {isHovered && (
                  <motion.div
                    initial={{ opacity: 0, y: 8, scale: 0.95 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: 8, scale: 0.95 }}
                    transition={{ duration: 0.25 }}
                    className="absolute bottom-16 left-1/2 -translate-x-1/2 z-30 p-4 rounded-2xl glass-panel-glow border-emerald-glow/40 shadow-2xl min-w-[230px] pointer-events-none text-left select-none"
                  >
                    {/* Small visual pointer anchor */}
                    <div className="absolute -bottom-1.5 left-1/2 -translate-x-1/2 w-3 h-3 bg-[#0e2b1b] border-r border-b border-emerald-glow/40 rotate-45" />
                    
                    <span className="text-[7px] font-mono uppercase font-bold text-amber-glow tracking-widest px-2 py-0.5 rounded-full bg-amber-glow/10 border border-amber-glow/25">
                      {node.metric}
                    </span>
                    <h4 className="text-xs font-bold text-white mt-2 font-serif">{node.name}</h4>
                    <p className="text-[8.5px] text-emerald-glow/70 mt-1 leading-relaxed">{node.desc}</p>
                    
                    <div className="mt-3 pt-1.5 border-t border-emerald-glow/10 flex justify-between items-center text-[7.5px] uppercase tracking-wider text-emerald-bright font-bold">
                      <span>Entrar al Templo</span>
                      <ArrowRight className="w-3 h-3" />
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          );
        })}

        {/* Sidebar circular widgets on the far right (Mockup design accuracy) */}
        <div className="absolute right-4 top-1/2 -translate-y-1/2 z-20 flex flex-col gap-3.5 pointer-events-auto">
          {[
            { icon: Compass, title: 'Geografía' },
            { icon: UsersRound, title: 'Tribu' },
            { icon: FlaskConical, title: 'Botica' },
            { icon: Leaf, title: 'Cáñamo' },
            { icon: HeartHandshake, title: 'Alianzas' }
          ].map((w, idx) => {
            const Icon = w.icon;
            return (
              <button
                key={idx}
                className="w-8 h-8 rounded-full border border-emerald-glow/20 bg-forest-deep/80 backdrop-blur-md flex items-center justify-center text-emerald-glow/65 hover:text-emerald-bright hover:border-emerald-glow/55 transition-all cursor-pointer shadow-md group/widget"
                title={w.title}
              >
                <Icon className="w-4 h-4 transition-transform group-hover/widget:scale-110" />
              </button>
            );
          })}
        </div>

        {/* Explorar Nodos Button in the bottom center (Mockup design accuracy at x: 50%, y: 91%) */}
        <div 
          style={{ left: '50%', top: '91%' }}
          className="absolute -translate-x-1/2 -translate-y-1/2 z-20 pointer-events-auto"
        >
          <button 
            onClick={() => onNavigate('inicio')}
            className="px-6 py-2 rounded-lg bg-forest-deep/90 border border-emerald-glow/45 hover:border-emerald-bright hover:bg-forest-medium/70 text-[9px] font-bold uppercase tracking-widest text-emerald-bright hover:shadow-[0_0_15px_rgba(52,211,153,0.35)] transition-all cursor-pointer font-mono"
          >
            Explorar Nodos
          </button>
        </div>

      </div>

      {/* Footer Info matches the style of the mockup */}
      <div className="mt-6 text-center text-[8.5px] uppercase tracking-[0.25em] text-emerald-glow/30 font-mono">
        [ Mapa Bioluminiscente • Red de Islas Flotantes Activa • Año 2150 ]
      </div>

    </div>
  );
}
