'use client';

import React, { useEffect, useRef } from 'react';

interface Fairy {
  x: number;
  y: number;
  vx: number;
  vy: number;
  size: number;
  baseSize: number;
  alpha: number;
  pulseSpeed: number;
  color: string;
  angle: number;
  angleSpeed: number;
}

interface Rune {
  x: number;
  y: number;
  vy: number;
  char: string;
  size: number;
  alpha: number;
  pulseSpeed: number;
  pulseAngle: number;
  rotation: number;
  rotationSpeed: number;
}

export default function ElvenFairies() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const mouseRef = useRef<{ x: number; y: number; active: boolean }>({ x: 0, y: 0, active: false });

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animationId: number;
    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);

    const fairies: Fairy[] = [];
    const runes: Rune[] = [];

    const runeChars = [
      'ᚠ', 'ᚢ', 'ᚦ', 'ᚩ', 'ᚱ', 'ᚳ', 'ᚷ', 'ᚹ', 'ᚺ', 'ᚾ',
      'ᛁ', 'ᛃ', 'ᛇ', 'ᛈ', 'ᛉ', 'ᛊ', 'ᛏ', 'ᛒ', 'ᛖ', 'ᛗ',
      'ᛚ', 'ᛜ', 'ᛞ', 'ᛟ'
    ];

    const fairyColors = [
      'rgba(245, 158, 11, ', // Golden
      'rgba(16, 185, 129, ', // Emerald
      'rgba(34, 211, 238, ', // Turquoise
    ];

    // Initialize fairies
    const fairyCount = Math.min(35, Math.floor((width * height) / 35000));
    for (let i = 0; i < fairyCount; i++) {
      const size = Math.random() * 3.5 + 1.5;
      fairies.push({
        x: Math.random() * width,
        y: Math.random() * height,
        vx: Math.random() * 0.4 - 0.2,
        vy: -(Math.random() * 0.5 + 0.3),
        size,
        baseSize: size,
        alpha: Math.random() * 0.5 + 0.3,
        pulseSpeed: Math.random() * 0.03 + 0.01,
        color: fairyColors[Math.floor(Math.random() * fairyColors.length)],
        angle: Math.random() * Math.PI * 2,
        angleSpeed: Math.random() * 0.02 + 0.01,
      });
    }

    // Initialize runes
    const runeCount = Math.min(15, Math.floor((width * height) / 90000));
    for (let i = 0; i < runeCount; i++) {
      runes.push({
        x: Math.random() * width,
        y: Math.random() * height,
        vy: -(Math.random() * 0.15 + 0.08),
        char: runeChars[Math.floor(Math.random() * runeChars.length)],
        size: Math.random() * 6 + 10, // 10px to 16px
        alpha: Math.random() * 0.06 + 0.02, // Very subtle transparency
        pulseSpeed: Math.random() * 0.015 + 0.005,
        pulseAngle: Math.random() * Math.PI * 2,
        rotation: Math.random() * Math.PI * 2,
        rotationSpeed: (Math.random() * 0.008 - 0.004),
      });
    }

    // Resize Handler
    const handleResize = () => {
      if (!canvas) return;
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    };
    window.addEventListener('resize', handleResize);

    // Mouse Listeners
    const handleMouseMove = (e: MouseEvent) => {
      mouseRef.current.x = e.clientX;
      mouseRef.current.y = e.clientY;
      mouseRef.current.active = true;
    };

    const handleMouseLeave = () => {
      mouseRef.current.active = false;
    };

    window.addEventListener('mousemove', handleMouseMove);
    document.addEventListener('mouseleave', handleMouseLeave);

    // Animation Loop
    const animate = () => {
      ctx.clearRect(0, 0, width, height);

      // Render & Update Runes (Parallax background layer)
      ctx.textBaseline = 'middle';
      ctx.textAlign = 'center';
      for (let i = 0; i < runes.length; i++) {
        const r = runes[i];
        
        // Update position
        r.y += r.vy;
        r.pulseAngle += r.pulseSpeed;
        r.rotation += r.rotationSpeed;

        // Reset if out of screen
        if (r.y < -30) {
          r.y = height + 30;
          r.x = Math.random() * width;
        }

        // Draw rune with rotation
        ctx.save();
        ctx.translate(r.x, r.y);
        ctx.rotate(r.rotation);
        const currentAlpha = r.alpha * (0.6 + Math.sin(r.pulseAngle) * 0.4);
        ctx.fillStyle = `rgba(245, 158, 11, ${currentAlpha})`;
        ctx.font = `${r.size}px monospace`;
        ctx.fillText(r.char, 0, 0);
        ctx.restore();
      }

      // Render & Update Fairies (Bioluminescent floating points)
      for (let i = 0; i < fairies.length; i++) {
        const f = fairies[i];

        // Update position (adding slight sinusoidal sway)
        f.angle += f.angleSpeed;
        f.x += f.vx + Math.sin(f.angle) * 0.15;
        f.y += f.vy;

        // Mouse avoidance physics
        const mouse = mouseRef.current;
        if (mouse.active) {
          const dx = f.x - mouse.x;
          const dy = f.y - mouse.y;
          const distance = Math.hypot(dx, dy);
          const forceRadius = 130;

          if (distance < forceRadius) {
            // Calculate force pushing away
            const force = (forceRadius - distance) / forceRadius;
            const angle = Math.atan2(dy, dx);
            f.x += Math.cos(angle) * force * 3;
            f.y += Math.sin(angle) * force * 3;
          }
        }

        // Reset if out of screen
        if (f.y < -10) {
          f.y = height + 10;
          f.x = Math.random() * width;
          f.vy = -(Math.random() * 0.5 + 0.3);
        }
        if (f.x < -10) f.x = width + 10;
        if (f.x > width + 10) f.x = -10;

        // Size pulsing
        f.size = f.baseSize * (0.85 + Math.sin(f.angle) * 0.25);
        const currentAlpha = f.alpha * (0.7 + Math.sin(f.angle * 1.5) * 0.3);

        // Draw outer bioluminescent halo
        const gradient = ctx.createRadialGradient(f.x, f.y, 0, f.x, f.y, f.size * 5);
        gradient.addColorStop(0, f.color + `${currentAlpha})`);
        gradient.addColorStop(0.3, f.color + `${currentAlpha * 0.3})`);
        gradient.addColorStop(1, f.color + '0)');

        ctx.fillStyle = gradient;
        ctx.beginPath();
        ctx.arc(f.x, f.y, f.size * 5, 0, Math.PI * 2);
        ctx.fill();

        // Draw solid bright core
        ctx.fillStyle = `rgba(255, 255, 255, ${currentAlpha * 0.95})`;
        ctx.beginPath();
        ctx.arc(f.x, f.y, f.size * 0.7, 0, Math.PI * 2);
        ctx.fill();
      }

      animationId = requestAnimationFrame(animate);
    };

    animate();

    // Clean up
    return () => {
      cancelAnimationFrame(animationId);
      window.removeEventListener('resize', handleResize);
      window.removeEventListener('mousemove', handleMouseMove);
      document.removeEventListener('mouseleave', handleMouseLeave);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="fixed inset-0 w-full h-full pointer-events-none z-0"
      style={{ mixBlendMode: 'screen' }}
    />
  );
}
