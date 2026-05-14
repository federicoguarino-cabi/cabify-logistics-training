/* Simulates the service detail screen on the day of service.
   Tap target: "Voy en camino" button — approx y: 72–82%, x: 4–96% */
export function EnRouteScreen() {
  return (
    <div className="h-full flex flex-col bg-[#F3F4F6]">
      {/* ── Status bar ── 0-5% */}
      <div className="h-[5%] bg-white flex items-center justify-between px-4">
        <span className="text-[10px] text-gray-700 font-medium">08:00</span>
        <div className="flex items-center gap-1">
          <svg className="w-3 h-3 text-gray-700" viewBox="0 0 16 16" fill="currentColor"><path d="M8 2C4.7 2 1.7 3.5 0 6l8 10 8-10C14.3 3.5 11.3 2 8 2z" opacity="0.3"/><path d="M8 2c-2.2 0-4.2.9-5.7 2.3L8 12l5.7-7.7C12.2 2.9 10.2 2 8 2z" opacity="0.6"/><path d="M8 2c-1.1 0-2.1.4-2.9.9L8 8l2.9-5.1C10.1 2.4 9.1 2 8 2z"/></svg>
          <svg className="w-3 h-3 text-gray-700" viewBox="0 0 16 16" fill="currentColor"><rect x="1" y="8" width="2" height="7" rx="1"/><rect x="5" y="5" width="2" height="10" rx="1"/><rect x="9" y="2" width="2" height="13" rx="1"/><rect x="13" y="0" width="2" height="15" rx="1"/></svg>
          <svg className="w-4 h-3 text-gray-700" viewBox="0 0 20 12" fill="currentColor"><rect x="0" y="2" width="17" height="8" rx="2" fill="none" stroke="currentColor" strokeWidth="1.5"/><rect x="17.5" y="4" width="2" height="4" rx="1"/><rect x="1" y="3" width="12" height="6" rx="1"/></svg>
        </div>
      </div>

      {/* ── Header ── 5-14% */}
      <div className="h-[9%] bg-white flex items-center px-4 border-b border-gray-100">
        <button className="mr-3">
          <svg className="w-5 h-5 text-gray-600" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M15 18l-6-6 6-6" strokeLinecap="round" strokeLinejoin="round"/></svg>
        </button>
        <span className="text-base font-bold text-[#1E1B4B]">Mi servicio</span>
      </div>

      {/* ── Service info card ── 14-48% */}
      <div className="h-[34%] bg-white mx-3 mt-3 rounded-2xl p-4 flex flex-col justify-between shadow-sm">
        <div className="flex items-center justify-between mb-2">
          <span className="text-[10px] font-bold text-[#7C3AED] uppercase tracking-wide">Hoy · 08:00 – 16:00</span>
          <span className="text-[10px] bg-green-100 text-green-700 px-2 py-0.5 rounded-full font-semibold">Confirmado</span>
        </div>

        <div className="flex items-start gap-2 mb-2">
          <svg className="w-4 h-4 text-[#7C3AED] mt-0.5 shrink-0" viewBox="0 0 24 24" fill="currentColor"><path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5c-1.38 0-2.5-1.12-2.5-2.5s1.12-2.5 2.5-2.5 2.5 1.12 2.5 2.5-1.12 2.5-2.5 2.5z"/></svg>
          <div>
            <p className="text-xs font-bold text-[#1E1B4B]">Almacén Mercadona</p>
            <p className="text-[10px] text-gray-400">Ctra. de Toledo, 16 · Getafe</p>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <svg className="w-4 h-4 text-gray-400 shrink-0" viewBox="0 0 24 24" fill="currentColor"><path d="M20 7h-2V5c0-1.1-.9-2-2-2H4c-1.1 0-2 .9-2 2v10c0 1.1.9 2 2 2h2v2c0 1.1.9 2 2 2h12c1.1 0 2-.9 2-2V9c0-1.1-.9-2-2-2zm-8 9H4V5h12v2H8c-1.1 0-2 .9-2 2v7zm8 4H8V9h12v11z"/></svg>
          <p className="text-[10px] text-gray-400">Reparto de última milla</p>
        </div>

        <div className="flex items-center gap-2 bg-[#F5F3FF] rounded-xl px-3 py-2 mt-1">
          <svg className="w-3.5 h-3.5 text-[#7C3AED]" viewBox="0 0 24 24" fill="currentColor"><path d="M13 2.05v2.02c3.95.49 7 3.85 7 7.93 0 3.21-1.81 6-4.72 7.28L13 17v5h5l-1.22-1.22C19.91 19.07 22 15.76 22 12c0-5.18-3.94-9.45-9-9.95zM11 2.05C5.95 2.55 2 6.82 2 12c0 3.76 2.09 7.07 5.22 8.78L6 22h5v-5l-2.28 2.28C7.81 18 6 15.21 6 12c0-4.08 3.05-7.44 7-7.93V2.05z"/></svg>
          <p className="text-[10px] text-[#7C3AED] font-medium">~45 entregas estimadas</p>
        </div>
      </div>

      {/* ── Hint ── 48-60% */}
      <div className="h-[12%] mx-3 mt-2 bg-blue-50 rounded-2xl flex items-center px-4 gap-2">
        <svg className="w-4 h-4 text-blue-500 shrink-0" viewBox="0 0 24 24" fill="currentColor"><path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm1 15h-2v-6h2v6zm0-8h-2V7h2v2z"/></svg>
        <p className="text-[10px] text-blue-700">Dirígete al almacén y avisa cuando salgas.</p>
      </div>

      {/* ── Spacer ── 60-70% */}
      <div className="flex-1" />

      {/* ── "Voy en camino" button — TAP TARGET y≈72–82% ── */}
      <div className="h-[12%] mx-3 flex items-center">
        <button className="w-full bg-[#7C3AED] text-white py-3.5 rounded-2xl text-sm font-bold">
          Voy en camino
        </button>
      </div>

      {/* ── Bottom nav ── 84-100% */}
      <div className="h-[16%] bg-white border-t border-gray-100 flex items-center justify-around px-6">
        <button className="flex flex-col items-center gap-0.5">
          <svg className="w-5 h-5 fill-gray-400" viewBox="0 0 24 24"><path d="M10 20v-6h4v6h5v-8h3L12 3 2 12h3v8z"/></svg>
          <span className="text-[9px] text-gray-400">Inicio</span>
        </button>
        <button className="flex flex-col items-center gap-0.5">
          <svg className="w-5 h-5 fill-[#7C3AED]" viewBox="0 0 24 24"><path d="M19 3h-1V1h-2v2H8V1H6v2H5c-1.11 0-2 .9-2 2v14c0 1.1.89 2 2 2h14c1.1 0 2-.9 2-2V5c0-1.1-.9-2-2-2zm0 16H5V8h14v11z"/></svg>
          <span className="text-[9px] text-[#7C3AED] font-semibold">Servicios</span>
          <div className="w-1 h-1 rounded-full bg-[#7C3AED]" />
        </button>
        <button className="flex flex-col items-center gap-0.5">
          <svg className="w-5 h-5 fill-gray-400" viewBox="0 0 24 24"><path d="M12 12c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm0 2c-2.67 0-8 1.34-8 4v2h16v-2c0-2.66-5.33-4-8-4z"/></svg>
          <span className="text-[9px] text-gray-400">Perfil</span>
        </button>
      </div>
    </div>
  );
}
