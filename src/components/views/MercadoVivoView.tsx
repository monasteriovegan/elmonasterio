'use client';

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Store, Eye, X, Globe, User, HeartHandshake, ShoppingCart } from 'lucide-react';

interface DiscoveryProduct {
  id: string;
  name: string;
  category: string;
  subtitle: string;
  imagePath: string;
  price: string;
  soilRegenScore: string;
  carbonOffset: string;
  producer: string;
  location: string;
  details: string;
}

export default function MercadoVivoView() {
  const [selectedCategory, setSelectedCategory] = useState<string>('Todos');
  const [selectedProduct, setSelectedProduct] = useState<DiscoveryProduct | null>(null);

  const categories = [
    'Todos',
    'Nutrición',
    'Cuidado Personal',
    'Cáñamo',
    'Alquimia',
    'Hogar',
    'Arte',
    'Libros',
  ];

  const products: DiscoveryProduct[] = [
    {
      id: '1',
      name: 'Proteína Vegetal Orgánica',
      category: 'Nutrición',
      subtitle: 'Fuerza Natural',
      imagePath: '/producto_proteina.png',
      price: '34,90 €',
      soilRegenScore: '95%',
      carbonOffset: '3.2 kg',
      producer: 'Domo Harina',
      location: 'Valle de Elqui, Chile',
      details: 'Proteína cruda a base de semillas germinadas y deshidratadas a baja temperatura. Rica en aminoácidos de alta biodisponibilidad, ideal para la recuperación muscular y el rendimiento deportivo sin inflamación intestinal.',
    },
    {
      id: '2',
      name: 'Aceite de Cáñamo Prensado en Frío',
      category: 'Cáñamo',
      subtitle: 'Esencial Wellness',
      imagePath: '/producto_aceite.png',
      price: '19,90 €',
      soilRegenScore: '98%',
      carbonOffset: '6.5 kg',
      producer: 'Ecoaldea Araucaria',
      location: 'Pucón, Chile',
      details: 'Maceración de cáñamo en aceite MCT de coco orgánico. Contiene un perfil equilibrado de fitolípidos que favorece la sintonización mental, mitiga el dolor articular y equilibra el sistema nervioso.',
    },
    {
      id: '3',
      name: 'Cacao Ceremonial Premium',
      category: 'Nutrición',
      subtitle: 'Elixir de Corazón',
      imagePath: '/producto_cacao.png',
      price: '24,90 €',
      soilRegenScore: '99%',
      carbonOffset: '5.2 kg',
      producer: 'Cooperativa Chuncho',
      location: 'Amazonas, Perú',
      details: 'Cacao 100% puro variedad criolla. Molido a la piedra y fermentado lentamente para conservar los flavonoides y la teobromina que estimulan la energía pránica y la apertura emocional.',
    },
    {
      id: '4',
      name: 'Kit Alquimista Rituales y Pociones',
      category: 'Alquimia',
      subtitle: 'Transformación',
      imagePath: '/producto_alquimista.png',
      price: '49,90 €',
      soilRegenScore: '96%',
      carbonOffset: '8.4 kg',
      producer: 'Laboratorio Monasterio',
      location: 'Valparaíso, Chile',
      details: 'Herramientas completas para destilación casera de hidrosoles y aceites esenciales. Incluye quemador de cobre, matraces de borosilicato y un manual introductorio a la espectroscopía botánica.',
    },
    {
      id: '5',
      name: 'Infusión Botánica Sueño Profundo',
      category: 'Cuidado Personal',
      subtitle: 'Descanso Natural',
      imagePath: '/producto_infusion.png',
      price: '15,90 €',
      soilRegenScore: '94%',
      carbonOffset: '2.1 kg',
      producer: 'Guardiana del Bosque',
      location: 'Valdivia, Chile',
      details: 'Mezcla floral concentrada de lavanda silvestre, melisa y pasiflora con adaptógenos. Diseñado para calmar el cortisol nocturno y facilitar un descanso profundo y reparador.',
    },
    {
      id: '6',
      name: 'Cosmética Natural Hemp & Herbal',
      category: 'Cuidado Personal',
      subtitle: 'Piel Consciente',
      imagePath: '/producto_cosmetica.png',
      price: '22,90 €',
      soilRegenScore: '97%',
      carbonOffset: '4.1 kg',
      producer: 'Alquimia Dérmica',
      location: 'Santiago, Chile',
      details: 'Emulsión facial nutritiva de amplio espectro, enriquecida con caléndula, aloe vera y extracto de semillas de cáñamo. Hidratación molecular que estimula la regeneración dérmica diaria.',
    },
  ];

  const filteredProducts = selectedCategory === 'Todos'
    ? products
    : products.filter(p => p.category === selectedCategory);

  const handleAddToCart = (name: string) => {
    alert(`Añadido al carrito: ${name}. Iniciando canal de pago regenerativo.`);
  };

  return (
    <div className="relative min-h-[85vh] w-full rounded-3xl overflow-hidden py-12 px-6 bg-grid-pattern">
      {/* Background image of organic apothecary market */}
      <div 
        className="absolute inset-0 bg-cover bg-center bg-no-repeat opacity-20 pointer-events-none mix-blend-lighten scale-105 hover:scale-100 transition-transform duration-10000"
        style={{ backgroundImage: "url('/mercado_vivo_bg.png')" }}
      />
      <div className="absolute inset-0 bg-gradient-to-t from-[#030906] via-black/40 to-[#030906] pointer-events-none" />

      <div className="relative z-10 max-w-6xl mx-auto">
        {/* Header matching exact layout of Screen 2 */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-8 gap-4">
          <div>
            <h2 className="text-3xl md:text-4xl font-extrabold tracking-tight text-white font-serif">
              Marketplace Consciente
            </h2>
            <p className="mt-1.5 text-emerald-glow/65 text-xs md:text-sm font-light max-w-xl">
              Productos que nutren tu cuerpo, tu alma y el planeta.
            </p>
          </div>
          
          <button
            onClick={() => alert('Mostrando catálogo completo de productores')}
            className="px-5 py-2.5 rounded-full text-xs font-bold uppercase tracking-widest text-emerald-bright border border-emerald-glow/20 bg-forest-medium/10 hover:bg-emerald-glow/20 transition-all cursor-pointer shrink-0"
          >
            Ver Todos los Productos
          </button>
        </div>

        {/* Categories Bar matching exact mockup selectors */}
        <div className="mb-10 flex flex-wrap gap-2 justify-center md:justify-start">
          {categories.map(cat => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`px-5 py-2 rounded-full text-xs font-semibold tracking-wider transition-all duration-300 cursor-pointer ${
                selectedCategory === cat
                  ? 'bg-gradient-to-r from-emerald-glow to-emerald-bright text-forest-deep shadow-[0_0_15px_rgba(16,185,129,0.3)]'
                  : 'bg-[#050e0a]/40 text-emerald-glow/70 border border-[#10b981]/15 hover:border-emerald-glow/30 hover:text-emerald-bright'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Carousel/Grid of product cards matching Screen 2 style */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-6 gap-4">
          {filteredProducts.map((p, index) => (
            <motion.div
              key={p.id}
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.08 }}
              className="p-3.5 rounded-3xl bg-[#050e0a]/80 border border-emerald-glow/10 hover:border-emerald-glow/30 transition-all flex flex-col justify-between group cursor-pointer hover:shadow-[0_8px_32px_0_rgba(0,0,0,0.5)]"
            >
              <div>
                {/* Product image with photograph background */}
                <div 
                  onClick={() => setSelectedProduct(p)}
                  className="w-full aspect-[4/3] rounded-2xl bg-cover bg-center mb-4 relative overflow-hidden border border-emerald-glow/5"
                  style={{ backgroundImage: `url('${p.imagePath}')` }}
                >
                  <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                    <span className="text-[10px] uppercase font-bold tracking-widest bg-forest-deep/80 text-white px-3 py-1.5 rounded-full border border-white/10">Ver Ficha</span>
                  </div>
                </div>

                <div className="px-1">
                  <h3 className="text-xs font-bold text-white group-hover:text-emerald-bright transition-colors truncate">
                    {p.name}
                  </h3>
                  <p className="text-[9px] text-emerald-glow/50 font-mono tracking-wider mt-0.5">
                    {p.subtitle}
                  </p>
                </div>
              </div>

              {/* Bottom actions */}
              <div className="mt-4 pt-3 border-t border-emerald-glow/5 flex justify-between items-center px-1">
                <span className="text-[11px] font-bold text-white font-mono">
                  {p.price}
                </span>
                <button
                  onClick={() => handleAddToCart(p.name)}
                  className="p-2 rounded-xl bg-forest-medium/30 text-emerald-glow/70 hover:text-forest-deep hover:bg-emerald-glow transition-all cursor-pointer"
                  title="Añadir al Carrito"
                >
                  <ShoppingCart className="w-3.5 h-3.5" />
                </button>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Discovery Detail Modal */}
      <AnimatePresence>
        {selectedProduct && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelectedProduct(null)}
              className="absolute inset-0 bg-black/80 backdrop-blur-md"
            />
            
            <motion.div
              initial={{ opacity: 0, scale: 0.9, y: 30 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 30 }}
              className="relative w-full max-w-xl max-h-[85vh] overflow-y-auto p-6 md:p-8 rounded-3xl glass-panel-glow border-emerald-glow/20 text-left z-10"
            >
              <button
                onClick={() => setSelectedProduct(null)}
                className="absolute top-4 right-4 p-2 rounded-full hover:bg-forest-medium/50 text-emerald-glow/60 hover:text-emerald-bright transition-colors cursor-pointer"
              >
                <X className="w-6 h-6" />
              </button>

              <div className="flex gap-4 items-center mb-6">
                <div 
                  className="w-20 h-20 rounded-2xl bg-cover bg-center border border-emerald-glow/20"
                  style={{ backgroundImage: `url('${selectedProduct.imagePath}')` }}
                />
                <div>
                  <span className="text-[10px] uppercase font-bold text-amber-glow tracking-wider font-mono">
                    {selectedProduct.category} • {selectedProduct.subtitle}
                  </span>
                  <h3 className="text-lg md:text-xl font-extrabold text-white mt-1">
                    {selectedProduct.name}
                  </h3>
                  <p className="text-[10px] text-emerald-glow/65 flex items-center gap-1 mt-1 font-mono">
                    <Globe className="w-3.5 h-3.5" /> {selectedProduct.producer} • {selectedProduct.location}
                  </p>
                </div>
              </div>

              <div className="space-y-6">
                <div>
                  <h4 className="text-xs font-bold text-emerald-bright uppercase tracking-wider">Detalles Alquímicos</h4>
                  <p className="mt-2 text-emerald-glow/90 text-xs md:text-sm leading-relaxed font-light">
                    {selectedProduct.details}
                  </p>
                </div>

                <div className="p-4 rounded-2xl bg-forest-deep/60 border border-emerald-glow/10 space-y-3">
                  <h4 className="text-[10px] font-bold text-amber-glow uppercase tracking-widest flex items-center gap-2">
                    <HeartHandshake className="w-4 h-4" /> Ecosistema Regenerativo
                  </h4>
                  <div className="grid grid-cols-2 md:grid-cols-3 gap-4 text-center md:text-left pt-1 font-mono">
                    <div>
                      <p className="text-[9px] text-emerald-glow/45 uppercase">Regen. Suelo</p>
                      <p className="text-sm font-bold text-emerald-bright">{selectedProduct.soilRegenScore}</p>
                    </div>
                    <div>
                      <p className="text-[9px] text-emerald-glow/45 uppercase">CO2 Mitigado</p>
                      <p className="text-sm font-bold text-amber-glow">{selectedProduct.carbonOffset}</p>
                    </div>
                  </div>
                </div>

                <div className="flex flex-col sm:flex-row gap-4 items-center justify-between pt-4 border-t border-emerald-glow/10">
                  <div className="text-center sm:text-left">
                    <p className="text-[10px] text-emerald-glow/40 uppercase tracking-widest font-mono">Valor de Intercambio</p>
                    <p className="text-xl font-bold text-white font-mono mt-0.5">{selectedProduct.price}</p>
                  </div>
                  <button
                    onClick={() => {
                      handleAddToCart(selectedProduct.name);
                      setSelectedProduct(null);
                    }}
                    className="w-full sm:w-auto px-8 py-3.5 rounded-full font-bold text-xs uppercase tracking-widest text-forest-deep bg-gradient-to-r from-emerald-glow to-amber-glow hover:shadow-[0_0_20px_rgba(245,158,11,0.4)] transition-all cursor-pointer"
                  >
                    Comprar Producto
                  </button>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}
