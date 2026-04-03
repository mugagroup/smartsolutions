'use client';

import Image from 'next/image';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { ShoppingCart, Heart, Star } from 'lucide-react';
import { products, formatPrice } from '@/data/products';
import { useCart } from '@/data/cart';

const containerVariants = {
    hidden: {},
    visible: { transition: { staggerChildren: 0.08 } },
};

const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.5 } },
};

function ProductCard({ product }: { product: typeof products[0] }) {
    const { addItem } = useCart();

    const badgeColors: Record<string, string> = {
        Novo: 'linear-gradient(135deg, #0066FF, #00AAFF)',
        Promoção: 'linear-gradient(135deg, #E040FB, #7B2FBE)',
        Bestseller: 'linear-gradient(135deg, #F59E0B, #EF4444)',
    };

    return (
        <div
            className="relative group rounded-xl overflow-hidden card-hover"
            style={{ background: '#0D0D1A', border: '1px solid rgba(123,47,190,0.15)' }}
        >
            {/* Badge */}
            {product.badge && (
                <div
                    className="absolute top-3 left-3 z-10 rounded-md text-[10px] font-bold uppercase tracking-wider text-white"
                    style={{ background: badgeColors[product.badge], fontFamily: "'Rajdhani', sans-serif", padding: '5px 12px' }}
                >
                    {product.badge}
                </div>
            )}

            {/* Wishlist */}
            <button
                className="absolute top-3 right-3 z-10 w-8 h-8 rounded-full flex items-center justify-center transition-all duration-300 opacity-0 group-hover:opacity-100"
                style={{ background: 'rgba(0,0,0,0.5)', backdropFilter: 'blur(5px)' }}
                aria-label="Adicionar aos favoritos"
            >
                <Heart size={14} style={{ color: '#C77DFF' }} />
            </button>

            {/* Image */}
            <Link href={`/produto/${product.id}`} className="block relative overflow-hidden" style={{ background: '#0A0A12' }}>
                <div className="aspect-square flex items-center justify-center" style={{ padding: '24px' }}>
                    <Image
                        src={product.image}
                        alt={product.name}
                        width={280}
                        height={280}
                        className="w-full h-full object-contain transition-transform duration-500 group-hover:scale-110"
                    />
                </div>
            </Link>

            {/* ── Info area with generous spacing ── */}
            <div className="flex flex-col" style={{ padding: '24px', gap: '16px' }}>
                <Link href={`/produto/${product.id}`}>
                    <p className="text-[11px] uppercase tracking-wider" style={{ color: '#8888AA', fontFamily: "'Rajdhani', sans-serif", marginBottom: '6px' }}>
                        {product.brand}
                    </p>
                    <h3
                        className="text-sm sm:text-base font-semibold text-white line-clamp-2 hover:text-purple-300 transition-colors"
                        style={{ fontFamily: "'Rajdhani', sans-serif" }}
                    >
                        {product.name}
                    </h3>
                </Link>

                {/* Specs */}
                <div className="flex flex-wrap" style={{ gap: '8px' }}>
                    {product.specs.slice(0, 2).map((spec) => (
                        <span
                            key={spec}
                            className="text-[10px] rounded"
                            style={{
                                background: 'rgba(123,47,190,0.1)',
                                color: '#8888AA',
                                fontFamily: "'JetBrains Mono', monospace",
                                padding: '4px 10px',
                            }}
                        >
                            {spec}
                        </span>
                    ))}
                </div>

                {/* Rating */}
                <div className="flex items-center" style={{ gap: '6px' }}>
                    <Star size={12} fill="#F59E0B" stroke="#F59E0B" />
                    <span className="text-xs font-medium" style={{ color: '#F59E0B' }}>{product.rating}</span>
                    <span className="text-xs" style={{ color: '#666688' }}>({product.reviews})</span>
                </div>

                {/* Price */}
                <div className="flex items-end" style={{ gap: '10px' }}>
                    <span className="text-lg sm:text-xl font-bold" style={{ color: '#C77DFF', fontFamily: "'Orbitron', sans-serif" }}>
                        {formatPrice(product.price)}
                    </span>
                    {product.originalPrice && (
                        <span className="text-sm line-through" style={{ color: '#666688' }}>
                            {formatPrice(product.originalPrice)}
                        </span>
                    )}
                </div>

                {/* Add to Cart */}
                <button
                    onClick={() =>
                        addItem({ id: product.id, name: product.name, price: product.price, image: product.image, quantity: 1 })
                    }
                    className="w-full flex items-center justify-center rounded-lg text-sm font-semibold uppercase tracking-wider transition-all duration-300 hover:shadow-lg"
                    style={{
                        fontFamily: "'Rajdhani', sans-serif",
                        background: 'rgba(123,47,190,0.15)',
                        border: '1px solid rgba(123,47,190,0.3)',
                        color: '#C77DFF',
                        padding: '14px',
                        gap: '8px',
                        marginTop: '8px',
                    }}
                    onMouseEnter={(e) => {
                        e.currentTarget.style.background = 'linear-gradient(135deg, #7B2FBE, #9B59B6)';
                        e.currentTarget.style.color = 'white';
                    }}
                    onMouseLeave={(e) => {
                        e.currentTarget.style.background = 'rgba(123,47,190,0.15)';
                        e.currentTarget.style.color = '#C77DFF';
                    }}
                >
                    <ShoppingCart size={14} />
                    Adicionar ao Carrinho
                </button>
            </div>
        </div>
    );
}

export default function FeaturedProducts() {
    const featured = products.slice(0, 8);

    return (
        <section className="relative" style={{ background: '#000000', paddingTop: '120px', paddingBottom: '120px' }}>
            <div className="container-custom relative z-10">
                {/* ── Heading ── */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="flex flex-col sm:flex-row items-start sm:items-end justify-between"
                    style={{ marginBottom: '80px', gap: '24px' }}
                >
                    <div>
                        <h2
                            className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold"
                            style={{ fontFamily: "'Orbitron', sans-serif", marginBottom: '20px' }}
                        >
                            Produtos em <span className="gradient-text">Destaque</span>
                        </h2>
                        <p className="text-sm sm:text-base md:text-lg max-w-lg leading-relaxed" style={{ color: '#8888AA', fontFamily: "'Rajdhani', sans-serif" }}>
                            Os electrónicos mais populares e recomendados pelos nossos clientes
                        </p>
                    </div>
                    <Link
                        href="/loja"
                        className="text-sm font-semibold uppercase tracking-wider transition-colors duration-300 hover:text-white flex-shrink-0"
                        style={{ color: '#C77DFF', fontFamily: "'Rajdhani', sans-serif" }}
                    >
                        Ver Todos →
                    </Link>
                </motion.div>

                {/* ── Product grid ── */}
                <motion.div
                    variants={containerVariants}
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true, margin: '-50px' }}
                    className="grid grid-cols-2 lg:grid-cols-4"
                    style={{ gap: '32px' }}
                >
                    {featured.map((product) => (
                        <motion.div key={product.id} variants={itemVariants}>
                            <ProductCard product={product} />
                        </motion.div>
                    ))}
                </motion.div>
            </div>
        </section>
    );
}
