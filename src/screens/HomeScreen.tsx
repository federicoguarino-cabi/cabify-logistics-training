/* Simulates the Cabify Logistics home screen (PDF section 1.2).
   Key tap target: purple "Confirmar ofertas" card — approx y: 41–58%, x: 4–96% */
export function HomeScreen() {
  return (
    <div className="h-full flex flex-col bg-[#F3F4F6]">
      {/* ── Status bar ── 0–6% */}
      <div className="h-[6%] bg-white flex items-center justify-between px-4">
        <span className="text-[10px] text-gray-700 font-medium">16:07</span>
        <div className="flex items-center gap-1">
          <svg className="w-3 h-3 text-gray-600" viewBox="0 0 16 16" fill="currentColor"><path d="M8 2C4.7 2 1.7 3.5 0 6l8 10 8-10C14.3 3.5 11.3 2 8 2z" opacity="0.3"/><path d="M8 2c-2.2 0-4.2.9-5.7 2.3L8 12l5.7-7.7C12.2 2.9 10.2 2 8 2z" opacity="0.6"/><path d="M8 2c-1.1 0-2.1.4-2.9.9L8 8l2.9-5.1C10.1 2.4 9.1 2 8 2z"/></svg>
          <svg className="w-3 h-3 text-gray-600" viewBox="0 0 16 16" fill="currentColor"><rect x="1" y="8" width="2" height="7" rx="1"/><rect x="5" y="5" width="2" height="10" rx="1"/><rect x="9" y="2" width="2" height="13" rx="1"/><rect x="13" y="0" width="2" height="15" rx="1"/></svg>
          <svg className="w-4 h-3 text-gray-600" viewBox="0 0 20 12" fill="currentColor"><rect x="0" y="2" width="17" height="8" rx="2" fill="none" stroke="currentColor" strokeWidth="1.5"/><rect x="17.5" y="4" width="2" height="4" rx="1"/><rect x="1" y="3" width="12" height="6" rx="1"/></svg>
        </div>
      </div>

      {/* ── App header (greeting + support button) ── 6–15% */}
      <div className="h-[9%] bg-white flex items-center justify-between px-4">
        <span className="text-base font-bold text-[#1E1B4B]">¡Hola, Justin!</span>
        <div className="w-8 h-8 rounded-full bg-[#EDE9FE] flex items-center justify-center">
          <span className="text-[#7C3AED] font-bold text-sm">?</span>
        </div>
      </div>

      {/* ── Subtitle ── 15–21% */}
      <div className="h-[6%] bg-white flex items-center px-4 border-b border-gray-100">
        <span className="text-xs text-gray-500">Consulta tus próximos servicios.</span>
      </div>

      {/* ── Content area ── 21–87% */}
      <div className="flex-1 overflow-hidden px-3 pt-3">

        {/* "Servicios" section label */}
        <p className="text-xs font-bold text-[#1E1B4B] mb-2 px-1">Servicios</p>

        {/* ── GREEN card — próximo servicio ── ~21–38% of screen */}
        <div className="bg-[#F0FDF4] border border-[#D1FAE5] rounded-2xl p-3 mb-2">
          <div className="flex items-center justify-between mb-1">
            <span className="text-[10px] font-semibold text-[#059669] uppercase tracking-wide">Próximo a realizar</span>
            <div className="w-3 h-3 rounded-full bg-[#059669]" />
          </div>
          <p className="text-sm font-bold text-[#1E1B4B]">Hoy, a las 16:00</p>
          <button className="text-[#7C3AED] text-xs font-semibold mt-1">Ver servicio →</button>
        </div>

        {/* ── PURPLE card — disponibles (TAP TARGET) ── ~38–55% of screen */}
        <div className="bg-[#EDE9FE] border border-[#DDD6FE] rounded-2xl p-3 mb-3">
          <div className="flex items-center justify-between mb-1">
            <span className="text-[10px] font-semibold text-[#7C3AED] uppercase tracking-wide">Disponibles para ti</span>
            <div className="w-3 h-3 rounded-full bg-[#7C3AED]" />
          </div>
          <p className="text-sm font-bold text-[#1E1B4B]">¡3 nuevos servicios!</p>
          <button className="text-[#7C3AED] text-xs font-semibold mt-1">Confirmar ofertas →</button>
        </div>

        {/* ── Actividad section ── ~55–87% */}
        <p className="text-xs font-bold text-[#1E1B4B] mb-2 px-1">Actividad</p>
        <div className="bg-white rounded-2xl p-3 flex items-center justify-between">
          <div>
            <p className="text-[10px] text-gray-400 mb-1">Total Servicios realizados</p>
            <p className="text-2xl font-bold text-[#1E1B4B]">218</p>
            <div className="flex gap-4 mt-2">
              <div>
                <p className="text-[9px] text-gray-400">Servicios confirmados</p>
                <p className="text-sm font-bold text-[#1E1B4B]">24</p>
              </div>
              <div>
                <p className="text-[9px] text-gray-400">Servicios finalizados</p>
                <p className="text-sm font-bold text-[#1E1B4B]">194</p>
              </div>
            </div>
          </div>
          {/* Van illustration placeholder */}
          <div className="w-16 h-16 flex items-center justify-center">
            <svg viewBox="0 0 64 40" className="w-full" xmlns="http://www.w3.org/2000/svg">
              <rect x="4" y="14" width="40" height="20" rx="3" fill="#7C3AED" opacity="0.8"/>
              <polygon points="44,14 44,34 60,34 60,22 52,14" fill="#7C3AED" opacity="0.6"/>
              <rect x="10" y="16" width="14" height="9" rx="1.5" fill="#a78bfa"/>
              <circle cx="14" cy="35" r="5" fill="#4B5563"/>
              <circle cx="14" cy="35" r="2.5" fill="#9CA3AF"/>
              <circle cx="50" cy="35" r="5" fill="#4B5563"/>
              <circle cx="50" cy="35" r="2.5" fill="#9CA3AF"/>
            </svg>
          </div>
        </div>
      </div>

      {/* ── Bottom nav ── 87–100% */}
      <div className="h-[13%] bg-white border-t border-gray-100 flex items-center justify-around px-6">
        <button className="flex flex-col items-center gap-0.5">
          <svg className="w-5 h-5 fill-[#7C3AED]" viewBox="0 0 24 24"><path d="M10 20v-6h4v6h5v-8h3L12 3 2 12h3v8z"/></svg>
          <span className="text-[9px] text-[#7C3AED] font-semibold">Inicio</span>
          <div className="w-1 h-1 rounded-full bg-[#7C3AED]" />
        </button>
        <button className="flex flex-col items-center gap-0.5">
          <svg className="w-5 h-5 fill-gray-400" viewBox="0 0 24 24"><path d="M19 3h-1V1h-2v2H8V1H6v2H5c-1.11 0-2 .9-2 2v14c0 1.1.89 2 2 2h14c1.1 0 2-.9 2-2V5c0-1.1-.9-2-2-2zm0 16H5V8h14v11z"/></svg>
          <span className="text-[9px] text-gray-400">Servicios</span>
        </button>
        <button className="flex flex-col items-center gap-0.5">
          <svg className="w-5 h-5 fill-gray-400" viewBox="0 0 24 24"><path d="M12 12c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm0 2c-2.67 0-8 1.34-8 4v2h16v-2c0-2.66-5.33-4-8-4z"/></svg>
          <span className="text-[9px] text-gray-400">Perfil</span>
        </button>
      </div>
    </div>
  );
}
