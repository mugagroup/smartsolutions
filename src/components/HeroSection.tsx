'use client';

import { useEffect, useRef } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { ChevronDown, Zap, Shield, Truck } from 'lucide-react';

export default function HeroSection() {
    const canvasRef = useRef<HTMLCanvasElement>(null);

    useEffect(() => {
        const canvas = canvasRef.current;
        if (!canvas) return;
        const ctx = canvas.getContext('2d');
        if (!ctx) return;

        let animationId: number;
        const particles: Array<{
            x: number; y: number; vx: number; vy: number; size: number; opacity: number; color: string;
        }> = [];

        const resize = () => {
            canvas.width = window.innerWidth;
            canvas.height = window.innerHeight;
        };
        resize();
        window.addEventListener('resize', resize);

        const colors = ['rgba(123,47,190,', 'rgba(199,125,255,', 'rgba(155,89,182,', 'rgba(224,64,251,'];
        for (let i = 0; i < 50; i++) {
            particles.push({
                x: Math.random() * canvas.width,
                y: Math.random() * canvas.height,
                vx: (Math.random() - 0.5) * 0.3,
                vy: (Math.random() - 0.5) * 0.3,
                size: Math.random() * 2 + 0.5,
                opacity: Math.random() * 0.4 + 0.1,
                color: colors[Math.floor(Math.random() * colors.length)],
            });
        }

        const animate = () => {
            ctx.clearRect(0, 0, canvas.width, canvas.height);
            particles.forEach((p) => {
                p.x += p.vx;
                p.y += p.vy;
                if (p.x < 0) p.x = canvas.width;
                if (p.x > canvas.width) p.x = 0;
                if (p.y < 0) p.y = canvas.height;
                if (p.y > canvas.height) p.y = 0;
                ctx.beginPath();
                ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
                ctx.fillStyle = p.color + p.opacity + ')';
                ctx.fill();
            });
            animationId = requestAnimationFrame(animate);
        };
        animate();

        return () => {
            cancelAnimationFrame(animationId);
            window.removeEventListener('resize', resize);
        };
    }, []);

    return (
        <section className="relative min-h-[100svh] flex items-center overflow-hidden">
            {/* Animated gradient bg */}
            <div className="absolute inset-0 gradient-bg-animated" />
            <div className="absolute inset-0 grid-bg" />
            <canvas ref={canvasRef} className="absolute inset-0 z-[1]" />

            {/* Radial glow */}
            <div
                className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 pointer-events-none z-[2]"
                style={{
                    width: '900px',
                    height: '900px',
                    background: 'radial-gradient(circle, rgba(123,47,190,0.18) 0%, transparent 60%)',
                }}
            />

            {/* Content */}
            <div className="container-custom relative z-10" style={{ paddingTop: '140px', paddingBottom: '100px' }}>
                <div className="grid grid-cols-1 lg:grid-cols-2 items-center" style={{ gap: '64px' }}>

                    {/* Left — Text Content */}
                    <motion.div
                        initial={{ opacity: 0, x: -40 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.8 }}
                        className="text-center lg:text-left"
                    >
                        {/* Badge */}
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.3 }}
                            className="inline-flex items-center rounded-full"
                            style={{
                                background: 'rgba(123,47,190,0.15)',
                                border: '1px solid rgba(123,47,190,0.3)',
                                padding: '10px 20px',
                                gap: '10px',
                                marginBottom: '36px',
                            }}
                        >
                            <span className="w-2 h-2 rounded-full bg-green-400 animate-pulse" />
                            <span className="text-[11px] sm:text-xs font-medium uppercase tracking-widest" style={{ color: '#C77DFF', fontFamily: "'Rajdhani', sans-serif" }}>
                                Novidades Disponíveis
                            </span>
                        </motion.div>

                        {/* Heading */}
                        <motion.h1
                            initial={{ opacity: 0, y: 30 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.4, duration: 0.8 }}
                            className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold leading-[1.1]"
                            style={{ fontFamily: "'Orbitron', sans-serif", marginBottom: '32px' }}
                        >
                            <span className="text-white">O Futuro da</span>
                            <br />
                            <span className="gradient-text">Tecnologia</span>
                            <br />
                            <span className="text-white">Está Aqui</span>
                        </motion.h1>

                        {/* Description */}
                        <motion.p
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.6 }}
                            className="text-base sm:text-lg md:text-xl max-w-xl mx-auto lg:mx-0 leading-relaxed"
                            style={{ color: '#AAAACC', fontFamily: "'Rajdhani', sans-serif", marginBottom: '44px' }}
                        >
                            Os melhores electrónicos, com garantia e suporte local. Entregues directamente em Maputo e arredores.
                        </motion.p>

                        {/* Buttons */}
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.8 }}
                            className="flex flex-col sm:flex-row justify-center lg:justify-start"
                            style={{ gap: '16px', marginBottom: '56px' }}
                        >
                            <Link href="/loja" className="btn-primary text-center" style={{ padding: '16px 36px' }}>
                                Explorar Loja
                            </Link>
                            <Link href="/loja?badge=Promoção" className="btn-outline text-center" style={{ padding: '16px 36px' }}>
                                Ver Promoções
                            </Link>
                        </motion.div>

                        {/* Stats */}
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: 1.0 }}
                            className="flex justify-center lg:justify-start"
                            style={{ gap: '48px', marginBottom: '44px' }}
                        >
                            {[
                                { value: '500+', label: 'Produtos' },
                                { value: '2K+', label: 'Clientes' },
                                { value: '24h', label: 'Entrega' },
                            ].map(({ value, label }) => (
                                <div key={label} className="flex flex-col items-center lg:items-start">
                                    <span className="text-xl sm:text-2xl md:text-3xl font-bold" style={{ fontFamily: "'Orbitron', sans-serif", color: '#C77DFF' }}>{value}</span>
                                    <span className="text-[10px] sm:text-xs uppercase tracking-wider" style={{ color: '#8888AA', fontFamily: "'Rajdhani', sans-serif", marginTop: '8px' }}>{label}</span>
                                </div>
                            ))}
                        </motion.div>

                        {/* Feature chips */}
                        <motion.div
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            transition={{ delay: 1.2 }}
                            className="flex flex-wrap justify-center lg:justify-start"
                            style={{ gap: '12px' }}
                        >
                            {[
                                { icon: Zap, text: 'Entrega Rápida' },
                                { icon: Shield, text: 'Garantia Local' },
                                { icon: Truck, text: 'Envio Grátis 5K+' },
                            ].map(({ icon: Icon, text }) => (
                                <div
                                    key={text}
                                    className="flex items-center rounded-full text-xs"
                                    style={{
                                        background: 'rgba(13,13,26,0.6)',
                                        backdropFilter: 'blur(8px)',
                                        border: '1px solid rgba(123,47,190,0.2)',
                                        color: '#AAAACC',
                                        fontFamily: "'Rajdhani', sans-serif",
                                        padding: '10px 18px',
                                        gap: '8px',
                                    }}
                                >
                                    <Icon size={14} style={{ color: '#C77DFF' }} />
                                    {text}
                                </div>
                            ))}
                        </motion.div>
                    </motion.div>

                    {/* Right — Hero Image (no background!) */}
                    <motion.div
                        initial={{ opacity: 0, x: 60 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ duration: 1, delay: 0.5 }}
                        className="relative hidden md:flex items-center justify-center"
                    >
                        {/* Soft purple glow behind the image */}
                        <div
                            className="absolute pointer-events-none"
                            style={{
                                width: '500px',
                                height: '500px',
                                borderRadius: '50%',
                                background: 'radial-gradient(circle, rgba(123,47,190,0.25) 0%, transparent 70%)',
                                filter: 'blur(60px)',
                            }}
                        />

                        {/* Floating animation on the image */}
                        <motion.div
                            animate={{ y: [0, -15, 0] }}
                            transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut' }}
                            className="relative z-10"
                        >
                            <Image
                                src="/images/hero-new-gadgets.png"
                                alt="Electrónicos de alta qualidade"
                                width={650}
                                height={550}
                                className="w-full h-auto"
                                style={{
                                    maxWidth: '580px',
                                    filter: 'drop-shadow(0 20px 40px rgba(123,47,190,0.3))',
                                }}
                                priority
                            />
                        </motion.div>
                    </motion.div>
                </div>
            </div>

            {/* Scroll indicator */}
            <div className="absolute left-1/2 z-10" style={{ bottom: '32px', animation: 'bounce-arrow 2s ease-in-out infinite' }}>
                <ChevronDown size={24} style={{ color: '#C77DFF' }} />
            </div>
        </section>
    );
}
