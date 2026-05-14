interface Props {
  current: number;
  total: number;
}

export function ProgressHeader({ current, total }: Props) {
  const pct = Math.round((current / total) * 100);

  return (
    <div className="w-full max-w-sm px-4 pt-4 pb-2">
      <div className="flex items-center justify-between mb-2">
        <span className="text-xs font-semibold text-white/70 uppercase tracking-widest">
          Bloque 1
        </span>
        <span className="text-xs font-semibold text-white/70">
          Paso {current} de {total}
        </span>
      </div>
      <div className="w-full h-1.5 bg-white/20 rounded-full overflow-hidden">
        <div
          className="h-full bg-[#7C3AED] rounded-full transition-all duration-500"
          style={{ width: `${pct}%` }}
        />
      </div>
    </div>
  );
}
