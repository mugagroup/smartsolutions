'use client';

import Link from 'next/link';
import { motion } from 'framer-motion';
import { categories } from '@/data/products';

const containerVariants = {
    hidden: {},
    visible: { transition: { staggerChildren: 0.1 } },
};

const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.5 } },
};

const categoryIcons: Record<string, React.ReactNode> = {
    laptops: (
        <svg className="w-10 h-10" fill="none" stroke="currentColor" strokeWidth="1.5" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" d="M9 17.25v1.007a3 3 0 01-.879 2.122L7.5 21h9l-.621-.621A3 3 0 0115 18.257V17.25m6-12V15a2.25 2.25 0 01-2.25 2.25H5.25A2.25 2.25 0 013 15V5.25A2.25 2.25 0 015.25 3h13.5A2.25 2.25 0 0121 5.25z" />
        </svg>
    ),
    smartphones: (
        <svg className="w-10 h-10" fill="none" stroke="currentColor" strokeWidth="1.5" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" d="M10.5 1.5H8.25A2.25 2.25 0 006 3.75v16.5a2.25 2.25 0 002.25 2.25h7.5A2.25 2.25 0 0018 20.25V3.75a2.25 2.25 0 00-2.25-2.25H13.5m-3 0V3h3V1.5m-3 0h3m-3 18.75h3" />
        </svg>
    ),
    tablets: (
        <svg className="w-10 h-10" fill="none" stroke="currentColor" strokeWidth="1.5" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" d="M10.5 19.5h3m-6.75 2.25h10.5a2.25 2.25 0 002.25-2.25v-15a2.25 2.25 0 00-2.25-2.25H6.75A2.25 2.25 0 004.5 4.5v15a2.25 2.25 0 002.25 2.25z" />
        </svg>
    ),
    gaming: (
        <svg className="w-10 h-10" fill="none" stroke="currentColor" strokeWidth="1.5" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" d="M14.25 6.087c0-.355.186-.676.401-.959.221-.29.349-.634.349-1.003 0-1.036-1.007-1.875-2.25-1.875s-2.25.84-2.25 1.875c0 .369.128.713.349 1.003.215.283.401.604.401.959v0a.64.64 0 01-.657.643 48.491 48.491 0 01-4.163-.3c-1.228-.148-2.38.693-2.38 1.932 0 .552.224 1.052.587 1.415l2.098 2.098c.37.37.58.872.58 1.395v.748c0 .443.18.867.498 1.175l.625.619a1.663 1.663 0 002.354 0l.625-.619c.318-.308.498-.732.498-1.175v-.748c0-.523.21-1.025.58-1.395l2.098-2.098c.363-.363.587-.863.587-1.415 0-1.239-1.152-2.08-2.38-1.932a48.477 48.477 0 01-4.163.3.64.64 0 01-.657-.643v0z" />
        </svg>
    ),
    acessorios: (
        <svg className="w-10 h-10" fill="none" stroke="currentColor" strokeWidth="1.5" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" d="M19.114 5.636a9 9 0 010 12.728M16.463 8.288a5.25 5.25 0 010 7.424M6.75 8.25l4.72-4.72a.75.75 0 011.28.53v15.88a.75.75 0 01-1.28.53l-4.72-4.72H4.51c-.88 0-1.704-.507-1.938-1.354A9.01 9.01 0 012.25 12c0-.83.112-1.633.322-2.396C2.806 8.756 3.63 8.25 4.51 8.25H6.75z" />
        </svg>
    ),
    smartwatches: (
        <svg className="w-10 h-10" fill="none" stroke="currentColor" strokeWidth="1.5" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" d="M12 6v6h4.5m4.5 0a9 9 0 11-18 0 9 9 0 0118 0z" />
        </svg>
    ),
};

export default function CategoriesSection() {
    return (
        <section className="relative" style={{ background: '#0A0A0F', paddingTop: '120px', paddingBottom: '120px' }}>
            <div className="absolute inset-0 grid-bg opacity-50" />

            <div className="container-custom relative z-10">
                {/* ── Section heading ── */}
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
                        <span className="gradient-text">Categorias</span>
                    </h2>
                    <p className="text-sm sm:text-base md:text-lg max-w-xl mx-auto leading-relaxed" style={{ color: '#8888AA', fontFamily: "'Rajdhani', sans-serif" }}>
                        Explore a nossa vasta gama de produtos electrónicos de alta qualidade
                    </p>
                </motion.div>

                {/* ── Cards grid ── */}
                <motion.div
                    variants={containerVariants}
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true, margin: '-50px' }}
                    className="grid grid-cols-2 sm:grid-cols-3"
                    style={{ gap: '32px' }}
                >
                    {categories.map((cat) => (
                        <motion.div key={cat.id} variants={itemVariants}>
                            <Link
                                href={`/loja?categoria=${cat.slug}`}
                                className="block relative group overflow-hidden rounded-xl transition-all duration-500 card-hover"
                                style={{
                                    background: 'linear-gradient(135deg, rgba(13,13,26,0.8), rgba(17,17,34,0.8))',
                                    border: '1px solid rgba(123,47,190,0.15)',
                                    padding: '40px 24px',
                                }}
                            >
                                <div className="relative z-10 flex flex-col items-center text-center" style={{ gap: '20px' }}>
                                    <div
                                        className="transition-all duration-300 group-hover:scale-110"
                                        style={{ color: '#C77DFF' }}
                                    >
                                        {categoryIcons[cat.slug] || <span className="text-4xl">{cat.icon}</span>}
                                    </div>

                                    <h3
                                        className="text-sm sm:text-base md:text-lg font-semibold text-white"
                                        style={{ fontFamily: "'Rajdhani', sans-serif" }}
                                    >
                                        {cat.name}
                                    </h3>

                                    <span
                                        className="text-xs rounded-full"
                                        style={{
                                            background: 'rgba(123,47,190,0.15)',
                                            color: '#C77DFF',
                                            fontFamily: "'JetBrains Mono', monospace",
                                            padding: '6px 16px',
                                        }}
                                    >
                                        {cat.count} produtos
                                    </span>
                                </div>
                            </Link>
                        </motion.div>
                    ))}
                </motion.div>
            </div>
        </section>
    );
}
