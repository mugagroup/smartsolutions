'use client';

import { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { useParams } from 'next/navigation';
import { motion } from 'framer-motion';
import { Star, ShoppingCart, Heart, Share2, Truck, Shield, ArrowLeft, Plus, Minus, Check } from 'lucide-react';
import { products, formatPrice } from '@/data/products';
import { useCart } from '@/data/cart';

export default function ProductPage() {
    const params = useParams();
    const product = products.find((p) => p.id === params.id);
    const [selectedColor, setSelectedColor] = useState(0);
    const [selectedStorage, setSelectedStorage] = useState(0);
    const [quantity, setQuantity] = useState(1);
    const [activeTab, setActiveTab] = useState<'specs' | 'reviews'>('specs');
    const [added, setAdded] = useState(false);
    const { addItem } = useCart();

    if (!product) {
        return (
            <div className="pt-32 pb-16 text-center container-custom">
                <h1 className="text-2xl font-bold mb-4" style={{ fontFamily: "'Orbitron', sans-serif" }}>Produto não encontrado</h1>
                <Link href="/loja" className="btn-primary">Voltar à Loja</Link>
            </div>
        );
    }

    const handleAdd = () => {
        addItem({
            id: product.id,
            name: product.name,
            price: product.price,
            image: product.image,
            quantity,
            selectedColor: product.colors?.[selectedColor],
            selectedStorage: product.storage?.[selectedStorage],
        });
        setAdded(true);
        setTimeout(() => setAdded(false), 2000);
    };

    const stockColor = (product.stockCount || 0) > 10 ? '#22C55E' : (product.stockCount || 0) > 3 ? '#F59E0B' : '#EF4444';
    const stockText = (product.stockCount || 0) > 10 ? 'Em Stock' : (product.stockCount || 0) > 0 ? `Últimas ${product.stockCount} unidades` : 'Esgotado';

    return (
        <div className="pt-24 pb-16" style={{ background: '#000000' }}>
            <div className="container-custom">
                {/* Breadcrumb */}
                <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    className="flex items-center gap-2 text-xs mb-8"
                    style={{ color: '#8888AA' }}
                >
                    <Link href="/" className="hover:text-white transition-colors">Home</Link>
                    <span>/</span>
                    <Link href="/loja" className="hover:text-white transition-colors">Loja</Link>
                    <span>/</span>
                    <Link href={`/loja?categoria=${product.category}`} className="hover:text-white transition-colors capitalize">{product.category}</Link>
                    <span>/</span>
                    <span style={{ color: '#C77DFF' }}>{product.name}</span>
                </motion.div>

                <Link href="/loja" className="inline-flex items-center gap-2 text-sm mb-6 transition-colors hover:text-white" style={{ color: '#8888AA', fontFamily: "'Rajdhani', sans-serif" }}>
                    <ArrowLeft size={14} /> Voltar à Loja
                </Link>

                {/* Main content */}
                <div className="grid grid-cols-1 lg:grid-cols-5 gap-10">
                    {/* Gallery - 3 cols */}
                    <motion.div
                        initial={{ opacity: 0, x: -30 }}
                        animate={{ opacity: 1, x: 0 }}
                        className="lg:col-span-3"
                    >
                        <div
                            className="rounded-2xl overflow-hidden mb-4 group relative"
                            style={{ background: '#0A0A12', border: '1px solid rgba(123,47,190,0.15)' }}
                        >
                            {product.badge && (
                                <div className="absolute top-4 left-4 z-10 px-3 py-1 rounded-md text-xs font-bold uppercase tracking-wider text-white"
                                    style={{
                                        background: product.badge === 'Promoção' ? 'linear-gradient(135deg, #E040FB, #7B2FBE)' : product.badge === 'Novo' ? 'linear-gradient(135deg, #0066FF, #00AAFF)' : 'linear-gradient(135deg, #F59E0B, #EF4444)',
                                        fontFamily: "'Rajdhani', sans-serif",
                                    }}
                                >
                                    {product.badge}
                                </div>
                            )}

                            {/* Stock badge */}
                            <div className="absolute top-4 right-4 z-10 flex items-center gap-2 px-3 py-1 rounded-full text-xs font-medium" style={{ background: 'rgba(0,0,0,0.6)', backdropFilter: 'blur(5px)' }}>
                                <span className="w-2 h-2 rounded-full" style={{ background: stockColor }} />
                                <span style={{ color: stockColor }}>{stockText}</span>
                            </div>

                            <div className="aspect-square p-12 flex items-center justify-center">
                                <Image
                                    src={product.image}
                                    alt={product.name}
                                    width={600}
                                    height={600}
                                    className="w-full h-full object-contain transition-transform duration-500 group-hover:scale-105"
                                    priority
                                />
                            </div>
                        </div>

                        {/* Thumbnails */}
                        {product.images && product.images.length > 1 && (
                            <div className="flex gap-3">
                                {product.images.map((img, i) => (
                                    <div
                                        key={i}
                                        className="w-20 h-20 rounded-lg overflow-hidden cursor-pointer"
                                        style={{ background: '#0A0A12', border: '1px solid rgba(123,47,190,0.2)' }}
                                    >
                                        <Image src={img} alt="" width={80} height={80} className="w-full h-full object-contain p-2" />
                                    </div>
                                ))}
                            </div>
                        )}
                    </motion.div>

                    {/* Info - 2 cols */}
                    <motion.div
                        initial={{ opacity: 0, x: 30 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: 0.2 }}
                        className="lg:col-span-2"
                    >
                        {/* Category */}
                        <span className="inline-block px-3 py-1 rounded-md text-xs font-bold uppercase tracking-wider mb-4" style={{ background: 'rgba(123,47,190,0.15)', color: '#C77DFF', fontFamily: "'Rajdhani', sans-serif" }}>
                            {product.category}
                        </span>

                        <h1 className="text-2xl sm:text-3xl font-bold text-white mb-3" style={{ fontFamily: "'Orbitron', sans-serif" }}>
                            {product.name}
                        </h1>

                        {/* Rating */}
                        <div className="flex items-center gap-3 mb-4">
                            <div className="flex gap-0.5">
                                {Array.from({ length: 5 }).map((_, i) => (
                                    <Star key={i} size={16} fill={i < Math.floor(product.rating) ? '#F59E0B' : 'transparent'} stroke={i < Math.floor(product.rating) ? '#F59E0B' : '#555'} />
                                ))}
                            </div>
                            <span className="text-sm font-semibold" style={{ color: '#F59E0B' }}>{product.rating}</span>
                            <span className="text-sm" style={{ color: '#666688' }}>({product.reviews} reviews)</span>
                        </div>

                        {/* Price */}
                        <div className="flex items-end gap-3 mb-6">
                            <span className="text-3xl font-bold" style={{ color: '#C77DFF', fontFamily: "'Orbitron', sans-serif" }}>
                                {formatPrice(product.price)}
                            </span>
                            {product.originalPrice && (
                                <>
                                    <span className="text-lg line-through" style={{ color: '#555566' }}>{formatPrice(product.originalPrice)}</span>
                                    <span className="px-2 py-0.5 rounded text-xs font-bold" style={{ background: 'rgba(239,68,68,0.15)', color: '#EF4444' }}>
                                        -{Math.round((1 - product.price / product.originalPrice) * 100)}%
                                    </span>
                                </>
                            )}
                        </div>

                        <p className="text-sm leading-relaxed mb-6" style={{ color: '#AAAACC', fontFamily: "'Inter', sans-serif" }}>
                            {product.description}
                        </p>

                        {/* Divider */}
                        <div className="h-px mb-6" style={{ background: 'rgba(123,47,190,0.15)' }} />

                        {/* Colors */}
                        {product.colors && product.colors.length > 0 && (
                            <div className="mb-5">
                                <label className="text-xs font-bold uppercase tracking-wider mb-3 block" style={{ color: '#8888AA', fontFamily: "'Rajdhani', sans-serif" }}>Cor: <span className="text-white">{product.colors[selectedColor]}</span></label>
                                <div className="flex gap-2">
                                    {product.colors.map((color, i) => (
                                        <button
                                            key={color}
                                            onClick={() => setSelectedColor(i)}
                                            className="px-4 py-2 rounded-lg text-xs font-medium transition-all"
                                            style={{
                                                border: selectedColor === i ? '1px solid #C77DFF' : '1px solid rgba(123,47,190,0.2)',
                                                background: selectedColor === i ? 'rgba(123,47,190,0.15)' : '#0D0D1A',
                                                color: selectedColor === i ? '#C77DFF' : '#8888AA',
                                                fontFamily: "'Rajdhani', sans-serif",
                                            }}
                                        >
                                            {color}
                                        </button>
                                    ))}
                                </div>
                            </div>
                        )}

                        {/* Storage */}
                        {product.storage && product.storage.length > 0 && (
                            <div className="mb-5">
                                <label className="text-xs font-bold uppercase tracking-wider mb-3 block" style={{ color: '#8888AA', fontFamily: "'Rajdhani', sans-serif" }}>Armazenamento</label>
                                <div className="flex gap-2">
                                    {product.storage.map((s, i) => (
                                        <button
                                            key={s}
                                            onClick={() => setSelectedStorage(i)}
                                            className="px-4 py-2 rounded-lg text-xs font-medium transition-all"
                                            style={{
                                                border: selectedStorage === i ? '1px solid #C77DFF' : '1px solid rgba(123,47,190,0.2)',
                                                background: selectedStorage === i ? 'rgba(123,47,190,0.15)' : '#0D0D1A',
                                                color: selectedStorage === i ? '#C77DFF' : '#8888AA',
                                                fontFamily: "'JetBrains Mono', monospace",
                                            }}
                                        >
                                            {s}
                                        </button>
                                    ))}
                                </div>
                            </div>
                        )}

                        {/* Quantity */}
                        <div className="mb-6">
                            <label className="text-xs font-bold uppercase tracking-wider mb-3 block" style={{ color: '#8888AA', fontFamily: "'Rajdhani', sans-serif" }}>Quantidade</label>
                            <div className="flex items-center gap-3">
                                <button onClick={() => setQuantity(Math.max(1, quantity - 1))} className="w-10 h-10 rounded-lg flex items-center justify-center transition-all" style={{ background: '#0D0D1A', border: '1px solid rgba(123,47,190,0.2)', color: '#AAAACC' }}>
                                    <Minus size={14} />
                                </button>
                                <span className="w-12 text-center font-bold" style={{ fontFamily: "'JetBrains Mono', monospace" }}>{quantity}</span>
                                <button onClick={() => setQuantity(quantity + 1)} className="w-10 h-10 rounded-lg flex items-center justify-center transition-all" style={{ background: '#0D0D1A', border: '1px solid rgba(123,47,190,0.2)', color: '#AAAACC' }}>
                                    <Plus size={14} />
                                </button>
                            </div>
                        </div>

                        {/* CTA Buttons */}
                        <div className="flex flex-col gap-3 mb-6">
                            <button
                                onClick={handleAdd}
                                disabled={!product.inStock}
                                className={`w-full flex items-center justify-center gap-2 py-4 rounded-lg text-base font-bold uppercase tracking-wider transition-all duration-300 ${added ? '' : 'hover:shadow-lg'}`}
                                style={{
                                    background: added ? 'linear-gradient(135deg, #22C55E, #16A34A)' : 'linear-gradient(135deg, #7B2FBE, #9B59B6)',
                                    color: 'white',
                                    fontFamily: "'Rajdhani', sans-serif",
                                    boxShadow: added ? '0 0 30px rgba(34,197,94,0.4)' : '0 0 30px rgba(123,47,190,0.3)',
                                    opacity: product.inStock ? 1 : 0.5,
                                }}
                            >
                                {added ? <><Check size={18} /> Adicionado!</> : <><ShoppingCart size={18} /> Adicionar ao Carrinho</>}
                            </button>
                            <Link
                                href="/carrinho"
                                onClick={handleAdd}
                                className="w-full flex items-center justify-center gap-2 py-4 rounded-lg text-base font-bold uppercase tracking-wider transition-all duration-300"
                                style={{
                                    background: 'transparent',
                                    border: '1px solid rgba(123,47,190,0.4)',
                                    color: '#C77DFF',
                                    fontFamily: "'Rajdhani', sans-serif",
                                }}
                            >
                                Comprar Agora
                            </Link>
                        </div>

                        {/* Wishlist & Share */}
                        <div className="flex gap-3 mb-6">
                            <button className="flex items-center gap-2 px-4 py-2 rounded-lg text-xs transition-all" style={{ background: '#0D0D1A', border: '1px solid rgba(123,47,190,0.15)', color: '#8888AA', fontFamily: "'Rajdhani', sans-serif" }}>
                                <Heart size={14} /> Favoritos
                            </button>
                            <button className="flex items-center gap-2 px-4 py-2 rounded-lg text-xs transition-all" style={{ background: '#0D0D1A', border: '1px solid rgba(123,47,190,0.15)', color: '#8888AA', fontFamily: "'Rajdhani', sans-serif" }}>
                                <Share2 size={14} /> Partilhar
                            </button>
                        </div>

                        {/* Delivery info */}
                        <div className="space-y-3 p-4 rounded-xl" style={{ background: '#0D0D1A', border: '1px solid rgba(123,47,190,0.1)' }}>
                            <div className="flex items-center gap-3 text-sm" style={{ color: '#AAAACC' }}>
                                <Truck size={16} style={{ color: '#C77DFF' }} />
                                <span style={{ fontFamily: "'Rajdhani', sans-serif" }}>Entrega em Maputo: 1-2 dias úteis</span>
                            </div>
                            <div className="flex items-center gap-3 text-sm" style={{ color: '#AAAACC' }}>
                                <Shield size={16} style={{ color: '#C77DFF' }} />
                                <span style={{ fontFamily: "'Rajdhani', sans-serif" }}>Garantia local incluída</span>
                            </div>
                        </div>
                    </motion.div>
                </div>

                {/* Tabs: Specs & Reviews */}
                <div className="mt-16">
                    <div className="flex gap-1 mb-8 border-b" style={{ borderColor: 'rgba(123,47,190,0.15)' }}>
                        {(['specs', 'reviews'] as const).map((tab) => (
                            <button
                                key={tab}
                                onClick={() => setActiveTab(tab)}
                                className="px-6 py-3 text-sm font-bold uppercase tracking-wider transition-all relative"
                                style={{
                                    color: activeTab === tab ? '#C77DFF' : '#555566',
                                    fontFamily: "'Rajdhani', sans-serif",
                                }}
                            >
                                {tab === 'specs' ? 'Especificações' : 'Avaliações'}
                                {activeTab === tab && (
                                    <motion.div layoutId="tab-indicator" className="absolute bottom-0 left-0 right-0 h-[2px]" style={{ background: '#C77DFF' }} />
                                )}
                            </button>
                        ))}
                    </div>

                    {activeTab === 'specs' && product.fullSpecs && (
                        <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="rounded-xl overflow-hidden" style={{ border: '1px solid rgba(123,47,190,0.15)' }}>
                            {Object.entries(product.fullSpecs).map(([key, value], i) => (
                                <div
                                    key={key}
                                    className="flex flex-col sm:flex-row gap-2 px-6 py-4"
                                    style={{ background: i % 2 === 0 ? '#0A0A12' : '#0D0D1A' }}
                                >
                                    <span className="text-sm font-semibold sm:w-48 flex-shrink-0" style={{ color: '#8888AA', fontFamily: "'Rajdhani', sans-serif" }}>{key}</span>
                                    <span className="text-sm" style={{ color: '#F0F0F0', fontFamily: "'JetBrains Mono', monospace" }}>{value}</span>
                                </div>
                            ))}
                        </motion.div>
                    )}

                    {activeTab === 'reviews' && (
                        <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="space-y-4">
                            {[
                                { name: 'Marcos Silva', date: '15 Fev 2026', rating: 5, text: 'Produto excelente! Chegou bem embalado e exactamente como descrito. A entrega em Maputo foi super rápida.' },
                                { name: 'Lídia Fonseca', date: '10 Fev 2026', rating: 4, text: 'Muito bom! O suporte da Smart Solution MZ respondeu a todas as minhas perguntas antes da compra. Recomendo!' },
                                { name: 'João Macuácua', date: '01 Fev 2026', rating: 5, text: 'Melhor loja de electrónicos em Moçambique. Preço justo e garantia local. Já comprei duas vezes.' },
                            ].map((review, i) => (
                                <div key={i} className="p-5 rounded-xl" style={{ background: '#0D0D1A', border: '1px solid rgba(123,47,190,0.1)' }}>
                                    <div className="flex items-center justify-between mb-3">
                                        <div className="flex items-center gap-3">
                                            <div className="w-10 h-10 rounded-full flex items-center justify-center" style={{ background: 'rgba(123,47,190,0.2)' }}>
                                                <span className="text-sm font-bold" style={{ color: '#C77DFF' }}>{review.name[0]}</span>
                                            </div>
                                            <div>
                                                <p className="text-sm font-semibold text-white" style={{ fontFamily: "'Rajdhani', sans-serif" }}>{review.name}</p>
                                                <p className="text-xs" style={{ color: '#555566' }}>{review.date}</p>
                                            </div>
                                        </div>
                                        <div className="flex gap-0.5">
                                            {Array.from({ length: 5 }).map((_, j) => (
                                                <Star key={j} size={12} fill={j < review.rating ? '#F59E0B' : 'transparent'} stroke={j < review.rating ? '#F59E0B' : '#333'} />
                                            ))}
                                        </div>
                                    </div>
                                    <p className="text-sm" style={{ color: '#AAAACC', fontFamily: "'Inter', sans-serif" }}>{review.text}</p>
                                </div>
                            ))}
                        </motion.div>
                    )}
                </div>
            </div>
        </div>
    );
}
