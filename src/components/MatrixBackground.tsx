import React, { useEffect, useRef } from 'react';

function getColumns(width: number, fontSize: number) {
  if (width < 480) return Math.floor(width / (fontSize * 1.2)); // mobile optimization
  if (width < 768) return Math.floor(width / (fontSize * 1.1)); // tablet optimization
  if (width < 1024) return Math.floor(width / (fontSize * 0.95)); // small desktop
  return Math.floor(width / (fontSize * 0.85)); // large desktop
}

export default function MatrixBackground() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const animationRef = useRef<number | null>(null);
  const dropsRef = useRef<number[]>([]);
  const columnsRef = useRef<number>(0);
  const fontSize = window.innerWidth < 768 ? 14 : 18; // Responsive font size

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    function resizeCanvas() {
      if (!canvas || !ctx) return;
      const dpr = window.devicePixelRatio || 1;
      canvas.width = window.innerWidth * dpr;
      canvas.height = window.innerHeight * dpr;
      ctx.setTransform(1, 0, 0, 1, 0, 0);
      ctx.scale(dpr, dpr);
      columnsRef.current = getColumns(window.innerWidth, fontSize);
      dropsRef.current = Array(columnsRef.current).fill(1);
    }

    resizeCanvas();
    window.addEventListener('resize', resizeCanvas);

    // Pause animation when tab is inactive for better performance
    let running = true;
    const handleVisibility = () => { 
      running = !document.hidden; 
      if (running && !animationRef.current) {
        animationRef.current = requestAnimationFrame(draw);
      }
    };
    document.addEventListener('visibilitychange', handleVisibility);

    // Enhanced character set for more variety
    const chars = '01アイウエオカキクケコサシスセソタチツテトナニヌネノハヒフヘホマミムメモヤユヨラリルレロワヲン';
    const charArray = chars.split('');

    function draw() {
      if (!canvas || !ctx) {
        animationRef.current = requestAnimationFrame(draw);
        return;
      }
      if (!running) {
        animationRef.current = requestAnimationFrame(draw);
        return;
      }

      ctx.save();
      // Make opacity even lower for subtlety
      const opacity = window.innerWidth < 768 ? 0.07 : 0.13;
      ctx.globalAlpha = opacity;
      ctx.fillStyle = 'rgba(0, 0, 0, 0.1)';
      ctx.fillRect(0, 0, canvas.width, canvas.height);
      ctx.restore();

      for (let i = 0; i < columnsRef.current; i++) {
        // Use a more muted gradient
        const grad = ctx.createLinearGradient(0, 0, 0, canvas.height);
        grad.addColorStop(0, '#1de9b6'); // softer green
        grad.addColorStop(0.3, '#38bdf8'); // cyan
        grad.addColorStop(0.6, '#6366f1'); // muted purple
        grad.addColorStop(0.8, '#06b6d4'); // darker cyan
        grad.addColorStop(1, '#1de9b6'); // back to green
        ctx.fillStyle = grad;

        // Responsive font size
        const currentFontSize = window.innerWidth < 768 ? 14 : 18;
        ctx.font = `bold ${currentFontSize}px 'Fira Mono', 'Consolas', 'Monaco', monospace`;

        const text = charArray[Math.floor(Math.random() * charArray.length)];
        const px = i * currentFontSize;
        const py = dropsRef.current[i] * currentFontSize;

        ctx.globalAlpha = 0.5 + Math.random() * 0.2; // lower alpha for subtlety
        ctx.fillText(text, px, py);

        if (py > (canvas ? canvas.height : 0) && Math.random() > 0.975) {
          dropsRef.current[i] = 0;
        }
        dropsRef.current[i]++;
      }

      // Slow down animation for subtle effect
      const frameDelay = window.innerWidth < 768 ? 80 : 50;
      setTimeout(() => {
        animationRef.current = requestAnimationFrame(draw);
      }, frameDelay);
    }

    animationRef.current = requestAnimationFrame(draw);

    return () => {
      if (animationRef.current) cancelAnimationFrame(animationRef.current);
      window.removeEventListener('resize', resizeCanvas);
      document.removeEventListener('visibilitychange', handleVisibility);
    };
  }, [fontSize]);

  return (
    <canvas
      ref={canvasRef}
      className="fixed inset-0 z-0 opacity-30"
      style={{ pointerEvents: 'none', zIndex: 0 }}
      aria-hidden="true"
    />
  );
}