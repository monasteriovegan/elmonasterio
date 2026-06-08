'use client';

import React from 'react';
import { motion } from 'framer-motion';

export default function VinesOverlay() {
  return (
    <div className="fixed inset-0 w-full h-full pointer-events-none z-20 overflow-hidden">
      {/* Top Left Corner Vine */}
      <motion.svg
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 0.28, scale: 1 }}
        transition={{ duration: 1.5, ease: 'easeOut' }}
        className="absolute top-0 left-0 w-48 md:w-72 h-48 md:h-72 text-emerald-bright"
        viewBox="0 0 200 200"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.2"
        strokeLinecap="round"
        strokeLinejoin="round"
        style={{ filter: 'drop-shadow(0px 0px 8px rgba(16, 185, 129, 0.45))' }}
      >
        {/* Main branch path */}
        <path d="M 0 0 C 40 10, 80 40, 100 80 C 110 100, 105 130, 80 150 C 65 160, 40 150, 30 130 C 20 110, 35 85, 60 80 C 80 75, 110 90, 120 110 C 130 130, 125 160, 150 180 C 160 190, 180 195, 200 200" />
        
        {/* Secondary branch 1 */}
        <path d="M 50 22 C 70 30, 100 20, 120 5" />
        {/* Secondary branch 2 */}
        <path d="M 100 80 C 130 85, 160 70, 175 50" />
        
        {/* Leaf shapes along the path */}
        {/* Leaf 1 */}
        <path d="M 25 10 C 20 5, 30 0, 35 5 C 40 10, 30 15, 25 10 Z" fill="currentColor" fillOpacity="0.1" />
        {/* Leaf 2 */}
        <path d="M 60 30 C 70 25, 75 35, 70 40 C 65 45, 55 35, 60 30 Z" fill="currentColor" fillOpacity="0.1" />
        {/* Leaf 3 */}
        <path d="M 90 60 C 95 50, 105 50, 100 65 C 95 80, 85 70, 90 60 Z" fill="currentColor" fillOpacity="0.1" />
        {/* Leaf 4 */}
        <path d="M 106 100 C 115 95, 120 105, 115 110 C 110 115, 100 105, 106 100 Z" fill="currentColor" fillOpacity="0.1" />
        {/* Leaf 5 */}
        <path d="M 80 140 C 90 145, 85 155, 75 150 C 65 145, 70 135, 80 140 Z" fill="currentColor" fillOpacity="0.1" />
        {/* Leaf 6 */}
        <path d="M 125 120 C 135 115, 140 125, 135 130 C 130 135, 120 125, 125 120 Z" fill="currentColor" fillOpacity="0.1" />
        {/* Leaf 7 */}
        <path d="M 160 185 C 170 180, 175 190, 170 195 C 165 200, 155 190, 160 185 Z" fill="currentColor" fillOpacity="0.1" />
      </motion.svg>

      {/* Top Right Corner Vine */}
      <motion.svg
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 0.22, scale: 1 }}
        transition={{ duration: 1.5, ease: 'easeOut', delay: 0.2 }}
        className="absolute top-0 right-0 w-40 md:w-60 h-40 md:h-60 text-amber-glow"
        viewBox="0 0 200 200"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.2"
        strokeLinecap="round"
        strokeLinejoin="round"
        style={{ filter: 'drop-shadow(0px 0px 8px rgba(245, 158, 11, 0.35))' }}
      >
        {/* Mirror path */}
        <path d="M 200 0 C 160 10, 120 40, 100 80 C 90 100, 95 130, 120 150 C 135 160, 160 150, 170 130 C 180 110, 165 85, 140 80 C 120 75, 90 90, 80 110 C 70 130, 75 160, 50 180 C 40 190, 20 195, 0 200" />
        
        {/* Leaf shapes */}
        {/* Leaf 1 */}
        <path d="M 175 10 C 180 5, 170 0, 165 5 C 160 10, 170 15, 175 10 Z" fill="currentColor" fillOpacity="0.1" />
        {/* Leaf 2 */}
        <path d="M 140 30 C 130 25, 125 35, 130 40 C 135 45, 145 35, 140 30 Z" fill="currentColor" fillOpacity="0.1" />
        {/* Leaf 3 */}
        <path d="M 110 60 C 105 50, 95 50, 100 65 C 105 80, 115 70, 110 60 Z" fill="currentColor" fillOpacity="0.1" />
        {/* Leaf 4 */}
        <path d="M 94 100 C 85 95, 80 105, 85 110 C 90 115, 100 105, 94 100 Z" fill="currentColor" fillOpacity="0.1" />
      </motion.svg>
    </div>
  );
}
