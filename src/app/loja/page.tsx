'use client';

import { useState, useMemo } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { Search, SlidersHorizontal, ShoppingCart, Star, Heart, X, ChevronDown } from 'lucide-react';
import { products, categories, brands, formatPrice, Product } from '@/data/products';
import { useCart } from '@/data/cart';
import { useSearchParams } from 'next/navigation';
import { Suspense } from 'react';

function StoreContent() {
    const searchParams = useSearchParams();
    const initialCategory = searchParams.get('categoria') || '';

    const [selectedCategory, setSelectedCategory] = useState(initialCategory);
    const [selectedBrand, setSelectedBrand] = useState('');
    const [priceRange, setPriceRange] = useState<[number, number]>([0, 250000]);
    const [sortBy, setSortBy] = useState('popular');
    const [searchQuery, setSearchQuery] = useState('');
    const [showFilters, setShowFilters] = useState(false);
    const { addItem } = useCart();

    const filtered = useMemo(() => {
        let result = [...products];
        if (selectedCategory) result = result.filter(p => p.category === selectedCategory);
        if (selectedBrand) result = result.filter(p => p.brand === selectedBrand);
        result = result.filter(p => p.price >= priceRange[0] && p.price <= priceRange[1]);
        if (searchQuery) {
            const q = searchQuery.toLowerCase();
            result = result.filter(p =>
                p.name.toLowerCase().includes(q) || p.brand.toLowerCase().includes(q) || p.category.toLowerCase().includes(q)
            );
        }
        switch (sortBy) {
            case 'price-low': result.sort((a, b) => a.price - b.price); break;
            case 'price-high': result.sort((a, b) => b.price - a.price); break;
            case 'rating': result.sort((a, b) => b.rating - a.rating); break;
            case 'newest': result.sort((a, b) => Number(b.id) - Number(a.id)); break;
        }
        return result;
    }, [selectedCategory, selectedBrand, priceRange, sortBy, searchQuery]);

    const badgeColors: Record<string, string> = {
        Novo: 'linear-gradient(135deg, #0066FF, #00AAFF)',
        Promoção: 'linear-gradient(135deg, #E040FB, #7B2FBE)',
        Bestseller: 'linear-gradient(135deg, #F59E0B, #EF4444)',
    };

    return (
        <div style={{ background: '#000000', paddingTop: '140px', paddingBottom: '120px' }}>
            <div className="container-custom">
                {/* Page Header */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    style={{ marginBottom: '64px' }}
                >
                    <div className="flex items-center text-xs" style={{ color: '#8888AA', gap: '8px', marginBottom: '20px' }}>
                        <Link href="/" className="hover:text-white transition-colors">Home</Link>
                        <span>/</span>
                        <span style={{ color: '#C77DFF' }}>Loja</span>
                    </div>
                    <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold" style={{ fontFamily: "'Orbitron', sans-serif", marginBottom: '16px' }}>
                        <span className="gradient-text">Loja</span>
                    </h1>
                    <p style={{ color: '#8888AA', fontFamily: "'Rajdhani', sans-serif" }}>
                        {filtered.length} produtos encontrados
                    </p>
                </motion.div>

                {/* Search & Controls */}
                <div className="flex flex-col sm:flex-row" style={{ gap: '20px', marginBottom: '48px' }}>
                    <div className="relative flex-1">
                        <Search size={18} className="absolute left-4 top-1/2 -translate-y-1/2" style={{ color: '#555566' }} />
                        <input
                            type="text"
                            value={searchQuery}
                            onChange={(e) => setSearchQuery(e.target.value)}
                            placeholder="Pesquisar produtos..."
                            className="w-full pr-4 rounded-lg text-sm text-white placeholder-gray-600 outline-none transition-all duration-300"
                            style={{
                                background: '#0D0D1A',
                                border: '1px solid rgba(123,47,190,0.2)',
                                fontFamily: "'Inter', sans-serif",
                                paddingLeft: '48px',
                                paddingRight: '16px',
                                paddingTop: '14px',
                                paddingBottom: '14px',
                            }}
                        />
                    </div>
                    <div className="flex gap-3">
                        <button
                            onClick={() => setShowFilters(!showFilters)}
                            className="flex items-center gap-2 px-4 py-3 rounded-lg text-sm transition-all duration-300 lg:hidden"
                            style={{
                                background: showFilters ? 'rgba(123,47,190,0.2)' : '#0D0D1A',
                                border: '1px solid rgba(123,47,190,0.2)',
                                color: '#AAAACC',
                                fontFamily: "'Rajdhani', sans-serif",
                            }}
                        >
                            <SlidersHorizontal size={16} /> Filtros
                        </button>
                        <div className="relative">
                            <select
                                value={sortBy}
                                onChange={(e) => setSortBy(e.target.value)}
                                className="appearance-none px-4 pr-10 py-3 rounded-lg text-sm text-white outline-none cursor-pointer"
                                style={{
                                    background: '#0D0D1A',
                                    border: '1px solid rgba(123,47,190,0.2)',
                                    fontFamily: "'Rajdhani', sans-serif",
                                }}
                            >
                                <option value="popular">Mais Popular</option>
                                <option value="price-low">Menor Preço</option>
                                <option value="price-high">Maior Preço</option>
                                <option value="rating">Melhor Avaliação</option>
                                <option value="newest">Mais Recente</option>
                            </select>
                            <ChevronDown size={14} className="absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none" style={{ color: '#666' }} />
                        </div>
                    </div>
                </div>

                <div className="flex gap-8 lg:gap-10">
                    {/* Sidebar Filters */}
                    <aside
                        className={`${showFilters ? 'block' : 'hidden'} lg:block w-full lg:w-64 flex-shrink-0`}
                    >
                        <div
                            className="rounded-xl p-6 sticky top-24 space-y-6"
                            style={{ background: '#0D0D1A', border: '1px solid rgba(123,47,190,0.15)' }}
                        >
                            {/* Categories */}
                            <div>
                                <h3 className="text-sm font-bold uppercase tracking-wider mb-4" style={{ color: '#C77DFF', fontFamily: "'Orbitron', sans-serif", fontSize: '11px' }}>
                                    Categorias
                                </h3>
                                <div className="space-y-1">
                                    <button
                                        onClick={() => setSelectedCategory('')}
                                        className={`w-full text-left px-3 py-2 rounded-lg text-sm transition-all ${!selectedCategory ? 'text-white' : ''}`}
                                        style={{
                                            background: !selectedCategory ? 'rgba(123,47,190,0.15)' : 'transparent',
                                            color: selectedCategory ? '#8888AA' : 'white',
                                            fontFamily: "'Rajdhani', sans-serif",
                                        }}
                                    >
                                        Todas
                                    </button>
                                    {categories.map(cat => (
                                        <button
                                            key={cat.id}
                                            onClick={() => setSelectedCategory(selectedCategory === cat.slug ? '' : cat.slug)}
                                            className="w-full text-left px-3 py-2 rounded-lg text-sm transition-all flex items-center justify-between"
                                            style={{
                                                background: selectedCategory === cat.slug ? 'rgba(123,47,190,0.15)' : 'transparent',
                                                color: selectedCategory === cat.slug ? 'white' : '#8888AA',
                                                fontFamily: "'Rajdhani', sans-serif",
                                            }}
                                        >
                                            <span>{cat.icon} {cat.name}</span>
                                            <span className="text-xs" style={{ color: '#555566' }}>{cat.count}</span>
                                        </button>
                                    ))}
                                </div>
                            </div>

                            {/* Brands */}
                            <div>
                                <h3 className="text-sm font-bold uppercase tracking-wider mb-4" style={{ color: '#C77DFF', fontFamily: "'Orbitron', sans-serif", fontSize: '11px' }}>
                                    Marcas
                                </h3>
                                <div className="space-y-1">
                                    <button
                                        onClick={() => setSelectedBrand('')}
                                        className="w-full text-left px-3 py-2 rounded-lg text-sm transition-all"
                                        style={{
                                            background: !selectedBrand ? 'rgba(123,47,190,0.15)' : 'transparent',
                                            color: selectedBrand ? '#8888AA' : 'white',
                                            fontFamily: "'Rajdhani', sans-serif",
                                        }}
                                    >
                                        Todas
                                    </button>
                                    {brands.map(brand => (
                                        <button
                                            key={brand}
                                            onClick={() => setSelectedBrand(selectedBrand === brand ? '' : brand)}
                                            className="w-full text-left px-3 py-2 rounded-lg text-sm transition-all"
                                            style={{
                                                background: selectedBrand === brand ? 'rgba(123,47,190,0.15)' : 'transparent',
                                                color: selectedBrand === brand ? 'white' : '#8888AA',
                                                fontFamily: "'Rajdhani', sans-serif",
                                            }}
                                        >
                                            {brand}
                                        </button>
                                    ))}
                                </div>
                            </div>

                            {/* Active filters */}
                            {(selectedCategory || selectedBrand) && (
                                <button
                                    onClick={() => { setSelectedCategory(''); setSelectedBrand(''); }}
                                    className="flex items-center gap-2 text-xs font-medium px-3 py-2 rounded-lg transition-all hover:bg-red-500/10"
                                    style={{ color: '#EF4444', fontFamily: "'Rajdhani', sans-serif" }}
                                >
                                    <X size={12} /> Limpar Filtros
                                </button>
                            )}
                        </div>
                    </aside>

                    {/* Product Grid */}
                    <div className="flex-1">
                        {filtered.length === 0 ? (
                            <div className="text-center py-20">
                                <p className="text-xl mb-2" style={{ color: '#555566', fontFamily: "'Orbitron', sans-serif" }}>
                                    Nenhum produto encontrado
                                </p>
                                <p className="text-sm" style={{ color: '#444455' }}>Tente ajustar os filtros</p>
                            </div>
                        ) : (
                            <motion.div
                                initial="hidden"
                                animate="visible"
                                variants={{ hidden: {}, visible: { transition: { staggerChildren: 0.05 } } }}
                                className="grid grid-cols-2 xl:grid-cols-3"
                                style={{ gap: '28px' }}
                            >
                                {filtered.map(product => (
                                    <motion.div
                                        key={product.id}
                                        variants={{ hidden: { opacity: 0, y: 20 }, visible: { opacity: 1, y: 0 } }}
                                        className="relative group rounded-xl overflow-hidden card-hover"
                                        style={{ background: '#0D0D1A', border: '1px solid rgba(123,47,190,0.15)' }}
                                    >
                                        <div className="absolute top-0 left-0 right-0 h-[2px] opacity-0 group-hover:opacity-100 transition-opacity duration-500" style={{ background: 'linear-gradient(90deg, transparent, #C77DFF, transparent)' }} />
                                        {product.badge && (
                                            <div className="absolute top-3 left-3 z-10 px-3 py-1 rounded-md text-[10px] font-bold uppercase tracking-wider text-white" style={{ background: badgeColors[product.badge], fontFamily: "'Rajdhani', sans-serif" }}>
                                                {product.badge}
                                            </div>
                                        )}
                                        <button className="absolute top-3 right-3 z-10 w-8 h-8 rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all" style={{ background: 'rgba(0,0,0,0.5)' }} aria-label="Favorito">
                                            <Heart size={14} style={{ color: '#C77DFF' }} />
                                        </button>
                                        <Link href={`/produto/${product.id}`} className="block" style={{ background: '#0A0A12' }}>
                                            <div className="aspect-square p-6 flex items-center justify-center">
                                                <Image src={product.image} alt={product.name} width={240} height={240} className="w-full h-full object-contain transition-transform duration-500 group-hover:scale-110" />
                                            </div>
                                        </Link>
                                        <div className="p-4">
                                            <p className="text-xs uppercase tracking-wider mb-1" style={{ color: '#8888AA', fontFamily: "'Rajdhani', sans-serif" }}>{product.brand}</p>
                                            <Link href={`/produto/${product.id}`}>
                                                <h3 className="text-sm font-semibold text-white mb-2 line-clamp-2 hover:text-purple-300 transition-colors" style={{ fontFamily: "'Rajdhani', sans-serif" }}>{product.name}</h3>
                                            </Link>
                                            <div className="flex items-center gap-1 mb-3">
                                                <Star size={12} fill="#F59E0B" stroke="#F59E0B" />
                                                <span className="text-xs" style={{ color: '#F59E0B' }}>{product.rating}</span>
                                                <span className="text-xs" style={{ color: '#555566' }}>({product.reviews})</span>
                                            </div>
                                            <div className="flex items-end gap-2 mb-3">
                                                <span className="text-lg font-bold" style={{ color: '#C77DFF', fontFamily: "'Orbitron', sans-serif" }}>{formatPrice(product.price)}</span>
                                                {product.originalPrice && <span className="text-xs line-through" style={{ color: '#555566' }}>{formatPrice(product.originalPrice)}</span>}
                                            </div>
                                            <button
                                                onClick={() => addItem({ id: product.id, name: product.name, price: product.price, image: product.image, quantity: 1 })}
                                                className="w-full flex items-center justify-center gap-2 py-2 rounded-lg text-xs font-semibold uppercase tracking-wider transition-all duration-300"
                                                style={{ background: 'rgba(123,47,190,0.15)', border: '1px solid rgba(123,47,190,0.3)', color: '#C77DFF', fontFamily: "'Rajdhani', sans-serif" }}
                                                onMouseEnter={e => { e.currentTarget.style.background = 'linear-gradient(135deg, #7B2FBE, #9B59B6)'; e.currentTarget.style.color = 'white'; }}
                                                onMouseLeave={e => { e.currentTarget.style.background = 'rgba(123,47,190,0.15)'; e.currentTarget.style.color = '#C77DFF'; }}
                                            >
                                                <ShoppingCart size={14} />
                                                Adicionar
                                            </button>
                                        </div>
                                    </motion.div>
                                ))}
                            </motion.div>
                        )}
                    </div>
                </div>
            </div>
        </div>
    );
}

export default function Loja() {
    return (
        <Suspense fallback={<div className="pt-24 pb-16 container-custom"><div className="skeleton h-96" /></div>}>
            <StoreContent />
        </Suspense>
    );
}
