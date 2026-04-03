export default function Loading() {
  return (
    <div className="flex flex-col items-center justify-center min-h-[60vh] gap-6">
      <div className="relative w-20 h-20">
        <div className="absolute inset-0 border-4 border-purple-500/20 rounded-full" />
        <div className="absolute inset-0 border-4 border-t-purple-500 rounded-full animate-spin" />
        <div className="absolute inset-0 flex items-center justify-center">
            <div className="w-10 h-10 bg-purple-500/10 rounded-full animate-pulse blur-sm" />
        </div>
      </div>
      <p className="text-purple-400 font-medium animate-pulse tracking-widest uppercase text-xs" style={{ fontFamily: "'Orbitron', sans-serif" }}>
        Carregando...
      </p>
    </div>
  );
}
