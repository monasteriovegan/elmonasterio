'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { ShieldCheck, HeartHandshake } from 'lucide-react';
import confetti from 'canvas-confetti';

interface MembershipCard {
  id: string;
  name: string;
  badge: string;
  symbol: string;
  price: string;
  description: string;
  privileges: string[];
  borderGlow: string;
  iconBg: string;
  buttonClass: string;
}

export default function MembresiasView() {
  const cards: MembershipCard[] = [
    {
      id: 'guardian',
      name: 'Guardián',
      badge: 'Acceso Básico',
      symbol: '🌱',
      price: 'Gratis',
      description: 'El primer paso para enraizarse en el ecosistema. Ideal para exploradores y observadores.',
      privileges: [
        'Acceso a Plaza Central y feed social',
        'Cursos introductorios de la Academia',
        'Consultas diarias al Oráculo IA',
        'Intercambios en el Mercado Vivo',
      ],
      borderGlow: 'border-emerald-glow/20 hover:border-emerald-bright/50 hover:shadow-[0_0_15px_rgba(16,185,129,0.15)]',
      iconBg: 'bg-emerald-glow/10 text-emerald-bright',
      buttonClass: 'border border-emerald-glow/30 text-emerald-bright hover:bg-emerald-glow hover:text-forest-deep',
    },
    {
      id: 'alquimista',
      name: 'Alquimista',
      badge: 'Acceso Completo',
      symbol: '⚗️',
      price: '19.90 € / mes',
      description: 'Accede a la transformación molecular. Para miembros activos de la Botica y la Academia.',
      privileges: [
        'Todos los accesos de Guardián',
        'Cursos de Cocina Consciente avanzada',
        'Desbloqueo de remedios de la Botica',
        'Invitaciones a Ceremonias del Cacao',
        'Comunidad y foros privados',
      ],
      borderGlow: 'border-cyan-500/25 hover:border-cyan-400/60 hover:shadow-[0_0_15px_rgba(34,211,238,0.15)]',
      iconBg: 'bg-cyan-500/10 text-cyan-400',
      buttonClass: 'bg-gradient-to-r from-cyan-500 to-emerald-glow text-forest-deep font-bold',
    },
    {
      id: 'maestro',
      name: 'Maestro',
      badge: 'Acceso Limitado',
      symbol: '🌟',
      price: '39.90 € / mes',
      description: 'Guía y enseña en la ecoaldea. Para creadores de contenido y facilitadores de rituales.',
      privileges: [
        'Todos los accesos de Alquimista',
        'Publicar cursos en la Academia',
        'Facilitar talleres en la Plaza Central',
        'Descuentos en encuentros presenciales',
        'Mentorías grupales mensuales',
      ],
      borderGlow: 'border-amber-glow/25 hover:border-amber-bright/60 hover:shadow-[0_0_20px_rgba(245,158,11,0.18)]',
      iconBg: 'bg-amber-glow/10 text-amber-glow',
      buttonClass: 'bg-gradient-to-r from-amber-glow to-amber-bright text-forest-deep font-bold shadow-[0_0_15px_rgba(245,158,11,0.2)]',
    },
    {
      id: 'consejo',
      name: 'Consejo',
      badge: 'Acceso de Élite',
      symbol: '👑',
      price: '99.90 € / mes',
      description: 'Diseña el futuro de la civilización. Para inversores y miembros fundadores del Monasterio.',
      privileges: [
        'Todos los accesos de Maestro',
        'Reuniones mensuales privadas del Consejo',
        'Adjudicación de hectáreas bajo resguardo',
        'Talleres y mentorías 1 a 1',
        'Acceso VIP permanente a la plataforma',
      ],
      borderGlow: 'border-rose-500/25 hover:border-rose-400/60 hover:shadow-[0_0_20px_rgba(244,63,94,0.18)]',
      iconBg: 'bg-rose-500/10 text-rose-400',
      buttonClass: 'bg-gradient-to-r from-rose-500 to-amber-glow text-white font-bold',
    },
    {
      id: 'leyenda',
      name: 'Leyenda',
      badge: 'Acceso Vitalicio',
      symbol: '💎',
      price: '299.90 €',
      description: 'Vínculo energético inquebrantable. Acceso de por vida sin cuotas mensuales recurrentes.',
      privileges: [
        'Acceso ilimitado y vitalicio a todo',
        'Conexión 1 a 1 con fundadores',
        'Invitación a retiros presenciales gratis',
        'Kit físico de Alquimista a domicilio',
        'Tu nombre grabado en el Templo',
      ],
      borderGlow: 'border-purple-500/25 hover:border-purple-400/60 hover:shadow-[0_0_25px_rgba(168,85,247,0.22)]',
      iconBg: 'bg-purple-500/10 text-purple-400',
      buttonClass: 'bg-gradient-to-r from-purple-600 to-indigo-500 text-white font-bold',
    },
  ];

  const handleLinkEnergy = (card: MembershipCard) => {
    confetti({
      particleCount: 150,
      spread: 90,
      colors: ['#10b981', '#fbbf24', '#f43f5e', '#a885f7']
    });
    alert(`Has elegido la Senda de: ${card.name}. ¡Bienvenido de forma vitalicia a nuestra civilización regenerativa!`);
  };

  return (
    <div className="relative min-h-[85vh] w-full rounded-3xl overflow-hidden py-12 px-6 bg-grid-pattern">
      {/* Background image of the Sunset valley temple of the ecosystem */}
      <div 
        className="absolute inset-0 bg-cover bg-center bg-no-repeat opacity-20 pointer-events-none mix-blend-lighten scale-105 hover:scale-100 transition-transform duration-10000"
        style={{ backgroundImage: "url('/templo_bg.png')" }}
      />
      <div className="absolute inset-0 bg-gradient-to-t from-[#040a07] via-black/40 to-[#040a07] pointer-events-none" />

      <div className="relative z-10 max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-12 text-center font-light">
          <span className="text-[10px] uppercase tracking-widest font-mono text-amber-glow font-bold">Membresías con Propósito</span>
          <h2 className="text-3xl md:text-5xl font-extrabold text-white mt-1">Elige Tu Camino</h2>
          <p className="mt-2 text-emerald-glow/65 max-w-xl mx-auto text-xs md:text-sm">
            Profundiza tu viaje. Pertenecer al Monasterio significa financiar de forma transparente la regeneración del suelo y la expansión de la soberanía alimentaria.
          </p>
        </div>

        {/* Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-6 items-stretch">
          {cards.map((card, idx) => (
            <motion.div
              key={card.id}
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
              className={`p-6 rounded-3xl glass-panel-glow border flex flex-col justify-between h-full transition-all duration-300 relative overflow-hidden group ${card.borderGlow}`}
            >
              {/* Symbol watermark */}
              <div className="absolute -top-4 -right-4 text-7xl opacity-5 select-none font-serif group-hover:scale-110 transition-transform">
                {card.symbol}
              </div>

              <div>
                <div className="flex justify-between items-start mb-4">
                  <span className="text-[10px] uppercase tracking-wider font-extrabold text-emerald-glow/40">{card.badge}</span>
                  <span className={`w-10 h-10 rounded-xl flex items-center justify-center text-xl border border-current/10 ${card.iconBg}`}>
                    {card.symbol}
                  </span>
                </div>

                <h3 className="text-base font-extrabold text-white group-hover:text-emerald-bright transition-colors">
                  {card.name}
                </h3>
                <p className="mt-2 text-sm font-bold text-white font-mono tracking-tight">{card.price}</p>
                
                <p className="mt-4 text-[11px] text-emerald-glow/70 font-light leading-relaxed min-h-[60px]">
                  {card.description}
                </p>

                {/* Privileges list */}
                <div className="mt-6 space-y-3 pt-6 border-t border-emerald-glow/10">
                  <p className="text-[9px] uppercase tracking-wider text-emerald-glow/40 font-bold">Privilegios Incluidos</p>
                  <ul className="space-y-2">
                    {card.privileges.map((priv, pIdx) => (
                      <li key={pIdx} className="text-[10px] text-white flex gap-1.5 items-start font-light leading-relaxed">
                        <span className="text-emerald-bright font-bold text-[11px] leading-none mt-0.5">✓</span>
                        <span>{priv}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              {/* CTA Button */}
              <button
                onClick={() => handleLinkEnergy(card)}
                className={`mt-8 w-full py-3 rounded-xl text-xs uppercase tracking-widest font-bold transition-all cursor-pointer hover:shadow-lg ${card.buttonClass}`}
              >
                Elegir Camino
              </button>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Leyenda Info below */}
      <div className="mt-12 text-center text-[10px] uppercase font-mono tracking-widest text-emerald-glow/30 flex justify-center items-center gap-2 relative z-10">
        <span>[ 100% de aportes van a la adquisición de tierras físicas protegidas ]</span>
      </div>
    </div>
  );
}
