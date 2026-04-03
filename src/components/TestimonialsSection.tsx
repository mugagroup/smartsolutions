'use client';

import { motion } from 'framer-motion';
import { Star, Quote } from 'lucide-react';
import { testimonials } from '@/data/products';

const containerVariants = {
    hidden: {},
    visible: { transition: { staggerChildren: 0.15 } },
};

const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.5 } },
};

export default function TestimonialsSection() {
    return (
        <section className="relative" style={{ background: '#0A0A0F', paddingTop: '120px', paddingBottom: '120px' }}>
            <div className="absolute inset-0 grid-bg opacity-30" />

            <div
                className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[400px] h-[400px] md:w-[600px] md:h-[600px] pointer-events-none"
                style={{ background: 'radial-gradient(circle, rgba(123,47,190,0.08) 0%, transparent 60%)' }}
            />

            <div className="container-custom relative z-10">
                {/* ── Heading ── */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="text-center"
                    style={{ marginBottom: '80px' }}
                >
                    <h2
                        className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold"
                        style={{ fontFamily: "'Orbitron', sans-serif", marginBottom: '24px' }}
                    >
                        O Que Dizem os Nossos <span className="gradient-text">Clientes</span>
                    </h2>
                    <p className="text-sm sm:text-base md:text-lg max-w-xl mx-auto leading-relaxed text-center" style={{ color: '#8888AA', fontFamily: "'Rajdhani', sans-serif" }}>
                        A satisfação dos nossos clientes é a nossa maior motivação
                    </p>
                </motion.div>

                {/* ── Cards ── */}
                <motion.div
                    variants={containerVariants}
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true, margin: '-50px' }}
                    className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4"
                    style={{ gap: '32px' }}
                >
                    {testimonials.map((t) => (
                        <motion.div
                            key={t.id}
                            variants={itemVariants}
                            className="relative rounded-xl transition-all duration-500 group card-hover flex flex-col"
                            style={{
                                background: 'linear-gradient(135deg, rgba(13,13,26,0.8), rgba(17,17,34,0.6))',
                                border: '1px solid rgba(123,47,190,0.15)',
                                padding: '36px',
                            }}
                        >
                            <Quote
                                size={24}
                                className="absolute top-5 right-5 opacity-10 group-hover:opacity-20 transition-opacity"
                                style={{ color: '#C77DFF' }}
                            />

                            {/* Stars */}
                            <div className="flex" style={{ gap: '4px', marginBottom: '24px' }}>
                                {Array.from({ length: 5 }).map((_, i) => (
                                    <Star
                                        key={i}
                                        size={14}
                                        fill={i < t.rating ? '#F59E0B' : 'transparent'}
                                        stroke={i < t.rating ? '#F59E0B' : '#333'}
                                    />
                                ))}
                            </div>

                            {/* Text */}
                            <p
                                className="text-sm leading-relaxed flex-1"
                                style={{ color: '#AAAACC', fontFamily: "'Inter', sans-serif", marginBottom: '36px' }}
                            >
                                &ldquo;{t.text}&rdquo;
                            </p>

                            {/* Author */}
                            <div className="flex items-center mt-auto" style={{ gap: '16px', paddingTop: '24px', borderTop: '1px solid rgba(123,47,190,0.1)' }}>
                                <div
                                    className="w-11 h-11 rounded-full flex items-center justify-center text-lg flex-shrink-0"
                                    style={{ background: 'rgba(123,47,190,0.2)', border: '1px solid rgba(123,47,190,0.3)' }}
                                >
                                    {t.avatar}
                                </div>
                                <div>
                                    <p className="text-sm font-semibold text-white" style={{ fontFamily: "'Rajdhani', sans-serif" }}>
                                        {t.name}
                                    </p>
                                    <p className="text-xs" style={{ color: '#8888AA', marginTop: '4px' }}>{t.role}</p>
                                </div>
                            </div>
                        </motion.div>
                    ))}
                </motion.div>
            </div>
        </section>
    );
}
