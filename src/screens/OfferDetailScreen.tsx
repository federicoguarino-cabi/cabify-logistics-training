/* Simulates the offer detail screen (PDF section 1.3 right).
   Key tap target: purple "Confirmar" button — approx y: 86–94%, x: 4–76% */
export function OfferDetailScreen() {
  return (
    <div className="h-full flex flex-col bg-white">
      {/* ── Status bar ── 0–5% */}
      <div className="h-[5%] bg-white flex items-center justify-between px-4">
        <span className="text-[10px] text-gray-700 font-medium">16:15</span>
        <div className="flex items-center gap-1">
          <svg className="w-3 h-3 text-gray-600" viewBox="0 0 16 16" fill="currentColor"><rect x="1" y="8" width="2" height="7" rx="1"/><rect x="5" y="5" width="2" height="10" rx="1"/><rect x="9" y="2" width="2" height="13" rx="1"/><rect x="13" y="0" width="2" height="15" rx="1"/></svg>
          <svg className="w-4 h-3 text-gray-600" viewBox="0 0 20 12" fill="currentColor"><rect x="0" y="2" width="17" height="8" rx="2" fill="none" stroke="currentColor" strokeWidth="1.5"/><rect x="17.5" y="4" width="2" height="4" rx="1"/><rect x="1" y="3" width="12" height="6" rx="1"/></svg>
        </div>
      </div>

      {/* ── Header ── 5–12% */}
      <div className="h-[7%] flex items-center justify-between px-4 border-b border-gray-100">
        <div className="flex items-center gap-2">
          <button className="text-gray-400">
            <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M18 6L6 18M6 6l12 12"/></svg>
          </button>
          <span className="text-sm font-bold text-[#1E1B4B]">Colecta Ajax</span>
        </div>
        <button className="text-gray-400">
          <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M15 3h6v6M9 21H3v-6M21 3l-7 7M3 21l7-7"/></svg>
        </button>
      </div>

      {/* ── Map placeholder ── 12–36% */}
      <div className="h-[24%] bg-[#E8F0EF] relative overflow-hidden">
        {/* Simplified map grid */}
        <svg className="absolute inset-0 w-full h-full" viewBox="0 0 360 160" xmlns="http://www.w3.org/2000/svg">
          <rect width="360" height="160" fill="#E8F0EF"/>
          {/* Roads */}
          <line x1="0" y1="40" x2="360" y2="40" stroke="white" strokeWidth="8"/>
          <line x1="0" y1="90" x2="360" y2="90" stroke="white" strokeWidth="5"/>
          <line x1="0" y1="130" x2="360" y2="130" stroke="white" strokeWidth="5"/>
          <line x1="90" y1="0" x2="90" y2="160" stroke="white" strokeWidth="8"/>
          <line x1="200" y1="0" x2="200" y2="160" stroke="white" strokeWidth="5"/>
          <line x1="290" y1="0" x2="290" y2="160" stroke="white" strokeWidth="5"/>
          {/* City blocks */}
          <rect x="95" y="45" width="100" height="40" fill="#D0DAD8" rx="2"/>
          <rect x="95" y="95" width="100" height="30" fill="#D0DAD8" rx="2"/>
          <rect x="205" y="45" width="80" height="40" fill="#D0DAD8" rx="2"/>
          <rect x="205" y="95" width="80" height="30" fill="#C8D8C8" rx="2"/>
          {/* Location pin */}
          <circle cx="180" cy="70" r="16" fill="#7C3AED"/>
          <circle cx="180" cy="70" r="8" fill="white"/>
          <line x1="180" y1="84" x2="180" y2="95" stroke="#7C3AED" strokeWidth="3"/>
        </svg>
        {/* Expand button */}
        <button className="absolute top-2 right-2 bg-white rounded-full w-7 h-7 flex items-center justify-center shadow-sm">
          <svg className="w-3 h-3 text-gray-600" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M15 3h6v6M9 21H3v-6M21 3l-7 7M3 21l7-7"/></svg>
        </button>
      </div>

      {/* ── Price + tags ── 36–47% */}
      <div className="h-[11%] px-4 pt-3 pb-1 border-b border-gray-100">
        <p className="text-2xl font-bold text-[#1E1B4B] leading-none mb-1.5">$ 200.000</p>
        <div className="flex gap-1.5">
          <span className="bg-[#EDE9FE] text-[#7C3AED] text-[9px] font-semibold px-2 py-0.5 rounded-full">1 PLAZA</span>
          <span className="bg-[#EDE9FE] text-[#7C3AED] text-[9px] font-semibold px-2 py-0.5 rounded-full">SOLO PARA TI</span>
        </div>
      </div>

      {/* ── Timer notice ── 47–54% */}
      <div className="h-[7%] px-4 flex items-center gap-2 bg-[#FFF7ED] border-b border-[#FDE68A]">
        <svg className="w-3.5 h-3.5 fill-[#F59E0B] flex-shrink-0" viewBox="0 0 24 24"><path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm1 15h-2v-2h2v2zm0-4h-2V7h2v6z"/></svg>
        <span className="text-[10px] text-[#92400E]">Confirma antes de <strong>5h 29m 56s</strong></span>
      </div>

      {/* ── "Datos" section ── 54–86% */}
      <div className="flex-1 overflow-hidden px-4 py-2">
        <p className="text-xs font-bold text-[#1E1B4B] mb-2">Datos</p>
        {[
          { icon: 'calendar', label: 'Fecha', value: '12/04 a las 8:00' },
          { icon: 'clock', label: 'Duración', value: '4 horas' },
          { icon: 'person', label: 'Auxiliar', value: 'No requiere' },
          { icon: 'card', label: 'Recaudo', value: 'Sí requiere' },
          { icon: 'pin', label: 'Origen', value: 'Cra. 27a #98, Bogotá,' },
        ].map(({ label, value }) => (
          <div key={label} className="flex items-center justify-between py-1.5 border-b border-gray-50 last:border-0">
            <span className="text-[11px] text-gray-500">{label}</span>
            <span className="text-[11px] font-medium text-[#1E1B4B] text-right max-w-[55%] truncate">{value}</span>
          </div>
        ))}
      </div>

      {/* ── Confirmar + X buttons (TAP TARGET) ── 86–94% */}
      <div className="h-[8%] px-3 flex items-center gap-2 border-t border-gray-100">
        <button className="flex-1 bg-[#7C3AED] text-white rounded-xl font-semibold text-sm py-2 text-center">
          Confirmar
        </button>
        <button className="w-10 h-10 bg-[#FEE2E2] rounded-xl flex items-center justify-center flex-shrink-0">
          <svg className="w-4 h-4 text-[#EF4444]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M18 6L6 18M6 6l12 12"/></svg>
        </button>
      </div>

      {/* ── Bottom handle ── 94–100% */}
      <div className="h-[6%] flex items-center justify-center">
        <div className="w-10 h-1 bg-gray-300 rounded-full" />
      </div>
    </div>
  );
}
