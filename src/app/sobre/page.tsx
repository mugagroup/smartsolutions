'use client';

import { motion } from 'framer-motion';
import { Target, Eye, Users, Award, Zap, Heart } from 'lucide-react';
import Image from 'next/image';

const values = [
    { icon: Zap, title: 'Inovação', desc: 'Trazemos as últimas novidades tecnológicas para Moçambique, antes de todos.' },
    { icon: Award, title: 'Qualidade', desc: 'Trabalhamos apenas com marcas reconhecidas mundialmente. Zero imitações.' },
    { icon: Heart, title: 'Confiança', desc: 'Garantia local, suporte directo e transparência total em cada transacção.' },
    { icon: Users, title: 'Comunidade', desc: 'Mais do que clientes, construímos uma comunidade tech em Maputo.' },
];

const stats = [
    { value: '2K+', label: 'Clientes Satisfeitos' },
    { value: '500+', label: 'Produtos Disponíveis' },
    { value: '10+', label: 'Marcas Parceiras' },
    { value: '24h', label: 'Entrega Local' },
];

export default function SobrePage() {
    return (
        <div style={{ background: '#000000', paddingTop: '140px', paddingBottom: '120px' }}>
            <div className="container-custom">
                {/* Hero */}
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="text-center max-w-3xl mx-auto"
                    style={{ marginBottom: '100px' }}
                >
                    <span
                        className="inline-block rounded-full text-xs font-bold uppercase tracking-widest"
                        style={{
                            background: 'rgba(123,47,190,0.15)',
                            color: '#C77DFF',
                            border: '1px solid rgba(123,47,190,0.3)',
                            fontFamily: "'Rajdhani', sans-serif",
                            padding: '10px 24px',
                            marginBottom: '32px',
                        }}
                    >
                        Quem Somos
                    </span>

                    <h1
                        className="text-4xl sm:text-5xl font-bold"
                        style={{ fontFamily: "'Orbitron', sans-serif", marginBottom: '28px' }}
                    >
                        A <span className="gradient-text">Smart Solution MZ</span>
                    </h1>

                    <p className="text-lg leading-relaxed" style={{ color: '#AAAACC', fontFamily: "'Rajdhani', sans-serif" }}>
                        Somos uma empresa moçambicana especializada na venda de electrónicos de alta qualidade.
                        A nossa missão é democratizar o acesso à tecnologia premium em Moçambique, com preços acessíveis,
                        garantia local e atendimento personalizado.
                    </p>
                </motion.div>

                {/* Story section */}
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="grid grid-cols-1 lg:grid-cols-2 items-center"
                    style={{ gap: '48px', marginBottom: '100px' }}
                >
                    <div>
                        <h2
                            className="text-2xl sm:text-3xl font-bold"
                            style={{ fontFamily: "'Orbitron', sans-serif", marginBottom: '28px' }}
                        >
                            A Nossa <span className="gradient-text">História</span>
                        </h2>
                        <div className="flex flex-col text-sm leading-relaxed" style={{ color: '#AAAACC', fontFamily: "'Inter', sans-serif", gap: '20px' }}>
                            <p>
                                Fundada em Maputo, a Smart Solution MZ nasceu da paixão pela tecnologia e da vontade de oferecer aos moçambicanos acesso aos melhores equipamentos electrónicos do mercado.
                            </p>
                            <p>
                                Desde o início, o nosso compromisso foi claro: oferecer produtos genuínos, preços justos e um atendimento que faz a diferença. Cada cliente é tratado como parceiro, e cada venda é acompanhada de suporte técnico dedicado.
                            </p>
                            <p>
                                Hoje, somos referência em electrónicos de alta qualidade em Moçambique, com mais de 2.000 clientes satisfeitos e parcerias com as maiores marcas tecnológicas do mundo — Apple, Samsung, Lenovo, HP, Asus, Dell e muitas mais.
                            </p>
                        </div>
                    </div>
                    <div className="relative rounded-2xl overflow-hidden" style={{ background: '#0A0A12', border: '1px solid rgba(123,47,190,0.15)' }}>
                        <div style={{ padding: '48px' }}>
                            <Image src="/logo-smart-solution.png" alt="Smart Solution MZ" width={400} height={200} className="w-full h-auto opacity-80" />
                        </div>
                        <div className="absolute inset-0 pointer-events-none" style={{ background: 'radial-gradient(circle at center, rgba(123,47,190,0.1) 0%, transparent 70%)' }} />
                    </div>
                </motion.div>

                {/* Mission & Vision */}
                <div className="grid grid-cols-1 md:grid-cols-2" style={{ gap: '32px', marginBottom: '100px' }}>
                    {[
                        { icon: Target, title: 'Missão', text: 'Fornecer electrónicos de alta qualidade ao mercado moçambicano, com preços acessíveis, garantia local e atendimento excepcional, contribuindo para o crescimento tecnológico do país.' },
                        { icon: Eye, title: 'Visão', text: 'Ser a principal referência em electrónicos e tecnologia em Moçambique, reconhecida pela qualidade dos produtos, excelência no serviço e compromisso com a inovação.' },
                    ].map(({ icon: Icon, title, text }) => (
                        <motion.div
                            key={title}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            className="rounded-xl card-hover relative overflow-hidden"
                            style={{ background: '#0D0D1A', border: '1px solid rgba(123,47,190,0.15)', padding: '40px' }}
                        >
                            <div className="absolute top-0 left-0 right-0 h-[2px]" style={{ background: 'linear-gradient(90deg, transparent, #C77DFF, transparent)' }} />
                            <Icon size={28} style={{ color: '#C77DFF', marginBottom: '20px' }} />
                            <h3
                                className="text-xl font-bold text-white"
                                style={{ fontFamily: "'Orbitron', sans-serif", marginBottom: '16px' }}
                            >
                                {title}
                            </h3>
                            <p className="text-sm leading-relaxed" style={{ color: '#AAAACC', fontFamily: "'Inter', sans-serif" }}>{text}</p>
                        </motion.div>
                    ))}
                </div>

                {/* Values */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="text-center"
                    style={{ marginBottom: '48px' }}
                >
                    <h2
                        className="text-3xl font-bold"
                        style={{ fontFamily: "'Orbitron', sans-serif", marginBottom: '16px' }}
                    >
                        Os Nossos <span className="gradient-text">Valores</span>
                    </h2>
                </motion.div>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4" style={{ gap: '28px', marginBottom: '100px' }}>
                    {values.map(({ icon: Icon, title, desc }, i) => (
                        <motion.div
                            key={title}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: i * 0.1 }}
                            className="text-center rounded-xl"
                            style={{ background: '#0D0D1A', border: '1px solid rgba(123,47,190,0.1)', padding: '32px 24px' }}
                        >
                            <div
                                className="w-14 h-14 rounded-xl mx-auto flex items-center justify-center"
                                style={{ background: 'rgba(123,47,190,0.15)', marginBottom: '20px' }}
                            >
                                <Icon size={24} style={{ color: '#C77DFF' }} />
                            </div>
                            <h3
                                className="text-base font-bold text-white"
                                style={{ fontFamily: "'Rajdhani', sans-serif", marginBottom: '12px' }}
                            >
                                {title}
                            </h3>
                            <p className="text-xs leading-relaxed" style={{ color: '#8888AA', fontFamily: "'Inter', sans-serif" }}>{desc}</p>
                        </motion.div>
                    ))}
                </div>

                {/* Stats */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="rounded-2xl"
                    style={{
                        background: 'linear-gradient(135deg, #1a0a35, #7B2FBE)',
                        border: '1px solid rgba(199,125,255,0.2)',
                        padding: '56px 40px',
                    }}
                >
                    <div className="grid grid-cols-2 lg:grid-cols-4" style={{ gap: '32px' }}>
                        {stats.map(({ value, label }) => (
                            <div key={label} className="text-center">
                                <p className="text-3xl sm:text-4xl font-bold text-white" style={{ fontFamily: "'Orbitron', sans-serif", marginBottom: '12px' }}>{value}</p>
                                <p className="text-sm text-white/70" style={{ fontFamily: "'Rajdhani', sans-serif" }}>{label}</p>
                            </div>
                        ))}
                    </div>
                </motion.div>
            </div>
        </div>
    );
}
