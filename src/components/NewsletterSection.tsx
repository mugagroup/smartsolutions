'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { Send } from 'lucide-react';

export default function NewsletterSection() {
    const [email, setEmail] = useState('');
    const [submitted, setSubmitted] = useState(false);

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        if (email) {
            setSubmitted(true);
            setEmail('');
            setTimeout(() => setSubmitted(false), 3000);
        }
    };

    return (
        <section className="relative overflow-hidden" style={{ background: '#000000', paddingTop: '120px', paddingBottom: '120px' }}>
            <div
                className="absolute top-0 left-1/2 -translate-x-1/2 w-[500px] h-[300px] md:w-[800px] md:h-[400px] pointer-events-none"
                style={{ background: 'radial-gradient(ellipse, rgba(123,47,190,0.1) 0%, transparent 70%)' }}
            />

            <div className="container-custom relative z-10">
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="max-w-2xl mx-auto text-center"
                >
                    <h2
                        className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold"
                        style={{ fontFamily: "'Orbitron', sans-serif", marginBottom: '24px' }}
                    >
                        Fique a Par das <span className="gradient-text">Novidades</span>
                    </h2>

                    <p className="text-sm sm:text-base md:text-lg leading-relaxed text-center mx-auto" style={{ color: '#8888AA', fontFamily: "'Rajdhani', sans-serif", marginBottom: '56px' }}>
                        Subscreva a nossa newsletter e receba ofertas exclusivas, novos produtos e promoções especiais directamente no seu email.
                    </p>

                    <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row max-w-lg mx-auto justify-center" style={{ gap: '16px' }}>
                        <input
                            type="email"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            placeholder="O seu melhor email..."
                            required
                            className="flex-1 rounded-lg text-sm text-white text-center placeholder-gray-500 outline-none focus:ring-2 transition-all duration-300"
                            style={{
                                background: 'rgba(13,13,26,0.8)',
                                border: '1px solid rgba(123,47,190,0.3)',
                                fontFamily: "'Inter', sans-serif",
                                padding: '16px 20px',
                            }}
                        />
                        <button
                            type="submit"
                            className="btn-primary flex items-center justify-center rounded-lg whitespace-nowrap"
                            style={{ gap: '8px', padding: '16px 32px' }}
                        >
                            <Send size={16} />
                            Subscrever
                        </button>
                    </form>

                    {submitted && (
                        <motion.p
                            initial={{ opacity: 0, y: 10 }}
                            animate={{ opacity: 1, y: 0 }}
                            className="text-sm font-medium"
                            style={{ color: '#22C55E', fontFamily: "'Rajdhani', sans-serif", marginTop: '28px' }}
                        >
                            ✓ Subscrito com sucesso! Obrigado.
                        </motion.p>
                    )}

                    <p className="text-xs" style={{ color: '#555566', marginTop: '36px' }}>
                        Não partilhamos os seus dados. Cancele a qualquer momento.
                    </p>
                </motion.div>
            </div>
        </section>
    );
}
