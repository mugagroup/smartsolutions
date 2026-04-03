'use client';

import { motion } from 'framer-motion';
import { brands } from '@/data/products';

export default function BrandsSection() {
    return (
        <section className="py-20 sm:py-24 md:py-28 lg:py-32 relative" style={{ background: '#0A0A0F' }}>
            <div className="container-custom">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="text-center mb-8 sm:mb-10 md:mb-12"
                >
                    <h2
                        className="text-xl sm:text-2xl md:text-3xl font-bold mb-2 sm:mb-3"
                        style={{ fontFamily: "'Orbitron', sans-serif" }}
                    >
                        Marcas <span className="gradient-text">Parceiras</span>
                    </h2>
                    <p className="text-xs sm:text-sm" style={{ color: '#8888AA', fontFamily: "'Rajdhani', sans-serif" }}>
                        Trabalhamos apenas com as melhores marcas do mercado
                    </p>
                </motion.div>

                <motion.div
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    viewport={{ once: true }}
                    className="flex flex-wrap justify-center items-center gap-8 sm:gap-12"
                >
                    {brands.map((brand, index) => (
                        <motion.div
                            key={brand}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: index * 0.05 }}
                            className="group relative px-6 py-4 rounded-xl transition-all duration-500 cursor-default"
                            style={{
                                background: 'rgba(13,13,26,0.5)',
                                border: '1px solid rgba(123,47,190,0.1)',
                            }}
                        >
                            <span
                                className="text-base sm:text-lg font-bold tracking-wider transition-all duration-500"
                                style={{
                                    fontFamily: "'Exo 2', sans-serif",
                                    color: '#555566',
                                    filter: 'grayscale(100%)',
                                }}
                                onMouseEnter={(e) => {
                                    e.currentTarget.style.color = '#C77DFF';
                                    e.currentTarget.style.filter = 'grayscale(0%)';
                                    e.currentTarget.style.textShadow = '0 0 20px rgba(199,125,255,0.5)';
                                }}
                                onMouseLeave={(e) => {
                                    e.currentTarget.style.color = '#555566';
                                    e.currentTarget.style.filter = 'grayscale(100%)';
                                    e.currentTarget.style.textShadow = 'none';
                                }}
                            >
                                {brand}
                            </span>
                        </motion.div>
                    ))}
                </motion.div>
            </div>
        </section>
    );
}
