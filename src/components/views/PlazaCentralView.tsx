'use client';

import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { MessageSquare, Heart, Flame, Calendar, Plus, Share2, Compass, Globe } from 'lucide-react';

interface FeedItem {
  id: string;
  author: {
    name: string;
    avatar: string;
    role: string;
  };
  content: string;
  likes: number;
  comments: number;
  tags: string[];
  time: string;
  liked?: boolean;
}

export default function PlazaCentralView() {
  const [feedItems, setFeedItems] = useState<FeedItem[]>([
    {
      id: '1',
      author: {
        name: 'Elena Rostova',
        avatar: '🌸',
        role: 'Alquimista Botánica',
      },
      content: 'Hoy cosechamos el primer lote de cáñamo medicinal en el domo 4. Los niveles de terpenos están en su punto óptimo para la tintura de relajación profunda. ¡Estará listo para la Botica la próxima semana!',
      likes: 42,
      comments: 12,
      tags: ['Herbolaria', 'BoticaViva', 'CosechaConsciente'],
      time: 'Hace 10 minutos',
      liked: false,
    },
    {
      id: '2',
      author: {
        name: 'Mateo Cacao',
        avatar: '🌰',
        role: 'Guía de Rituales',
      },
      content: 'Preparándome para la ceremonia del Cacao esta tarde en la Plaza de Fuego. Hablaremos sobre la apertura del portal del corazón y cómo canalizar la energía del descanso activo. ¡Traigan su taza favorita!',
      likes: 56,
      comments: 24,
      tags: ['Rituales', 'Cacao', 'AperturaDeCorazón'],
      time: 'Hace 45 minutos',
      liked: true,
    },
    {
      id: '3',
      author: {
        name: 'Dra. Sol Silvestre',
        avatar: '🥑',
        role: 'Directora de Nutrición',
      },
      content: 'Para los que están haciendo el curso de Alta Cocina Vegetal en la Academia, he dejado un pdf descargable con las tablas de fermentación láctica de vegetales silvestres. ¡A experimentar!',
      likes: 89,
      comments: 19,
      tags: ['Academia', 'CocinaConsciente', 'Fermentación'],
      time: 'Hace 2 horas',
      liked: false,
    },
  ]);

  const [newPostContent, setNewPostContent] = useState('');

  const handleLike = (id: string) => {
    setFeedItems(prev =>
      prev.map(item =>
        item.id === id
          ? { ...item, likes: item.liked ? item.likes - 1 : item.likes + 1, liked: !item.liked }
          : item
      )
    );
  };

  const handleCreatePost = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newPostContent.trim()) return;

    const newPost: FeedItem = {
      id: Date.now().toString(),
      author: {
        name: 'Tú (Explorador)',
        avatar: '🌱',
        role: 'Miembro del Monasterio',
      },
      content: newPostContent,
      likes: 0,
      comments: 0,
      tags: ['Comunidad'],
      time: 'Justo ahora',
      liked: false,
    };

    setFeedItems([newPost, ...feedItems]);
    setNewPostContent('');
  };

  return (
    <div className="relative min-h-[85vh] w-full rounded-3xl overflow-hidden py-12 px-6 bg-grid-pattern">
      {/* Background Image of Solarpunk Plaza */}
      <div 
        className="absolute inset-0 bg-cover bg-center bg-no-repeat opacity-20 pointer-events-none mix-blend-lighten scale-105 hover:scale-100 transition-transform duration-10000"
        style={{ backgroundImage: "url('/plaza_central_bg.png')" }}
      />
      <div className="absolute inset-0 bg-gradient-to-t from-[#040a07] via-black/40 to-[#040a07] pointer-events-none" />

      <div className="relative z-10 max-w-6xl mx-auto">
        {/* Header */}
        <div className="mb-10 text-center md:text-left">
          <h2 className="text-3xl md:text-5xl font-extrabold tracking-tight text-white flex items-center justify-center md:justify-start gap-3">
            <Compass className="w-8 md:w-10 h-8 md:h-10 text-emerald-glow animate-spin-slow" />
            Plaza Central
          </h2>
          <p className="mt-2 text-emerald-glow/65 max-w-xl font-light text-xs md:text-sm">
            El latido de nuestra civilización. Conecta con otros guardianes, comparte descubrimientos y únete a talleres en vivo.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Main Feed Area */}
          <div className="lg:col-span-2 space-y-6">
            
            {/* Post Creation Form */}
            <form onSubmit={handleCreatePost} className="p-6 rounded-3xl glass-panel glow-border-emerald">
              <div className="flex gap-4 items-start">
                <div className="text-3xl p-2 rounded-2xl bg-forest-medium/50 border border-emerald-glow/20">🌱</div>
                <div className="flex-grow">
                  <textarea
                    value={newPostContent}
                    onChange={(e) => setNewPostContent(e.target.value)}
                    placeholder="Comparte un pensamiento, descubrimiento botánico o ritual..."
                    className="w-full bg-forest-deep/40 border border-emerald-glow/10 rounded-2xl p-4 text-emerald-bright placeholder-emerald-glow/30 focus:outline-none focus:border-emerald-glow/50 transition-colors resize-none h-24 text-sm font-light"
                  />
                </div>
              </div>
              <div className="mt-4 flex justify-between items-center">
                <span className="text-[10px] uppercase font-bold text-emerald-glow/40 tracking-wider">Escribiendo como Explorador</span>
                <button
                  type="submit"
                  className="px-6 py-2.5 rounded-full font-bold text-xs uppercase tracking-widest text-forest-deep bg-gradient-to-r from-emerald-glow to-emerald-bright hover:shadow-[0_0_15px_rgba(16,185,129,0.3)] transition-all flex items-center gap-2 cursor-pointer"
                >
                  <Plus className="w-4 h-4" /> Publicar
                </button>
              </div>
            </form>

            {/* Feed List */}
            <div className="space-y-6">
              {feedItems.map((item, index) => (
                <motion.article
                  key={item.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  className="p-6 rounded-3xl glass-panel hover:border-emerald-glow/30 transition-all group"
                >
                  <div className="flex justify-between items-start mb-4">
                    <div className="flex gap-4 items-center">
                      <div className="text-3xl p-2 rounded-2xl bg-forest-medium/40 border border-emerald-glow/15">
                        {item.author.avatar}
                      </div>
                      <div>
                        <h4 className="font-bold text-sm text-white group-hover:text-emerald-bright transition-colors">
                          {item.author.name}
                        </h4>
                        <p className="text-[10px] text-emerald-glow/60 mt-0.5">{item.author.role}</p>
                      </div>
                    </div>
                    <span className="text-[10px] text-emerald-glow/40 font-mono">{item.time}</span>
                  </div>

                  <p className="text-emerald-glow/90 leading-relaxed text-xs md:text-sm font-light whitespace-pre-line">
                    {item.content}
                  </p>

                  <div className="mt-4 flex flex-wrap gap-2">
                    {item.tags.map(tag => (
                      <span
                        key={tag}
                        className="px-3 py-1 rounded-full text-[9px] font-bold tracking-wider uppercase bg-emerald-glow/10 text-emerald-bright border border-emerald-glow/15"
                      >
                        #{tag}
                      </span>
                    ))}
                  </div>

                  <div className="mt-6 pt-4 border-t border-emerald-glow/10 flex gap-6 items-center">
                    <button
                      onClick={() => handleLike(item.id)}
                      className={`flex items-center gap-2 text-[10px] uppercase font-bold tracking-wider transition-colors cursor-pointer ${
                        item.liked ? 'text-amber-glow' : 'text-emerald-glow/60 hover:text-emerald-bright'
                      }`}
                    >
                      <Heart className={`w-4 h-4 ${item.liked ? 'fill-amber-glow text-amber-glow' : ''}`} />
                      {item.likes} Likes
                    </button>
                    <button className="flex items-center gap-2 text-[10px] uppercase font-bold tracking-wider text-emerald-glow/60 hover:text-emerald-bright cursor-pointer">
                      <MessageSquare className="w-4 h-4" />
                      {item.comments} Comentarios
                    </button>
                    <button className="flex items-center gap-2 text-[10px] text-emerald-glow/60 hover:text-emerald-bright ml-auto cursor-pointer">
                      <Share2 className="w-4.5 h-4.5" />
                    </button>
                  </div>
                </motion.article>
              ))}
            </div>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            
            {/* Live channels */}
            <div className="p-6 rounded-3xl glass-panel glow-border-amber relative overflow-hidden">
              <div className="absolute top-0 right-0 w-24 h-24 bg-amber-glow/5 rounded-full blur-xl pointer-events-none" />
              <h3 className="text-sm font-extrabold uppercase tracking-widest text-white mb-4 flex items-center gap-2">
                <Flame className="w-4 h-4 text-amber-glow animate-bounce" />
                Conversaciones Activas
              </h3>
              <div className="space-y-4">
                <div className="p-4 rounded-2xl bg-forest-medium/30 border border-amber-glow/10 hover:border-amber-glow/30 transition-colors">
                  <span className="inline-block px-2.5 py-0.5 rounded text-[8px] uppercase font-mono font-bold bg-amber-glow text-forest-deep mb-2">
                    En Vivo
                  </span>
                  <h4 className="font-bold text-white text-xs">Integración de Adaptógenos</h4>
                  <p className="text-[10px] text-emerald-glow/60 mt-1 font-light">Con 14 participantes en el canal de voz</p>
                </div>

                <div className="p-4 rounded-2xl bg-forest-medium/30 border border-emerald-glow/10 hover:border-emerald-glow/20 transition-colors">
                  <span className="inline-block px-2.5 py-0.5 rounded text-[8px] uppercase font-mono font-bold bg-emerald-glow/20 text-emerald-bright mb-2">
                    Hoy 18:00
                  </span>
                  <h4 className="font-bold text-white text-xs">Diseño de Microclimas Caseros</h4>
                  <p className="text-[10px] text-emerald-glow/60 mt-1 font-light">Impartido por Guardián Huerto</p>
                </div>
              </div>
            </div>

            {/* Upcoming gatherings */}
            <div className="p-6 rounded-3xl glass-panel">
              <h3 className="text-sm font-extrabold uppercase tracking-widest text-white mb-4 flex items-center gap-2">
                <Calendar className="w-4 h-4 text-emerald-glow" />
                Próximos Encuentros
              </h3>
              <ul className="space-y-4">
                <li className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-forest-medium/50 border border-emerald-glow/15 flex flex-col justify-center items-center font-mono font-bold text-xs text-emerald-bright">
                    <span>12</span>
                    <span className="text-[8px] uppercase font-light">Jun</span>
                  </div>
                  <div>
                    <h4 className="text-xs font-bold text-white leading-tight">Retiro de Meditación y Ayuno</h4>
                    <p className="text-[9px] text-emerald-glow/50 mt-0.5">Online / Domo Central</p>
                  </div>
                </li>
                <li className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-forest-medium/50 border border-emerald-glow/15 flex flex-col justify-center items-center font-mono font-bold text-xs text-emerald-bright">
                    <span>18</span>
                    <span className="text-[8px] uppercase font-light">Jun</span>
                  </div>
                  <div>
                    <h4 className="text-xs font-bold text-white leading-tight">Trueque de Semillas</h4>
                    <p className="text-[9px] text-emerald-glow/50 mt-0.5">Presencial / Valparaíso</p>
                  </div>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
