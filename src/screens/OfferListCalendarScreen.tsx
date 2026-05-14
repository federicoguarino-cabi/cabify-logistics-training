/* Simulates the offer list with "Hoy" selected and no offers — driver must tap VI to find the offer.
   interacted=false: Hoy selected, empty state
   interacted=true:  VI selected, AJAX offer appears */

interface Props { interacted?: boolean }

export function OfferListCalendarScreen({ interacted }: Props) {
  const days = [
    { day: 'HOY', num: '12' },
    { day: 'VI', num: '13' },
    { day: 'SÁ', num: '14' },
    { day: 'DO', num: '15' },
    { day: 'LU', num: '16' },
  ];
  const activeIndex = interacted ? 1 : 0;

  return (
    <div className="h-full flex flex-col bg-[#F3F4F6]">
      {/* ── Status bar ── 0–5% */}
      <div className="h-[5%] bg-white flex items-center justify-between px-4">
        <span className="text-[10px] text-gray-700 font-medium">16:07</span>
        <div className="flex items-center gap-1">
          <svg className="w-3 h-3 text-gray-600" viewBox="0 0 16 16" fill="currentColor"><rect x="1" y="8" width="2" height="7" rx="1"/><rect x="5" y="5" width="2" height="10" rx="1"/><rect x="9" y="2" width="2" height="13" rx="1"/><rect x="13" y="0" width="2" height="15" rx="1"/></svg>
          <svg className="w-4 h-3 text-gray-600" viewBox="0 0 20 12" fill="currentColor"><rect x="0" y="2" width="17" height="8" rx="2" fill="none" stroke="currentColor" strokeWidth="1.5"/><rect x="17.5" y="4" width="2" height="4" rx="1"/><rect x="1" y="3" width="12" height="6" rx="1"/></svg>
        </div>
      </div>

      {/* ── Header ── 5–13% */}
      <div className="h-[8%] bg-white flex items-center px-4 gap-3 border-b border-gray-100">
        <button className="text-gray-400">
          <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M18 6L6 18M6 6l12 12"/></svg>
        </button>
        <span className="text-sm font-bold text-[#1E1B4B]">Confirma tu disponibilidad</span>
      </div>

      {/* ── Calendar ── 13–25% */}
      <div className="h-[12%] bg-white flex items-center justify-around px-3 border-b border-gray-100">
        {days.map(({ day, num }, i) => {
          const active = i === activeIndex;
          return (
            <div key={num} className="flex flex-col items-center gap-0.5">
              <span className={`text-[9px] font-semibold uppercase ${active ? 'text-[#7C3AED]' : 'text-gray-400'}`}>{day}</span>
              <div
                className="w-8 h-8 rounded-full flex items-center justify-center transition-colors duration-300"
                style={{ backgroundColor: active ? '#7C3AED' : 'transparent' }}
              >
                <span className={`text-sm font-bold transition-colors duration-300 ${active ? 'text-white' : 'text-[#1E1B4B]'}`}>{num}</span>
              </div>
            </div>
          );
        })}
      </div>

      {/* ── Day label ── 25–30% */}
      <div className="h-[5%] px-4 flex items-center bg-[#F3F4F6]">
        <span className="text-xs font-bold text-[#1E1B4B]">
          {interacted ? 'Viernes 13' : 'Hoy'}
        </span>
      </div>

      {/* ── Content ── 30–100% */}
      {interacted ? (
        /* VI selected — show AJAX offer */
        <div className="mx-3 bg-white rounded-2xl shadow-sm overflow-hidden" style={{ height: '43%' }}>
          <div className="px-3 pt-3 pb-2">
            <p className="text-[9px] font-bold text-gray-400 uppercase tracking-wide mb-0.5">Colecta Ajax</p>
            <p className="text-xl font-bold text-[#1E1B4B]">$ 200.000</p>
            <div className="flex gap-1.5 mt-1 mb-2">
              <span className="bg-[#EDE9FE] text-[#7C3AED] text-[9px] font-semibold px-2 py-0.5 rounded-full">1 PLAZA</span>
              <span className="bg-[#EDE9FE] text-[#7C3AED] text-[9px] font-semibold px-2 py-0.5 rounded-full">SOLO PARA TI</span>
            </div>
            <div className="space-y-1">
              <div className="flex items-center gap-1.5 text-[10px] text-gray-600">
                <svg className="w-3 h-3 fill-gray-400 flex-shrink-0" viewBox="0 0 24 24"><path d="M19 3h-1V1h-2v2H8V1H6v2H5c-1.11 0-2 .9-2 2v14c0 1.1.89 2 2 2h14c1.1 0 2-.9 2-2V5c0-1.1-.9-2-2-2zm0 16H5V8h14v11z"/></svg>
                <span>13 de abril a las 8:00</span>
              </div>
              <div className="flex items-center gap-1.5 text-[10px] text-gray-600">
                <svg className="w-3 h-3 fill-gray-400 flex-shrink-0" viewBox="0 0 24 24"><path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm.5 5v5.25l4.5 2.67-.75 1.23L11 13V7h1.5z"/></svg>
                <span>4 horas</span>
              </div>
              <div className="flex items-center gap-1.5 text-[10px] text-gray-600">
                <svg className="w-3 h-3 fill-gray-400 flex-shrink-0" viewBox="0 0 24 24"><path d="M18 4h-2V2h-2v2H10V2H8v2H6C4.9 4 4 4.9 4 6v16h16V6c0-1.1-.9-2-2-2z" opacity="0.5"/><rect x="4" y="10" width="16" height="10" fill="none"/><path d="M17 12H7v2h10v-2zm-4 4H7v2h6v-2z" fill="#9CA3AF"/></svg>
                <span>Furgoneta</span>
              </div>
              <div className="flex items-center gap-1.5 text-[10px] text-gray-600">
                <svg className="w-3 h-3 fill-gray-400 flex-shrink-0" viewBox="0 0 24 24"><path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7z"/></svg>
                <span className="truncate">Cra. 27a #98, Bogotá, Col...</span>
              </div>
            </div>
          </div>
          <div className="px-3 pt-1">
            <button className="w-full border-2 border-[#7C3AED] text-[#7C3AED] rounded-xl py-2.5 text-sm font-semibold text-center">
              Me interesa
            </button>
          </div>
        </div>
      ) : (
        /* Hoy selected — empty state */
        <div className="flex-1 flex flex-col items-center justify-center px-6 text-center">
          <div className="w-14 h-14 rounded-full bg-gray-100 flex items-center justify-center mb-3">
            <svg className="w-7 h-7 fill-gray-300" viewBox="0 0 24 24"><path d="M19 3h-1V1h-2v2H8V1H6v2H5c-1.11 0-2 .9-2 2v14c0 1.1.89 2 2 2h14c1.1 0 2-.9 2-2V5c0-1.1-.9-2-2-2zm0 16H5V8h14v11z"/></svg>
          </div>
          <p className="text-sm font-semibold text-[#1E1B4B] mb-1">Sin ofertas para hoy</p>
          <p className="text-xs text-gray-400 leading-relaxed">
            Revisa otros días de la semana para ver ofertas disponibles.
          </p>
        </div>
      )}
    </div>
  );
}
