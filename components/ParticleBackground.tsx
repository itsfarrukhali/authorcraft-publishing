"use client";

import { useEffect, useRef } from "react";

interface Particle {
    x: number;
    y: number;
    radius: number;
    opacity: number;
    vx: number;
    vy: number;
    maxOpacity: number;
}

export default function ParticleBackground() {
    const canvasRef = useRef<HTMLCanvasElement>(null);

    useEffect(() => {
        const canvas = canvasRef.current;
        if (!canvas) return;

        const ctx = canvas.getContext("2d");
        if (!ctx) return;

        let animId: number;
        const particles: Particle[] = [];
        const PARTICLE_COUNT = 60;

        const resize = () => {
            canvas.width = window.innerWidth;
            canvas.height = window.innerHeight;
        };

        const createParticle = (): Particle => ({
            x: Math.random() * canvas.width,
            y: Math.random() * canvas.height,
            radius: Math.random() * 3 + 0.5,
            opacity: 0,
            vx: (Math.random() - 0.5) * 0.3,
            vy: (Math.random() - 0.5) * 0.3,
            maxOpacity: Math.random() * 0.6 + 0.1,
        });

        resize();
        window.addEventListener("resize", resize);

        for (let i = 0; i < PARTICLE_COUNT; i++) {
            particles.push(createParticle());
        }

        let frame = 0;

        const animate = () => {
            ctx.clearRect(0, 0, canvas.width, canvas.height);
            frame++;

            particles.forEach((p, i) => {
                p.x += p.vx;
                p.y += p.vy;

                // Fade in/out
                const cycle = (frame / 300 + i / PARTICLE_COUNT) % 1;
                if (cycle < 0.5) {
                    p.opacity = Math.min(p.maxOpacity, p.opacity + 0.003);
                } else {
                    p.opacity = Math.max(0, p.opacity - 0.002);
                }

                // Wrap around
                if (p.x < -10) p.x = canvas.width + 10;
                if (p.x > canvas.width + 10) p.x = -10;
                if (p.y < -10) p.y = canvas.height + 10;
                if (p.y > canvas.height + 10) p.y = -10;

                // Draw bokeh circle
                const gradient = ctx.createRadialGradient(p.x, p.y, 0, p.x, p.y, p.radius * 2);
                gradient.addColorStop(0, `rgba(201, 168, 76, ${p.opacity})`);
                gradient.addColorStop(0.5, `rgba(201, 168, 76, ${p.opacity * 0.5})`);
                gradient.addColorStop(1, `rgba(201, 168, 76, 0)`);

                ctx.beginPath();
                ctx.arc(p.x, p.y, p.radius * 2, 0, Math.PI * 2);
                ctx.fillStyle = gradient;
                ctx.fill();
            });

            animId = requestAnimationFrame(animate);
        };

        animate();

        return () => {
            cancelAnimationFrame(animId);
            window.removeEventListener("resize", resize);
        };
    }, []);

    return (
        <canvas
            ref={canvasRef}
            className="absolute inset-0 pointer-events-none"
            style={{ opacity: 0.8 }}
        />
    );
}
