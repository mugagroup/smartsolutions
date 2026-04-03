'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { motion, AnimatePresence } from 'framer-motion';
import { Search, ShoppingCart, Menu, X, ChevronDown } from 'lucide-react';
import { useCart } from '@/data/cart';
import { categories } from '@/data/products';

export default function Header() {
    const [scrolled, setScrolled] = useState(false);
    const [mobileOpen, setMobileOpen] = useState(false);
    const [searchOpen, setSearchOpen] = useState(false);
    const { totalItems } = useCart();

    useEffect(() => {
        const handleScroll = () => setScrolled(window.scrollY > 20);
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    useEffect(() => {
        if (mobileOpen) {
            document.body.style.overflow = 'hidden';
        } else {
            document.body.style.overflow = '';
        }
        return () => { document.body.style.overflow = ''; };
    }, [mobileOpen]);

    const navLinks = [
        { name: 'Home', href: '/' },
        { name: 'Loja', href: '/loja' },
        { name: 'Sobre', href: '/sobre' },
        { name: 'Contacto', href: '/contacto' },
    ];

    return (
        <>
            <header
                className="fixed top-0 left-0 right-0 z-50 transition-all duration-500"
                style={{
                    background: scrolled ? 'rgba(0,0,0,0.85)' : 'rgba(0,0,0,0.5)',
                    backdropFilter: 'blur(20px)',
                    WebkitBackdropFilter: 'blur(20px)',
                    borderBottom: scrolled
                        ? '1px solid rgba(123,47,190,0.4)'
                        : '1px solid rgba(123,47,190,0.15)',
                }}
            >
                {/* Scanline overlay */}
                <div className="absolute inset-0 pointer-events-none overflow-hidden opacity-30">
                    <div
                        className="absolute inset-0"
                        style={{
                            background: 'repeating-linear-gradient(0deg, transparent, transparent 2px, rgba(123,47,190,0.03) 2px, rgba(123,47,190,0.03) 4px)',
                        }}
                    />
                </div>

                <div className="container-custom relative z-10">
                    <div className="flex items-center justify-between h-14 md:h-16 lg:h-20">
                        {/* Logo */}
                        <Link href="/" className="flex items-center gap-2 group relative z-10">
                            <div className="relative">
                                <Image
                                    src="/logo-white.png"
                                    alt="Smart Solution MZ"
                                    width={200}
                                    height={60}
                                    className="w-auto object-contain transition-all duration-300 group-hover:brightness-110"
                                    style={{ height: '48px' }}
                                    priority
                                />
                                <div
                                    className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"
                                    style={{
                                        filter: 'blur(15px)',
                                        background: 'radial-gradient(circle, rgba(123,47,190,0.4) 0%, transparent 70%)',
                                    }}
                                />
                            </div>
                        </Link>

                        {/* Desktop Nav */}
                        <nav className="hidden lg:flex items-center gap-4">
                            {navLinks.map((link) => (
                                <Link
                                    key={link.name}
                                    href={link.href}
                                    className="relative px-4 py-2 text-sm font-medium tracking-wide uppercase transition-all duration-300 hover:text-white group"
                                    style={{
                                        fontFamily: "'Rajdhani', sans-serif",
                                        color: '#AAAACC',
                                        letterSpacing: '2px',
                                    }}
                                >
                                    {link.name}
                                    <span
                                        className="absolute bottom-0 left-1/2 -translate-x-1/2 w-0 h-[2px] group-hover:w-3/4 transition-all duration-300"
                                        style={{ background: 'linear-gradient(90deg, transparent, #C77DFF, transparent)' }}
                                    />
                                </Link>
                            ))}

                            {/* Categories dropdown */}
                            <div className="relative group">
                                <button
                                    className="flex items-center gap-1 px-4 py-2 text-sm font-medium tracking-wide uppercase transition-all duration-300 hover:text-white"
                                    style={{
                                        fontFamily: "'Rajdhani', sans-serif",
                                        color: '#AAAACC',
                                        letterSpacing: '2px',
                                    }}
                                >
                                    Categorias <ChevronDown size={14} className="transition-transform group-hover:rotate-180" />
                                </button>
                                <div className="absolute top-full left-0 pt-2 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-300">
                                    <div
                                        className="rounded-lg overflow-hidden p-2 min-w-[240px]"
                                        style={{
                                            background: 'rgba(13,13,26,0.95)',
                                            backdropFilter: 'blur(20px)',
                                            border: '1px solid rgba(123,47,190,0.3)',
                                            boxShadow: '0 20px 40px rgba(0,0,0,0.5)',
                                        }}
                                    >
                                        {categories.map((cat) => (
                                            <Link
                                                key={cat.id}
                                                href={`/loja?categoria=${cat.slug}`}
                                                className="flex items-center gap-3 px-4 py-3 rounded-md transition-all duration-200 hover:bg-white/5"
                                                style={{ fontFamily: "'Rajdhani', sans-serif" }}
                                            >
                                                <span className="text-xl">{cat.icon}</span>
                                                <span className="text-sm text-gray-300">{cat.name}</span>
                                                <span
                                                    className="ml-auto text-xs px-2 py-0.5 rounded-full"
                                                    style={{ background: 'rgba(123,47,190,0.2)', color: '#C77DFF' }}
                                                >
                                                    {cat.count}
                                                </span>
                                            </Link>
                                        ))}
                                    </div>
                                </div>
                            </div>
                        </nav>

                        {/* Right side */}
                        <div className="flex items-center gap-2 md:gap-4">
                            {/* Search toggle */}
                            <button
                                onClick={() => setSearchOpen(!searchOpen)}
                                className="p-2 rounded-lg transition-all duration-300 hover:bg-white/5"
                                style={{ color: '#AAAACC' }}
                                aria-label="Pesquisar"
                            >
                                <Search size={20} />
                            </button>

                            {/* Cart */}
                            <Link
                                href="/carrinho"
                                className="relative p-2 rounded-lg transition-all duration-300 hover:bg-white/5"
                                style={{ color: '#AAAACC' }}
                                aria-label="Carrinho"
                            >
                                <ShoppingCart size={20} />
                                {totalItems > 0 && (
                                    <motion.span
                                        initial={{ scale: 0 }}
                                        animate={{ scale: 1 }}
                                        className="absolute -top-1 -right-1 min-w-[18px] h-[18px] flex items-center justify-center rounded-full text-[10px] font-bold text-white"
                                        style={{ background: 'linear-gradient(135deg, #7B2FBE, #E040FB)' }}
                                    >
                                        {totalItems}
                                    </motion.span>
                                )}
                            </Link>

                            {/* CTA Button (desktop) */}
                            <Link
                                href="/contacto"
                                className="hidden md:inline-flex items-center gap-2 px-5 py-2 rounded-lg text-sm font-semibold uppercase tracking-wider transition-all duration-300"
                                style={{
                                    fontFamily: "'Rajdhani', sans-serif",
                                    background: 'linear-gradient(135deg, #7B2FBE, #9B59B6)',
                                    color: 'white',
                                    letterSpacing: '1.5px',
                                    boxShadow: '0 0 20px rgba(123,47,190,0.3)',
                                }}
                            >
                                Contactar
                            </Link>

                            {/* Hamburger */}
                            <button
                                onClick={() => setMobileOpen(!mobileOpen)}
                                className="lg:hidden p-2 rounded-lg transition-all duration-300 hover:bg-white/5"
                                style={{ color: '#AAAACC' }}
                                aria-label="Menu"
                            >
                                {mobileOpen ? <X size={24} /> : <Menu size={24} />}
                            </button>
                        </div>
                    </div>
                </div>

                {/* Search Bar */}
                <AnimatePresence>
                    {searchOpen && (
                        <motion.div
                            initial={{ height: 0, opacity: 0 }}
                            animate={{ height: 'auto', opacity: 1 }}
                            exit={{ height: 0, opacity: 0 }}
                            transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
                            className="relative overflow-hidden"
                            style={{
                                background: 'rgba(10,10,15,0.98)',
                                backdropFilter: 'blur(30px)',
                                borderTop: '1px solid rgba(123,47,190,0.3)',
                                borderBottom: '1px solid rgba(123,47,190,0.1)',
                                boxShadow: '0 10px 40px rgba(0,0,0,0.4)'
                            }}
                        >
                            <div className="container-custom py-8 md:py-12">
                                <div className="relative max-w-3xl mx-auto group">
                                    <div className="absolute inset-x-0 -inset-y-0 bg-gradient-to-r from-purple-600/20 to-pink-600/20 blur-xl opacity-0 group-focus-within:opacity-100 transition-opacity duration-500" />

                                    <div className="relative">
                                        <Search size={22} className="absolute left-6 top-1/2 -translate-y-1/2" style={{ color: '#C77DFF' }} />
                                        <input
                                            type="text"
                                            placeholder="O que você está procurando hoje?..."
                                            className="w-full pl-16 pr-16 py-5 rounded-2xl text-lg text-white placeholder-gray-500 outline-none transition-all duration-300 focus:ring-1 focus:ring-purple-500/50"
                                            style={{
                                                background: 'rgba(13,13,26,0.7)',
                                                border: '1px solid rgba(123,47,190,0.2)',
                                                fontFamily: "'Rajdhani', sans-serif",
                                                letterSpacing: '0.5px'
                                            }}
                                            autoFocus
                                        />
                                        <button
                                            onClick={() => setSearchOpen(false)}
                                            className="absolute right-6 top-1/2 -translate-y-1/2 p-2 hover:bg-white/10 rounded-xl transition-colors group/close"
                                            style={{ color: '#8888AA' }}
                                            title="Fechar pesquisa"
                                        >
                                            <X size={20} className="group-hover/close:rotate-90 transition-transform" />
                                        </button>
                                    </div>

                                    <div className="mt-4 flex flex-wrap items-center gap-4 px-2">
                                        <span className="text-[10px] sm:text-xs uppercase tracking-[0.2em] font-medium" style={{ color: '#666688' }}>Sugestões: </span>
                                        {['iPhone', 'MacBook', 'Gaming', 'Fones'].map(tag => (
                                            <button
                                                key={tag}
                                                className="text-[10px] sm:text-xs px-3 py-1.5 rounded-full border border-white/5 transition-all hover:border-purple-500/30 hover:bg-purple-500/5"
                                                style={{ color: '#AAAACC', fontFamily: "'Rajdhani', sans-serif" }}
                                            >
                                                {tag}
                                            </button>
                                        ))}
                                    </div>
                                </div>
                            </div>
                        </motion.div>
                    )}
                </AnimatePresence>
            </header>

            {/* Mobile Drawer */}
            <AnimatePresence>
                {mobileOpen && (
                    <>
                        <motion.div
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            exit={{ opacity: 0 }}
                            onClick={() => setMobileOpen(false)}
                            className="fixed inset-0 z-40 bg-black/60 backdrop-blur-sm lg:hidden"
                        />
                        <motion.div
                            initial={{ x: '100%' }}
                            animate={{ x: 0 }}
                            exit={{ x: '100%' }}
                            transition={{ type: 'spring', damping: 25, stiffness: 200 }}
                            className="fixed top-0 right-0 bottom-0 w-[280px] z-50 lg:hidden overflow-y-auto"
                            style={{
                                background: 'linear-gradient(180deg, #0A0A0F 0%, #0D0D1A 100%)',
                                borderLeft: '1px solid rgba(123,47,190,0.3)',
                            }}
                        >
                            <div className="flex items-center justify-between p-4 border-b" style={{ borderColor: 'rgba(123,47,190,0.2)' }}>
                                <span className="text-lg font-bold" style={{ fontFamily: "'Orbitron', sans-serif", color: '#C77DFF' }}>Menu</span>
                                <button onClick={() => setMobileOpen(false)} className="p-2" style={{ color: '#AAAACC' }}>
                                    <X size={20} />
                                </button>
                            </div>

                            <nav className="p-4 flex flex-col gap-1">
                                {navLinks.map((link) => (
                                    <Link
                                        key={link.name}
                                        href={link.href}
                                        onClick={() => setMobileOpen(false)}
                                        className="px-4 py-3 rounded-lg text-base font-medium transition-all duration-200 hover:bg-white/5"
                                        style={{
                                            fontFamily: "'Rajdhani', sans-serif",
                                            color: '#AAAACC',
                                            letterSpacing: '1px',
                                        }}
                                    >
                                        {link.name}
                                    </Link>
                                ))}

                                <div className="mt-2 mb-2 h-px" style={{ background: 'rgba(123,47,190,0.2)' }} />
                                <span className="px-4 py-2 text-xs uppercase tracking-widest" style={{ color: '#8888AA' }}>Categorias</span>
                                {categories.map((cat) => (
                                    <Link
                                        key={cat.id}
                                        href={`/loja?categoria=${cat.slug}`}
                                        onClick={() => setMobileOpen(false)}
                                        className="flex items-center gap-3 px-4 py-2.5 rounded-lg text-sm transition-all duration-200 hover:bg-white/5"
                                        style={{ fontFamily: "'Rajdhani', sans-serif", color: '#8888AA' }}
                                    >
                                        <span>{cat.icon}</span>
                                        <span>{cat.name}</span>
                                    </Link>
                                ))}
                            </nav>

                            <div className="p-4 mt-auto">
                                <Link
                                    href="/contacto"
                                    onClick={() => setMobileOpen(false)}
                                    className="block w-full text-center py-3 rounded-lg text-sm font-bold uppercase tracking-wider transition-all duration-300"
                                    style={{
                                        fontFamily: "'Rajdhani', sans-serif",
                                        background: 'linear-gradient(135deg, #7B2FBE, #9B59B6)',
                                        color: 'white',
                                    }}
                                >
                                    Contactar
                                </Link>
                            </div>
                        </motion.div>
                    </>
                )}
            </AnimatePresence>
        </>
    );
}
