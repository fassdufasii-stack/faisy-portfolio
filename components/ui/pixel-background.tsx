import React, { useEffect, useRef } from 'react';

export const PixelBackground: React.FC = () => {
    const canvasRef = useRef<HTMLCanvasElement>(null);

    useEffect(() => {
        const canvas = canvasRef.current;
        if (!canvas) return;

        const ctx = canvas.getContext('2d');
        if (!ctx) return;

        let animationFrameId: number;
        let width = window.innerWidth;
        let height = window.innerHeight;

        const resize = () => {
            width = window.innerWidth;
            height = window.innerHeight;
            canvas.width = width;
            canvas.height = height;
        };

        window.addEventListener('resize', resize);
        resize();

        // Pixel-perfect rounding
        const p = (val: number) => Math.floor(val);

        // Stars
        const stars = Array.from({ length: 80 }).map(() => ({
            x: Math.random() * width,
            y: Math.random() * height,
            size: Math.random() * 2 + 1,
            opacity: Math.random(),
            twinkleSpeed: Math.random() * 0.01 + 0.005,
        }));

        // Particles
        const particles = Array.from({ length: 15 }).map(() => ({
            x: Math.random() * width,
            y: Math.random() * height,
            size: Math.random() * 3 + 2,
            speedX: (Math.random() - 0.5) * 0.3,
            speedY: (Math.random() - 0.5) * 0.3,
            opacity: Math.random() * 0.3 + 0.1,
        }));

        const render = () => {
            ctx.clearRect(0, 0, width, height);

            // 2. Stars
            stars.forEach(star => {
                star.opacity += star.twinkleSpeed;
                if (star.opacity > 1 || star.opacity < 0.2) {
                    star.twinkleSpeed *= -1;
                }
                ctx.fillStyle = `rgba(255, 255, 255, ${star.opacity})`;
                ctx.fillRect(p(star.x), p(star.y), p(star.size), p(star.size));
            });

            // 3. Particles
            particles.forEach(pt => {
                pt.x += pt.speedX;
                pt.y += pt.speedY;

                if (pt.x < 0) pt.x = width;
                if (pt.x > width) pt.x = 0;
                if (pt.y < 0) pt.y = height;
                if (pt.y > height) pt.y = 0;

                ctx.fillStyle = `rgba(16, 185, 129, ${pt.opacity})`; // Primary color
                ctx.fillRect(p(pt.x), p(pt.y), p(pt.size), p(pt.size));
            });

            // 4. Grid texture at bottom
            const gridSize = 40;
            const gridRows = 8;
            const startY = height - (gridSize * gridRows);

            const shimmer = Math.sin(Date.now() / 1000) * 0.01 + 0.02;
            ctx.strokeStyle = `rgba(139, 92, 246, ${shimmer})`; // Subtle secondary glow
            ctx.lineWidth = 1;

            for (let i = 0; i <= gridRows; i++) {
                const y = startY + i * gridSize;
                ctx.beginPath();
                ctx.moveTo(0, p(y));
                ctx.lineTo(width, p(y));
                ctx.stroke();
            }
            for (let x = 0; x < width; x += gridSize) {
                ctx.beginPath();
                ctx.moveTo(p(x), startY);
                ctx.lineTo(p(x), height);
                ctx.stroke();
            }

            // 5. Neon glow at the bottom grid line
            const neonGlow = Math.sin(Date.now() / 1500) * 0.05 + 0.1;
            const neonGradient = ctx.createLinearGradient(0, height - 100, 0, height);
            neonGradient.addColorStop(0, 'transparent');
            neonGradient.addColorStop(1, `rgba(16, 185, 129, ${neonGlow})`);
            ctx.fillStyle = neonGradient;
            ctx.fillRect(0, height - 200, width, 200);

            animationFrameId = requestAnimationFrame(render);
        };

        render();

        return () => {
            cancelAnimationFrame(animationFrameId);
            window.removeEventListener('resize', resize);
        };
    }, []);

    return (
        <div className="fixed inset-0 pointer-events-none z-[-1] overflow-hidden">
            <canvas ref={canvasRef} className="w-full h-full block" />
            <div className="absolute inset-0 bg-black/30 z-[1]"></div>
        </div>
    );
};
