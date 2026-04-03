import Link from 'next/link';

export default function NotFound() {
  return (
    <div className="flex flex-col items-center justify-center min-h-[80vh] container-custom text-center">
      <h1 className="text-8xl md:text-9xl font-bold mb-4 gradient-text" style={{ fontFamily: "'Orbitron', sans-serif" }}>
        404
      </h1>
      <h2 className="text-2xl md:text-3xl font-bold text-white mb-6 uppercase tracking-widest" style={{ fontFamily: "'Orbitron', sans-serif" }}>
        Página Não Encontrada
      </h2>
      <p className="text-[#8888AA] max-w-md mb-10 leading-relaxed" style={{ fontFamily: "'Rajdhani', sans-serif" }}>
        Desculpe, o link que você seguiu pode estar quebrado ou a página pode ter sido removida.
      </p>
      <Link href="/" className="btn-primary" style={{ padding: '16px 48px' }}>
        Voltar para a Home
      </Link>
    </div>
  );
}
