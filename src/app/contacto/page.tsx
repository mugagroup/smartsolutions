'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { Mail, Phone, MapPin, Clock, Send, MessageSquare } from 'lucide-react';

export default function ContactPage() {
    const [form, setForm] = useState({ name: '', email: '', phone: '', subject: '', message: '' });
    const [submitted, setSubmitted] = useState(false);

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        setSubmitted(true);
        setTimeout(() => setSubmitted(false), 4000);
        setForm({ name: '', email: '', phone: '', subject: '', message: '' });
    };

    const contactInfo = [
        { icon: MapPin, title: 'Localização', text: 'Av. 24 de Julho, Maputo, Moçambique', color: '#C77DFF' },
        { icon: Phone, title: 'Telefone', text: '+258 84 000 0000', color: '#C77DFF' },
        { icon: Mail, title: 'Email', text: 'info@smartsolutionmz.co.mz', color: '#C77DFF' },
        { icon: Clock, title: 'Horário', text: 'Seg-Sáb: 08:00 - 18:00', color: '#C77DFF' },
    ];

    return (
        <div style={{ background: '#000000', paddingTop: '140px', paddingBottom: '120px' }}>
            <div className="container-custom">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="text-center max-w-2xl mx-auto"
                    style={{ marginBottom: '80px' }}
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
                        Contacte-nos
                    </span>

                    <h1
                        className="text-4xl sm:text-5xl font-bold"
                        style={{ fontFamily: "'Orbitron', sans-serif", marginBottom: '20px' }}
                    >
                        Fale <span className="gradient-text">Connosco</span>
                    </h1>

                    <p className="text-base md:text-lg leading-relaxed" style={{ color: '#8888AA', fontFamily: "'Rajdhani', sans-serif" }}>
                        Tem alguma dúvida? Entre em contacto e responderemos o mais rápido possível.
                    </p>
                </motion.div>

                <div className="grid grid-cols-1 lg:grid-cols-3" style={{ gap: '40px' }}>
                    {/* Contact Info */}
                    <motion.div
                        initial={{ opacity: 0, x: -30 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: 0.2 }}
                        className="flex flex-col"
                        style={{ gap: '20px' }}
                    >
                        {contactInfo.map(({ icon: Icon, title, text }) => (
                            <div
                                key={title}
                                className="rounded-xl flex items-start card-hover"
                                style={{
                                    background: '#0D0D1A',
                                    border: '1px solid rgba(123,47,190,0.15)',
                                    padding: '24px',
                                    gap: '16px',
                                }}
                            >
                                <div
                                    className="w-11 h-11 rounded-lg flex items-center justify-center flex-shrink-0"
                                    style={{ background: 'rgba(123,47,190,0.15)' }}
                                >
                                    <Icon size={18} style={{ color: '#C77DFF' }} />
                                </div>
                                <div>
                                    <h3
                                        className="text-sm font-bold text-white"
                                        style={{ fontFamily: "'Rajdhani', sans-serif", marginBottom: '6px' }}
                                    >
                                        {title}
                                    </h3>
                                    <p className="text-sm" style={{ color: '#8888AA', fontFamily: "'Inter', sans-serif" }}>{text}</p>
                                </div>
                            </div>
                        ))}

                        {/* WhatsApp CTA */}
                        <a
                            href="https://wa.me/258840000000?text=Olá!%20Gostaria%20de%20saber%20mais%20sobre%20os%20vossos%20produtos."
                            target="_blank"
                            rel="noopener noreferrer"
                            className="flex items-center rounded-xl transition-all duration-300 hover:scale-[1.02]"
                            style={{
                                background: 'linear-gradient(135deg, rgba(37,211,102,0.1), rgba(37,211,102,0.05))',
                                border: '1px solid rgba(37,211,102,0.3)',
                                padding: '24px',
                                gap: '16px',
                            }}
                        >
                            <div
                                className="w-11 h-11 rounded-lg flex items-center justify-center"
                                style={{ background: 'rgba(37,211,102,0.2)' }}
                            >
                                <MessageSquare size={18} style={{ color: '#25D366' }} />
                            </div>
                            <div>
                                <h3 className="text-sm font-bold text-white" style={{ fontFamily: "'Rajdhani', sans-serif", marginBottom: '4px' }}>WhatsApp</h3>
                                <p className="text-xs" style={{ color: '#25D366' }}>Atendimento directo e rápido</p>
                            </div>
                        </a>

                        {/* Social */}
                        <div
                            className="rounded-xl"
                            style={{ background: '#0D0D1A', border: '1px solid rgba(123,47,190,0.15)', padding: '24px' }}
                        >
                            <h3
                                className="text-sm font-bold text-white"
                                style={{ fontFamily: "'Rajdhani', sans-serif", marginBottom: '16px' }}
                            >
                                Siga-nos
                            </h3>
                            <div className="flex" style={{ gap: '12px' }}>
                                <a href="https://instagram.com/smart_solution_moz" target="_blank" rel="noopener noreferrer" className="rounded-lg text-xs font-medium transition-all hover:bg-white/10" style={{ background: 'rgba(123,47,190,0.1)', color: '#C77DFF', fontFamily: "'Rajdhani', sans-serif", padding: '10px 20px' }}>
                                    Instagram
                                </a>
                                <a href="#" className="rounded-lg text-xs font-medium transition-all hover:bg-white/10" style={{ background: 'rgba(123,47,190,0.1)', color: '#C77DFF', fontFamily: "'Rajdhani', sans-serif", padding: '10px 20px' }}>
                                    Facebook
                                </a>
                            </div>
                        </div>
                    </motion.div>

                    {/* Form */}
                    <motion.div
                        initial={{ opacity: 0, x: 30 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: 0.3 }}
                        className="lg:col-span-2"
                    >
                        <form
                            onSubmit={handleSubmit}
                            className="rounded-xl flex flex-col"
                            style={{
                                background: '#0D0D1A',
                                border: '1px solid rgba(123,47,190,0.15)',
                                padding: '40px',
                                gap: '28px',
                            }}
                        >
                            <div className="grid grid-cols-1 sm:grid-cols-2" style={{ gap: '24px' }}>
                                {[
                                    { label: 'Nome Completo', key: 'name', type: 'text', placeholder: 'O seu nome' },
                                    { label: 'Email', key: 'email', type: 'email', placeholder: 'exemplo@email.com' },
                                    { label: 'Telefone', key: 'phone', type: 'tel', placeholder: '+258 84 000 0000' },
                                    { label: 'Assunto', key: 'subject', type: 'text', placeholder: 'O assunto da mensagem' },
                                ].map(({ label, key, type, placeholder }) => (
                                    <div key={key}>
                                        <label
                                            className="text-xs font-bold uppercase tracking-wider block"
                                            style={{ color: '#8888AA', fontFamily: "'Rajdhani', sans-serif", marginBottom: '10px' }}
                                        >
                                            {label}
                                        </label>
                                        <input
                                            type={type}
                                            value={form[key as keyof typeof form]}
                                            onChange={(e) => setForm({ ...form, [key]: e.target.value })}
                                            placeholder={placeholder}
                                            required={key !== 'phone'}
                                            className="w-full rounded-lg text-sm text-white placeholder-gray-600 outline-none focus:ring-2 transition-all"
                                            style={{
                                                background: '#0A0A12',
                                                border: '1px solid rgba(123,47,190,0.2)',
                                                fontFamily: "'Inter', sans-serif",
                                                padding: '14px 16px',
                                            }}
                                        />
                                    </div>
                                ))}
                            </div>

                            <div>
                                <label
                                    className="text-xs font-bold uppercase tracking-wider block"
                                    style={{ color: '#8888AA', fontFamily: "'Rajdhani', sans-serif", marginBottom: '10px' }}
                                >
                                    Mensagem
                                </label>
                                <textarea
                                    value={form.message}
                                    onChange={(e) => setForm({ ...form, message: e.target.value })}
                                    placeholder="Escreva a sua mensagem..."
                                    required
                                    rows={6}
                                    className="w-full rounded-lg text-sm text-white placeholder-gray-600 outline-none focus:ring-2 transition-all resize-none"
                                    style={{
                                        background: '#0A0A12',
                                        border: '1px solid rgba(123,47,190,0.2)',
                                        fontFamily: "'Inter', sans-serif",
                                        padding: '14px 16px',
                                    }}
                                />
                            </div>

                            <button
                                type="submit"
                                className="w-full btn-primary flex items-center justify-center text-base"
                                style={{ gap: '10px', padding: '18px' }}
                            >
                                <Send size={18} />
                                Enviar Mensagem
                            </button>

                            {submitted && (
                                <motion.div
                                    initial={{ opacity: 0, y: 10 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    className="text-center rounded-lg"
                                    style={{ background: 'rgba(34,197,94,0.1)', border: '1px solid rgba(34,197,94,0.2)', padding: '16px' }}
                                >
                                    <p className="text-sm font-medium" style={{ color: '#22C55E', fontFamily: "'Rajdhani', sans-serif" }}>
                                        ✓ Mensagem enviada com sucesso! Responderemos em breve.
                                    </p>
                                </motion.div>
                            )}
                        </form>
                    </motion.div>
                </div>
            </div>
        </div>
    );
}
