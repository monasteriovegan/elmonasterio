'use client';

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { GraduationCap, Play, Clock, BookOpen, User, CheckCircle2, Sparkles, X } from 'lucide-react';

interface Course {
  id: string;
  title: string;
  duration: string;
  modules: number;
  instructor: string;
  icon: string;
  description: string;
  lessons: string[];
}

export default function AcademiaView() {
  const [enrolledCourses, setEnrolledCourses] = useState<Record<string, number>>({});
  const [selectedCourse, setSelectedCourse] = useState<Course | null>(null);

  const courses: Course[] = [
    {
      id: '1',
      title: 'Nutrición Vegetal Consciente',
      duration: '12 horas',
      modules: 12,
      instructor: 'Chef Sol Silvestre',
      icon: '🥑',
      description: 'Aprende a estructurar tu alimentación basándote en la densidad de nutrientes de origen vegetal y bioquímica intestinal avanzada.',
      lessons: ['Teoría de las enzimas vivas', 'Sustitutos lácteos caseros de alta densidad', 'Diseño de despensa regenerativa', 'Sincronización metabólica con ritmos circadianos'],
    },
    {
      id: '2',
      title: 'Fit Natural y Movimiento',
      duration: '10 horas',
      modules: 10,
      instructor: 'Mateo Cacao',
      icon: '🤸',
      description: 'Entrenamiento físico consciente, estiramientos de fascia y movimientos bio-mecánicos integrados en la naturaleza.',
      lessons: ['Movilidad articular y enraizamiento', 'Fuerza natural con peso corporal', 'Respiración pránica activa', 'Liberación miofascial post-ejercicio'],
    },
    {
      id: '3',
      title: 'Herbolaria y Plantas Medicinales',
      duration: '14 horas',
      modules: 14,
      instructor: 'Elena Rostova',
      icon: '🌿',
      description: 'Identificación botánica, cosecha sostenible y técnicas tradicionales para preparar infusiones y ungüentos curativos.',
      lessons: ['Identificación de hierbas locales', 'Técnicas de secado y conservación', 'Maceración en aceites portadores', 'Preparación de ungüentos de árnica y copal'],
    },
    {
      id: '4',
      title: 'Alquimia Moderna y Pociones',
      duration: '16 horas',
      modules: 16,
      instructor: 'Dr. Lucas Campo',
      icon: '⚗️',
      description: 'Destilación avanzada de aceites esenciales, hidrosoles y formulación de bebidas fermentadas adaptógenas.',
      lessons: ['Principios de destilación por vapor', 'Fermentación láctica de vegetales silvestres', 'Kombuchas botánicas con adaptógenos', 'Control de pureza y estabilidad molecular'],
    },
  ];

  const handleEnroll = (course: Course) => {
    if (enrolledCourses[course.id] !== undefined) return;
    setEnrolledCourses(prev => ({ ...prev, [course.id]: 0 }));
    alert(`Te has matriculado en: ${course.title}. ¡Comienza tu senda de aprendizaje!`);
  };

  const handleStudy = (courseId: string) => {
    setEnrolledCourses(prev => {
      const current = prev[courseId] || 0;
      const next = Math.min(current + 25, 100);
      return { ...prev, [courseId]: next };
    });
  };

  return (
    <div className="relative min-h-[85vh] w-full rounded-3xl overflow-hidden py-12 px-6 bg-grid-pattern">
      {/* Background treehouse school overlook sunrise */}
      <div 
        className="absolute inset-0 bg-cover bg-center bg-no-repeat opacity-15 pointer-events-none mix-blend-lighten scale-105 hover:scale-100 transition-transform duration-10000"
        style={{ backgroundImage: "url('/academia_bg.png')" }}
      />
      <div className="absolute inset-0 bg-gradient-to-t from-[#030906] via-black/40 to-[#030906] pointer-events-none" />

      <div className="relative z-10 max-w-6xl mx-auto flex flex-col justify-between min-h-[70vh]">
        
        {/* Top Split Layout matching Screen 6 */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center mb-12">
          
          {/* Left Column: Info & CTA */}
          <div className="lg:col-span-7 space-y-6 text-center lg:text-left">
            <span className="text-[10px] uppercase tracking-widest font-mono text-emerald-bright font-bold">Escuela de Sabiduría</span>
            <h2 className="text-3xl md:text-5xl font-extrabold text-white leading-tight font-serif">
              Academia Consciente
            </h2>
            <p className="text-emerald-glow/70 text-xs md:text-sm font-light leading-relaxed max-w-xl">
              Aprende de líderes, expertos y creadores de impacto. Rutas formativas para expandir tu conciencia, dominar la cocina basada en plantas y re-aprender técnicas de medicina botánica.
            </p>
            <div className="pt-2">
              <button
                onClick={() => alert('Abriendo el catálogo completo de cursos y talleres...')}
                className="px-6 py-3 rounded-full text-xs font-bold uppercase tracking-widest text-emerald-bright border border-emerald-bright/35 bg-forest-medium/20 hover:bg-emerald-bright hover:text-forest-deep transition-all duration-300 cursor-pointer"
              >
                Ver Todos los Cursos
              </button>
            </div>
          </div>

          {/* Right Column: Greenhouse Classroom visual card */}
          <div className="lg:col-span-5 flex justify-center">
            <motion.div
              whileHover={{ scale: 1.02 }}
              className="w-full max-w-sm aspect-[4/3] sm:aspect-[3/4] rounded-3xl overflow-hidden glass-panel border border-emerald-glow/20 shadow-[0_8px_32px_rgba(0,0,0,0.6)] flex flex-col justify-end p-6 relative"
            >
              <div 
                className="absolute inset-0 bg-cover bg-center transition-transform duration-7000 scale-105"
                style={{ backgroundImage: "url('/academia_bg.png')" }}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#030906] via-black/20 to-transparent" />

              <div className="relative z-10 p-4 rounded-2xl bg-[#050e0a]/80 backdrop-blur-md border border-emerald-glow/10 space-y-2">
                <h4 className="text-[10px] font-bold uppercase tracking-widest text-amber-glow font-mono flex items-center gap-1">
                  <Sparkles className="w-3.5 h-3.5" /> Aula Activa
                </h4>
                <p className="text-[10px] text-emerald-glow/80 font-light leading-relaxed">
                  Domo Academia: Conectando saberes ancestrales con herramientas de innovación biológica.
                </p>
              </div>
            </motion.div>
          </div>
        </div>

        {/* Bottom Courses Grid matching Screen 6 */}
        <div>
          <h4 className="text-[10px] uppercase font-bold text-white/40 tracking-widest mb-4 text-center lg:text-left">Rutas de Aprendizaje</h4>
          <div className="grid grid-cols-1 sm:grid-cols-4 gap-4">
            {courses.map((course) => {
              const isEnrolled = enrolledCourses[course.id] !== undefined;
              const progress = enrolledCourses[course.id] || 0;

              return (
                <div
                  key={course.id}
                  className="p-5 rounded-3xl bg-[#050e0a]/80 border border-emerald-glow/10 hover:border-emerald-glow/30 transition-all flex flex-col justify-between group cursor-pointer hover:shadow-xl"
                >
                  <div onClick={() => setSelectedCourse(course)}>
                    <div className="flex justify-between items-start mb-4">
                      <span className="text-3xl p-2.5 rounded-2xl bg-forest-medium/40 border border-emerald-glow/5 group-hover:scale-105 transition-transform">
                        {course.icon}
                      </span>
                      <span className="text-[9px] uppercase font-bold tracking-wider px-2.5 py-0.5 rounded-full bg-emerald-glow/10 text-emerald-bright border border-emerald-glow/15 font-mono">
                        {course.modules} Módulos
                      </span>
                    </div>

                    <h3 className="text-xs font-bold text-white group-hover:text-emerald-bright transition-colors line-clamp-2">
                      {course.title}
                    </h3>
                    
                    <p className="mt-2 text-[10px] text-emerald-glow/60 font-light line-clamp-3">
                      {course.description}
                    </p>
                  </div>

                  {/* Actions / Progress */}
                  <div className="mt-6 pt-3 border-t border-emerald-glow/5 flex flex-col gap-2">
                    {isEnrolled ? (
                      <div>
                        <div className="flex justify-between text-[9px] text-emerald-glow/50 mb-1.5 font-mono">
                          <span>Estudiado</span>
                          <span>{progress}%</span>
                        </div>
                        <div className="h-1 w-full bg-forest-deep rounded-full overflow-hidden mb-2">
                          <div className="h-full bg-emerald-bright transition-all" style={{ width: `${progress}%` }} />
                        </div>
                        {progress < 100 ? (
                          <button
                            onClick={() => handleStudy(course.id)}
                            className="w-full py-2 rounded-xl text-[9px] uppercase tracking-widest font-bold text-white border border-emerald-glow/20 bg-forest-medium/20 hover:bg-forest-medium/40 transition-all cursor-pointer flex items-center justify-center gap-1"
                          >
                            <Play className="w-3 h-3 fill-current" /> Estudiar Clase
                          </button>
                        ) : (
                          <span className="w-full py-2 rounded-xl text-[9px] uppercase tracking-widest font-bold text-emerald-bright bg-emerald-glow/10 border border-emerald-glow/20 text-center block">
                            Completado ✓
                          </span>
                        )}
                      </div>
                    ) : (
                      <button
                        onClick={() => handleEnroll(course)}
                        className="w-full py-2 rounded-xl text-[9px] uppercase tracking-widest font-bold text-forest-deep bg-gradient-to-r from-emerald-glow to-emerald-bright hover:shadow-[0_0_10px_rgba(16,185,129,0.2)] transition-all cursor-pointer"
                      >
                        Matricularme
                      </button>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </div>

      </div>

      {/* Syllabus Detail Modal */}
      <AnimatePresence>
        {selectedCourse && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelectedCourse(null)}
              className="absolute inset-0 bg-black/80 backdrop-blur-md"
            />
            
            <motion.div
              initial={{ opacity: 0, scale: 0.9, y: 30 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 30 }}
              className="relative w-full max-w-md max-h-[85vh] overflow-y-auto p-6 md:p-8 rounded-3xl glass-panel-glow border-emerald-glow/20 text-left z-10 space-y-6"
            >
              <button
                onClick={() => setSelectedCourse(null)}
                className="absolute top-4 right-4 p-2 rounded-full hover:bg-forest-medium/50 text-emerald-glow/60 hover:text-emerald-bright transition-colors cursor-pointer"
              >
                <X className="w-6 h-6" />
              </button>

              <div>
                <span className="text-[10px] text-amber-glow uppercase tracking-wider font-semibold font-mono">
                  {selectedCourse.modules} Módulos • Por {selectedCourse.instructor}
                </span>
                <h4 className="text-base font-bold text-white mt-1 font-serif">{selectedCourse.title}</h4>
              </div>

              <div className="space-y-3">
                <h5 className="text-[10px] uppercase font-bold text-emerald-bright tracking-wider flex items-center gap-1">
                  <BookOpen className="w-4 h-4" /> Temario del Curso
                </h5>
                <ul className="space-y-2">
                  {selectedCourse.lessons.map((lesson, idx) => (
                    <li
                      key={idx}
                      className="text-xs text-emerald-glow/90 flex gap-2.5 items-start p-3 bg-forest-deep/50 rounded-2xl border border-emerald-glow/5"
                    >
                      <span className="text-amber-glow font-bold font-mono">{idx + 1}.</span>
                      <span className="font-light">{lesson}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <button
                onClick={() => {
                  handleEnroll(selectedCourse);
                  setSelectedCourse(null);
                }}
                className="w-full py-3 rounded-full font-bold text-xs uppercase tracking-widest text-forest-deep bg-gradient-to-r from-emerald-glow to-amber-glow hover:shadow-[0_0_15px_rgba(245,158,11,0.3)] transition-all cursor-pointer"
              >
                Matricularme Ahora
              </button>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}
