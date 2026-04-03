'use client';

import { motion } from 'framer-motion';
import Image from 'next/image';
import Link from 'next/link';
import { Trash2, Plus, Minus, ArrowLeft, ShoppingBag, Shield, Truck } from 'lucide-react';
import { useCart } from '@/data/cart';
import { formatPrice } from '@/data/products';

export default function CartPage() {
    const { items, removeItem, updateQuantity, clearCart, totalItems, totalPrice } = useCart();

    if (items.length === 0) {
        return (
            <div className="pt-32 pb-16 container-custom text-center">
                <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }}>
                    <div className="w-24 h-24 rounded-full mx-auto mb-6 flex items-center justify-center" style={{ background: 'rgba(123,47,190,0.1)' }}>
                        <ShoppingBag size={40} style={{ color: '#555566' }} />
                    </div>
                    <h1 className="text-2xl font-bold mb-3" style={{ fontFamily: "'Orbitron', sans-serif", color: '#555566' }}>
                        Carrinho Vazio
                    </h1>
                    <p className="text-sm mb-8" style={{ color: '#444455', fontFamily: "'Rajdhani', sans-serif" }}>
                        Não tem nenhum produto no carrinho. Explore a nossa loja!
                    </p>
                    <Link href="/loja" className="btn-primary px-8 py-4 text-base">
                        Explorar Loja
                    </Link>
                </motion.div>
            </div>
        );
    }

    return (
        <div className="pt-24 pb-16" style={{ background: '#000000' }}>
            <div className="container-custom">
                <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
                    {/* Header */}
                    <div className="flex items-center justify-between mb-10 pt-6">
                        <div>
                            <Link href="/loja" className="inline-flex items-center gap-2 text-sm mb-4 transition-colors hover:text-white" style={{ color: '#8888AA', fontFamily: "'Rajdhani', sans-serif" }}>
                                <ArrowLeft size={14} /> Continuar a Comprar
                            </Link>
                            <h1 className="text-3xl font-bold" style={{ fontFamily: "'Orbitron', sans-serif" }}>
                                <span className="gradient-text">Carrinho</span>
                            </h1>
                            <p className="text-sm mt-1" style={{ color: '#8888AA', fontFamily: "'Rajdhani', sans-serif" }}>
                                {totalItems} {totalItems === 1 ? 'item' : 'itens'} no carrinho
                            </p>
                        </div>
                        <button
                            onClick={clearCart}
                            className="flex items-center gap-2 px-4 py-2 rounded-lg text-xs font-medium transition-all hover:bg-red-500/10"
                            style={{ color: '#EF4444', border: '1px solid rgba(239,68,68,0.2)', fontFamily: "'Rajdhani', sans-serif" }}
                        >
                            <Trash2 size={14} /> Limpar Tudo
                        </button>
                    </div>

                    <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                        {/* Items */}
                        <div className="lg:col-span-2 space-y-4">
                            {items.map((item, i) => (
                                <motion.div
                                    key={item.id}
                                    initial={{ opacity: 0, y: 10 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    transition={{ delay: i * 0.05 }}
                                    className="flex gap-4 p-4 rounded-xl"
                                    style={{ background: '#0D0D1A', border: '1px solid rgba(123,47,190,0.15)' }}
                                >
                                    {/* Image */}
                                    <Link href={`/produto/${item.id}`} className="w-24 h-24 sm:w-28 sm:h-28 rounded-lg overflow-hidden flex-shrink-0" style={{ background: '#0A0A12' }}>
                                        <Image src={item.image} alt={item.name} width={112} height={112} className="w-full h-full object-contain p-2" />
                                    </Link>

                                    {/* Info */}
                                    <div className="flex-1 min-w-0">
                                        <Link href={`/produto/${item.id}`}>
                                            <h3 className="text-sm font-semibold text-white mb-1 hover:text-purple-300 transition-colors line-clamp-2" style={{ fontFamily: "'Rajdhani', sans-serif" }}>
                                                {item.name}
                                            </h3>
                                        </Link>
                                        {(item.selectedColor || item.selectedStorage) && (
                                            <p className="text-xs mb-2" style={{ color: '#666688', fontFamily: "'JetBrains Mono', monospace" }}>
                                                {[item.selectedColor, item.selectedStorage].filter(Boolean).join(' • ')}
                                            </p>
                                        )}
                                        <p className="text-lg font-bold mb-3" style={{ color: '#C77DFF', fontFamily: "'Orbitron', sans-serif" }}>
                                            {formatPrice(item.price)}
                                        </p>

                                        <div className="flex items-center justify-between">
                                            <div className="flex items-center gap-2">
                                                <button
                                                    onClick={() => updateQuantity(item.id, item.quantity - 1)}
                                                    className="w-8 h-8 rounded-lg flex items-center justify-center transition-all"
                                                    style={{ background: '#0A0A12', border: '1px solid rgba(123,47,190,0.15)', color: '#AAAACC' }}
                                                >
                                                    <Minus size={12} />
                                                </button>
                                                <span className="w-8 text-center text-sm font-medium" style={{ fontFamily: "'JetBrains Mono', monospace" }}>{item.quantity}</span>
                                                <button
                                                    onClick={() => updateQuantity(item.id, item.quantity + 1)}
                                                    className="w-8 h-8 rounded-lg flex items-center justify-center transition-all"
                                                    style={{ background: '#0A0A12', border: '1px solid rgba(123,47,190,0.15)', color: '#AAAACC' }}
                                                >
                                                    <Plus size={12} />
                                                </button>
                                            </div>

                                            <div className="flex items-center gap-4">
                                                <span className="text-sm font-bold" style={{ color: '#F0F0F0', fontFamily: "'JetBrains Mono', monospace" }}>
                                                    {formatPrice(item.price * item.quantity)}
                                                </span>
                                                <button
                                                    onClick={() => removeItem(item.id)}
                                                    className="p-2 rounded-lg transition-all hover:bg-red-500/10"
                                                    style={{ color: '#EF4444' }}
                                                    aria-label="Remover"
                                                >
                                                    <Trash2 size={14} />
                                                </button>
                                            </div>
                                        </div>
                                    </div>
                                </motion.div>
                            ))}
                        </div>

                        {/* Summary */}
                        <div className="lg:col-span-1">
                            <div className="rounded-xl p-6 sticky top-24" style={{ background: '#0D0D1A', border: '1px solid rgba(123,47,190,0.15)' }}>
                                <h3 className="text-lg font-bold mb-6 text-white" style={{ fontFamily: "'Orbitron', sans-serif" }}>Resumo</h3>

                                <div className="space-y-3 mb-6">
                                    <div className="flex justify-between text-sm" style={{ color: '#8888AA' }}>
                                        <span style={{ fontFamily: "'Rajdhani', sans-serif" }}>Subtotal ({totalItems} itens)</span>
                                        <span style={{ fontFamily: "'JetBrains Mono', monospace" }}>{formatPrice(totalPrice)}</span>
                                    </div>
                                    <div className="flex justify-between text-sm" style={{ color: '#8888AA' }}>
                                        <span style={{ fontFamily: "'Rajdhani', sans-serif" }}>Entrega</span>
                                        <span className="font-medium" style={{ color: '#22C55E', fontFamily: "'Rajdhani', sans-serif" }}>Grátis</span>
                                    </div>
                                    <div className="h-px" style={{ background: 'rgba(123,47,190,0.15)' }} />
                                    <div className="flex justify-between items-end">
                                        <span className="text-sm font-bold text-white" style={{ fontFamily: "'Rajdhani', sans-serif" }}>Total</span>
                                        <span className="text-xl font-bold" style={{ color: '#C77DFF', fontFamily: "'Orbitron', sans-serif" }}>{formatPrice(totalPrice)}</span>
                                    </div>
                                </div>

                                <button className="w-full btn-primary py-4 text-base mb-4">
                                    Finalizar Compra
                                </button>

                                <div className="space-y-3 mt-6">
                                    <div className="flex items-center gap-2 text-xs" style={{ color: '#666688' }}>
                                        <Truck size={14} style={{ color: '#C77DFF' }} />
                                        <span style={{ fontFamily: "'Rajdhani', sans-serif" }}>Entrega grátis em Maputo</span>
                                    </div>
                                    <div className="flex items-center gap-2 text-xs" style={{ color: '#666688' }}>
                                        <Shield size={14} style={{ color: '#C77DFF' }} />
                                        <span style={{ fontFamily: "'Rajdhani', sans-serif" }}>Pagamento seguro via M-Pesa</span>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </motion.div>
            </div>
        </div>
    );
}
