import Link from 'next/link';
import Image from 'next/image';
import { Instagram, Facebook, Phone, Mail, MapPin, Clock } from 'lucide-react';

export default function Footer() {
    return (
        <footer style={{ background: '#050508' }}>
            {/* ── Top separator ── */}
            <div style={{ height: '2px', width: '100%', background: 'linear-gradient(90deg, transparent, rgba(123,47,190,0.4), transparent)' }} />

            {/* ── Main Footer ── */}
            <div className="container-custom" style={{ paddingTop: '80px', paddingBottom: '80px' }}>
                <div
                    className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4"
                    style={{ gap: '60px' }}
                >

                    {/* Column 1: Logo & About */}
                    <div className="flex flex-col" style={{ gap: '28px' }}>
                        <Link href="/" className="inline-block">
                            <Image
                                src="/logo-white.png"
                                alt="Smart Solution MZ"
                                width={200}
                                height={60}
                                className="w-auto"
                                style={{ height: '52px' }}
                            />
                        </Link>

                        <p className="text-sm leading-relaxed" style={{ color: '#8888AA', fontFamily: "'Inter', sans-serif" }}>
                            Os melhores electrónicos de alta qualidade em Moçambique. Laptops, smartphones, tablets, consoles e acessórios com garantia e suporte local.
                        </p>

                        <div className="flex" style={{ gap: '12px' }}>
                            {[
                                { icon: Instagram, href: 'https://instagram.com/smart_solution_moz', label: 'Instagram' },
                                { icon: Facebook, href: '#', label: 'Facebook' },
                            ].map(({ icon: Icon, href, label }) => (
                                <a
                                    key={label}
                                    href={href}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="flex items-center justify-center transition-all duration-300 hover:scale-110"
                                    style={{
                                        width: '44px',
                                        height: '44px',
                                        borderRadius: '10px',
                                        background: 'rgba(123,47,190,0.1)',
                                        border: '1px solid rgba(123,47,190,0.2)',
                                        color: '#C77DFF',
                                    }}
                                    aria-label={label}
                                >
                                    <Icon size={18} />
                                </a>
                            ))}
                            <a
                                href="https://wa.me/258840000000"
                                target="_blank"
                                rel="noopener noreferrer"
                                className="flex items-center justify-center transition-all duration-300 hover:scale-110"
                                style={{
                                    width: '44px',
                                    height: '44px',
                                    borderRadius: '10px',
                                    background: 'rgba(37, 211, 102, 0.1)',
                                    border: '1px solid rgba(37, 211, 102, 0.2)',
                                    color: '#25D366',
                                }}
                                aria-label="WhatsApp"
                            >
                                <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
                                    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
                                </svg>
                            </a>
                        </div>
                    </div>

                    {/* Column 2: Quick Links */}
                    <div className="flex flex-col" style={{ gap: '28px' }}>
                        <h4
                            className="text-sm font-bold uppercase tracking-widest"
                            style={{ fontFamily: "'Orbitron', sans-serif", color: '#C77DFF' }}
                        >
                            Navegação
                        </h4>
                        <ul className="flex flex-col" style={{ gap: '18px' }}>
                            {[
                                { name: 'Home', href: '/' },
                                { name: 'Loja', href: '/loja' },
                                { name: 'Sobre Nós', href: '/sobre' },
                                { name: 'Contacto', href: '/contacto' },
                                { name: 'Carrinho', href: '/carrinho' },
                            ].map((link) => (
                                <li key={link.name}>
                                    <Link
                                        href={link.href}
                                        className="text-sm transition-colors duration-300 hover:text-white"
                                        style={{ color: '#8888AA', fontFamily: "'Rajdhani', sans-serif", letterSpacing: '0.5px' }}
                                    >
                                        {link.name}
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Column 3: Categories */}
                    <div className="flex flex-col" style={{ gap: '28px' }}>
                        <h4
                            className="text-sm font-bold uppercase tracking-widest"
                            style={{ fontFamily: "'Orbitron', sans-serif", color: '#C77DFF' }}
                        >
                            Categorias
                        </h4>
                        <ul className="flex flex-col" style={{ gap: '18px' }}>
                            {[
                                { name: 'Laptops & Computadores', href: '/loja?categoria=laptops' },
                                { name: 'Smartphones', href: '/loja?categoria=smartphones' },
                                { name: 'Tablets', href: '/loja?categoria=tablets' },
                                { name: 'Gaming & Consoles', href: '/loja?categoria=gaming' },
                                { name: 'Acessórios', href: '/loja?categoria=acessorios' },
                                { name: 'Smartwatches', href: '/loja?categoria=smartwatches' },
                            ].map((link) => (
                                <li key={link.name}>
                                    <Link
                                        href={link.href}
                                        className="text-sm transition-colors duration-300 hover:text-white"
                                        style={{ color: '#8888AA', fontFamily: "'Rajdhani', sans-serif", letterSpacing: '0.5px' }}
                                    >
                                        {link.name}
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Column 4: Contact */}
                    <div className="flex flex-col" style={{ gap: '28px' }}>
                        <h4
                            className="text-sm font-bold uppercase tracking-widest"
                            style={{ fontFamily: "'Orbitron', sans-serif", color: '#C77DFF' }}
                        >
                            Contacto
                        </h4>
                        <ul className="flex flex-col" style={{ gap: '22px' }}>
                            <li className="flex items-start" style={{ gap: '14px' }}>
                                <MapPin size={16} className="flex-shrink-0" style={{ color: '#C77DFF', marginTop: '3px' }} />
                                <span className="text-sm" style={{ color: '#8888AA', fontFamily: "'Inter', sans-serif" }}>
                                    Av. 24 de Julho, Maputo, Moçambique
                                </span>
                            </li>
                            <li className="flex items-center" style={{ gap: '14px' }}>
                                <Phone size={16} className="flex-shrink-0" style={{ color: '#C77DFF' }} />
                                <a href="tel:+258840000000" className="text-sm transition-colors hover:text-white" style={{ color: '#8888AA' }}>
                                    +258 84 000 0000
                                </a>
                            </li>
                            <li className="flex items-center" style={{ gap: '14px' }}>
                                <Mail size={16} className="flex-shrink-0" style={{ color: '#C77DFF' }} />
                                <a href="mailto:info@smartsolutionmz.co.mz" className="text-sm transition-colors hover:text-white" style={{ color: '#8888AA' }}>
                                    info@smartsolutionmz.co.mz
                                </a>
                            </li>
                            <li className="flex items-center" style={{ gap: '14px' }}>
                                <Clock size={16} className="flex-shrink-0" style={{ color: '#C77DFF' }} />
                                <span className="text-sm" style={{ color: '#8888AA' }}>
                                    Seg-Sáb: 08:00 - 18:00
                                </span>
                            </li>
                        </ul>
                    </div>
                </div>
            </div>

            {/* ── Bottom Bar ── */}
            <div
                style={{
                    borderTop: '1px solid rgba(123,47,190,0.15)',
                    background: '#030305',
                    paddingTop: '28px',
                    paddingBottom: '28px',
                }}
            >
                <div className="container-custom flex flex-col md:flex-row items-center justify-between" style={{ gap: '16px' }}>
                    <p className="text-xs" style={{ color: '#666688' }}>
                        © 2026 Smart Solution MZ. Todos os direitos reservados.
                    </p>
                    <div className="flex items-center" style={{ gap: '24px' }}>
                        <span className="text-xs" style={{ color: '#666688' }}>M-Pesa</span>
                        <span className="text-xs" style={{ color: '#666688' }}>Visa</span>
                        <span className="text-xs" style={{ color: '#666688' }}>Mastercard</span>
                        <span className="text-xs" style={{ color: '#666688' }}>•</span>
                        <Link href="#" className="text-xs transition-colors hover:text-white" style={{ color: '#666688' }}>
                            Política de Privacidade
                        </Link>
                    </div>
                </div>
            </div>
        </footer>
    );
}
