'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';

export default function PromoBanner() {
    const [timeLeft, setTimeLeft] = useState({
        days: 3, hours: 12, minutes: 45, seconds: 30,
    });

    useEffect(() => {
        const timer = setInterval(() => {
            setTimeLeft((prev) => {
                let { days, hours, minutes, seconds } = prev;
                seconds--;
                if (seconds < 0) { seconds = 59; minutes--; }
                if (minutes < 0) { minutes = 59; hours--; }
                if (hours < 0) { hours = 23; days--; }
                if (days < 0) { days = 0; hours = 0; minutes = 0; seconds = 0; }
                return { days, hours, minutes, seconds };
            });
        }, 1000);
        return () => clearInterval(timer);
    }, []);

    const pad = (n: number) => n.toString().padStart(2, '0');

    return (
        <section className="relative overflow-hidden" style={{ paddingTop: '100px', paddingBottom: '100px' }}>
            <motion.div
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="container-custom"
            >
                <div
                    className="relative rounded-2xl overflow-hidden"
                    style={{
                        background: 'linear-gradient(135deg, #1a0a35 0%, #7B2FBE 50%, #0044CC 100%)',
                        padding: '64px 48px',
                    }}
                >
                    <div className="absolute inset-0 noise-bg" />
                    <div className="absolute inset-0 grid-bg opacity-20" />
                    <div
                        className="absolute -top-20 -right-20 w-80 h-80 rounded-full pointer-events-none"
                        style={{ background: 'radial-gradient(circle, rgba(224,64,251,0.3), transparent 60%)', filter: 'blur(60px)' }}
                    />

                    <div className="relative z-10 flex flex-col lg:flex-row items-center justify-between" style={{ gap: '48px' }}>
                        <div className="text-center lg:text-left">
                            <div
                                className="inline-block rounded-full text-xs font-bold uppercase tracking-widest"
                                style={{
                                    background: 'rgba(255,255,255,0.15)',
                                    color: 'white',
                                    fontFamily: "'Rajdhani', sans-serif",
                                    padding: '8px 20px',
                                    marginBottom: '28px',
                                }}
                            >
                                ⚡ Flash Sale
                            </div>

                            <h2
                                className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white"
                                style={{ fontFamily: "'Orbitron', sans-serif", marginBottom: '20px' }}
                            >
                                Até 30% OFF
                            </h2>

                            <p className="text-lg sm:text-xl text-white/80" style={{ fontFamily: "'Rajdhani', sans-serif", marginBottom: '12px' }}>
                                em Laptops seleccionados
                            </p>

                            <p className="text-sm text-white/50" style={{ fontFamily: "'Inter', sans-serif" }}>
                                Oferta válida por tempo limitado. Aproveite!
                            </p>
                        </div>

                        <div className="flex flex-col items-center" style={{ gap: '36px' }}>
                            {/* Countdown */}
                            <div className="flex" style={{ gap: '16px' }}>
                                {[
                                    { value: pad(timeLeft.days), label: 'Dias' },
                                    { value: pad(timeLeft.hours), label: 'Horas' },
                                    { value: pad(timeLeft.minutes), label: 'Min' },
                                    { value: pad(timeLeft.seconds), label: 'Seg' },
                                ].map(({ value, label }) => (
                                    <div key={label} className="flex flex-col items-center">
                                        <div
                                            className="w-16 h-16 sm:w-20 sm:h-20 rounded-xl flex items-center justify-center text-2xl sm:text-3xl font-bold text-white"
                                            style={{
                                                background: 'rgba(0,0,0,0.3)',
                                                backdropFilter: 'blur(10px)',
                                                border: '1px solid rgba(255,255,255,0.15)',
                                                fontFamily: "'Orbitron', sans-serif",
                                            }}
                                        >
                                            {value}
                                        </div>
                                        <span className="text-[10px] uppercase tracking-wider text-white/50" style={{ fontFamily: "'Rajdhani', sans-serif", marginTop: '12px' }}>
                                            {label}
                                        </span>
                                    </div>
                                ))}
                            </div>

                            <Link
                                href="/loja?badge=Promoção"
                                className="rounded-lg text-sm font-bold uppercase tracking-wider transition-all duration-300 hover:scale-105"
                                style={{
                                    background: 'white',
                                    color: '#7B2FBE',
                                    fontFamily: "'Rajdhani', sans-serif",
                                    boxShadow: '0 4px 20px rgba(0,0,0,0.3)',
                                    padding: '16px 40px',
                                }}
                            >
                                Ver Ofertas →
                            </Link>
                        </div>
                    </div>
                </div>
            </motion.div>
        </section>
    );
}
