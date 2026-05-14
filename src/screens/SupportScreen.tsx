/* Simulates the Servicios screen with the support "?" button in the header (PDF section 1.5).
   Key tap target: "?" icon button — approx y: 5–14%, x: 83–96%
   After tap: help panel appears overlaying the screen */

interface Props { interacted?: boolean }

export function SupportScreen({ interacted }: Props) {
  return (
    <div className="h-full flex flex-col bg-[#F3F4F6] relative">
      {/* ── Status bar ── 0–5% */}
      <div className="h-[5%] bg-white flex items-center justify-between px-4">
        <span className="text-[10px] text-gray-700 font-medium">16:07</span>
        <div className="flex items-center gap-1">
          <svg className="w-3 h-3 text-gray-600" viewBox="0 0 16 16" fill="currentColor"><rect x="1" y="8" width="2" height="7" rx="1"/><rect x="5" y="5" width="2" height="10" rx="1"/><rect x="9" y="2" width="2" height="13" rx="1"/><rect x="13" y="0" width="2" height="15" rx="1"/></svg>
          <svg className="w-4 h-3 text-gray-600" viewBox="0 0 20 12" fill="currentColor"><rect x="0" y="2" width="17" height="8" rx="2" fill="none" stroke="currentColor" strokeWidth="1.5"/><rect x="17.5" y="4" width="2" height="4" rx="1"/><rect x="1" y="3" width="12" height="6" rx="1"/></svg>
        </div>
      </div>

      {/* ── Header "Servicios" + "?" button (TAP TARGET) ── 5–14% */}
      <div className="h-[9%] bg-white border-b border-gray-100 flex items-center justify-between px-4">
        <span className="text-base font-bold text-[#1E1B4B]">Servicios</span>
        <div
          className="w-8 h-8 rounded-full flex items-center justify-center"
          style={{ backgroundColor: interacted ? '#7C3AED' : '#1E1B4B' }}
        >
          <span className="text-white font-bold text-sm leading-none">?</span>
        </div>
      </div>

      {/* ── Tabs ── 14–22% */}
      <div className="h-[8%] bg-white flex border-b border-gray-100">
        <button className="flex-1 text-xs font-bold text-[#1E1B4B] border-b-2 border-[#1E1B4B]">A realizar</button>
        <button className="flex-1 text-xs text-[#7C3AED]">Realizados</button>
      </div>

      {/* ── Services content (empty state) ── */}
      <div className="flex-1 flex flex-col items-center justify-center px-6 text-center">
        <div className="w-16 h-16 rounded-full bg-[#EDE9FE] flex items-center justify-center mb-4">
          <svg className="w-8 h-8 fill-[#7C3AED]" viewBox="0 0 24 24"><path d="M19 3h-1V1h-2v2H8V1H6v2H5c-1.11 0-2 .9-2 2v14c0 1.1.89 2 2 2h14c1.1 0 2-.9 2-2V5c0-1.1-.9-2-2-2zm0 16H5V8h14v11z"/></svg>
        </div>
        <p className="text-sm font-semibold text-[#1E1B4B] mb-1">Sin servicios confirmados</p>
        <p className="text-xs text-gray-400 leading-relaxed">
          Cuando confirmes una oferta, aparecerá aquí con todos los detalles del servicio.
        </p>
        <button className="mt-4 text-xs font-semibold text-[#7C3AED] bg-[#EDE9FE] px-4 py-2 rounded-xl">
          Ver ofertas disponibles
        </button>
      </div>

      {/* ── Bottom nav ── */}
      <div className="h-[13%] bg-white border-t border-gray-100 flex items-center justify-around px-6">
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

      {/* ── Help panel — appears after tapping "?" ── */}
      {interacted && (
        <div
          className="absolute inset-0 flex flex-col justify-end"
          style={{ backgroundColor: 'rgba(0,0,0,0.45)', zIndex: 60 }}
        >
          <div className="bg-white rounded-t-3xl px-5 pt-4 pb-8 shadow-2xl">
            {/* Handle */}
            <div className="w-10 h-1 bg-gray-300 rounded-full mx-auto mb-4" />

            {/* Title */}
            <div className="flex items-center justify-between mb-5">
              <span className="text-base font-bold text-[#1E1B4B]">Ayuda</span>
              <div className="w-7 h-7 rounded-full bg-gray-100 flex items-center justify-center">
                <svg className="w-4 h-4 text-gray-500" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M18 6L6 18M6 6l12 12" strokeLinecap="round"/>
                </svg>
              </div>
            </div>

            {/* Options */}
            <div className="space-y-3">
              <button className="w-full flex items-center gap-3 bg-[#F3F4F6] rounded-2xl px-4 py-3.5 text-left">
                <div className="w-9 h-9 rounded-xl bg-[#EDE9FE] flex items-center justify-center flex-shrink-0">
                  <svg className="w-5 h-5 fill-[#7C3AED]" viewBox="0 0 24 24"><path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm1 17h-2v-2h2v2zm2.07-7.75l-.9.92C13.45 12.9 13 13.5 13 15h-2v-.5c0-1.1.45-2.1 1.17-2.83l1.24-1.26c.37-.36.59-.86.59-1.41 0-1.1-.9-2-2-2s-2 .9-2 2H8c0-2.21 1.79-4 4-4s4 1.79 4 4c0 .88-.36 1.68-.93 2.25z"/></svg>
                </div>
                <div className="flex-1">
                  <p className="text-sm font-semibold text-[#1E1B4B]">Ver guía de primeros pasos</p>
                  <p className="text-xs text-gray-400 mt-0.5">Todo lo que necesitas saber</p>
                </div>
                <svg className="w-4 h-4 fill-gray-400" viewBox="0 0 24 24"><path d="M8.59 16.59L13.17 12 8.59 7.41 10 6l6 6-6 6z"/></svg>
              </button>

              <button className="w-full flex items-center gap-3 bg-[#F3F4F6] rounded-2xl px-4 py-3.5 text-left">
                <div className="w-9 h-9 rounded-xl bg-[#EDE9FE] flex items-center justify-center flex-shrink-0">
                  <svg className="w-5 h-5 fill-[#7C3AED]" viewBox="0 0 24 24"><path d="M20 2H4c-1.1 0-2 .9-2 2v18l4-4h14c1.1 0 2-.9 2-2V4c0-1.1-.9-2-2-2zm0 14H6l-2 2V4h16v12z"/></svg>
                </div>
                <div className="flex-1">
                  <p className="text-sm font-semibold text-[#1E1B4B]">Contacta con soporte</p>
                  <p className="text-xs text-gray-400 mt-0.5">Un agente te ayudará</p>
                </div>
                <svg className="w-4 h-4 fill-gray-400" viewBox="0 0 24 24"><path d="M8.59 16.59L13.17 12 8.59 7.41 10 6l6 6-6 6z"/></svg>
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
