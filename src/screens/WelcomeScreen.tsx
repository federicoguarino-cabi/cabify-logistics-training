interface Props {
  onNext?: () => void;
}

export function WelcomeScreen({ onNext }: Props) {
  return (
    <div className="h-full flex flex-col items-center justify-center bg-[#1E1B4B] text-white px-5 py-6">
      {/* Brand */}
      <p className="text-[10px] tracking-[0.2em] text-blue-300 uppercase mb-3">cabify logistics</p>

      {/* Block badge */}
      <div className="bg-[#7C3AED] text-white text-xs font-semibold px-4 py-1 rounded-full mb-4 tracking-wide">
        BLOQUE 1
      </div>

      {/* Headline */}
      <h1 className="text-xl font-bold text-center leading-tight mb-2">
        Tu primera simulación
      </h1>

      {/* Body */}
      <p className="text-xs text-blue-200 text-center leading-relaxed mb-5">
        Completa esta simulación rápida para conocer la app antes de tu primer servicio.
      </p>

      {/* Duration hint */}
      <div className="flex items-center gap-2 text-xs text-blue-300 bg-white/10 px-4 py-2 rounded-full mb-6">
        <svg viewBox="0 0 20 20" className="w-4 h-4 fill-current" xmlns="http://www.w3.org/2000/svg">
          <path d="M10 18a8 8 0 100-16 8 8 0 000 16zm.75-13a.75.75 0 00-1.5 0v5c0 .414.336.75.75.75h4a.75.75 0 000-1.5h-3.25V5z" />
        </svg>
        <span>Menos de 5 minutos</span>
      </div>

      {/* Continue button inside the phone */}
      <button
        onClick={onNext}
        className="w-full bg-[#7C3AED] text-white py-3.5 rounded-2xl text-sm font-bold active:scale-[0.98] transition-transform"
      >
        Comenzar
      </button>
    </div>
  );
}
