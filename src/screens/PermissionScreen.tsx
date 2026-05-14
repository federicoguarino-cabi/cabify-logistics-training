/* Simulates the Android location permission dialog shown after login.
   Key tap target: "PERMITIR SIEMPRE" button — approx y: 50–58%, x: 10–90% */
export function PermissionScreen() {
  return (
    <div className="h-full flex flex-col bg-[#F5F5F5] relative overflow-hidden">
      {/* ── Status bar ── 0-5% */}
      <div className="h-[5%] bg-white flex items-center justify-between px-4">
        <span className="text-[10px] text-gray-700 font-medium">16:07</span>
        <div className="flex items-center gap-1">
          <svg className="w-3 h-3 text-gray-700" viewBox="0 0 16 16" fill="currentColor"><path d="M8 2C4.7 2 1.7 3.5 0 6l8 10 8-10C14.3 3.5 11.3 2 8 2z" opacity="0.3"/><path d="M8 2c-2.2 0-4.2.9-5.7 2.3L8 12l5.7-7.7C12.2 2.9 10.2 2 8 2z" opacity="0.6"/><path d="M8 2c-1.1 0-2.1.4-2.9.9L8 8l2.9-5.1C10.1 2.4 9.1 2 8 2z"/></svg>
          <svg className="w-3 h-3 text-gray-700" viewBox="0 0 16 16" fill="currentColor"><rect x="1" y="8" width="2" height="7" rx="1"/><rect x="5" y="5" width="2" height="10" rx="1"/><rect x="9" y="2" width="2" height="13" rx="1"/><rect x="13" y="0" width="2" height="15" rx="1"/></svg>
          <svg className="w-4 h-3 text-gray-700" viewBox="0 0 20 12" fill="currentColor"><rect x="0" y="2" width="17" height="8" rx="2" fill="none" stroke="currentColor" strokeWidth="1.5"/><rect x="17.5" y="4" width="2" height="4" rx="1"/><rect x="1" y="3" width="12" height="6" rx="1"/></svg>
        </div>
      </div>

      {/* ── Login form background (dimmed) ── 5-93% */}
      <div className="flex-1 bg-white px-6 py-4 opacity-40">
        <h2 className="text-xl font-bold text-[#1E1B4B] mb-6">Iniciar sesión</h2>
        <div className="mb-4">
          <label className="text-xs text-gray-400 block mb-1">Email</label>
          <div className="border border-gray-200 rounded-lg px-3 py-2.5 text-sm text-gray-600">
            justin.cuaresma@gmail.com
          </div>
        </div>
        <div className="mb-4">
          <label className="text-xs text-gray-400 block mb-1">Contraseña</label>
          <div className="border border-gray-200 rounded-lg px-3 py-2.5 text-sm text-gray-600">
            ••••••••
          </div>
        </div>
        <p className="text-[#7C3AED] text-xs mb-6">¿Olvidaste tu contraseña?</p>
        <div className="flex items-center gap-2 mb-6">
          <div className="w-4 h-4 bg-[#7C3AED] rounded flex items-center justify-center">
            <svg viewBox="0 0 12 12" className="w-3 h-3" fill="white"><path d="M2 6l3 3 5-5" stroke="white" strokeWidth="1.5" fill="none" strokeLinecap="round"/></svg>
          </div>
          <span className="text-[10px] text-gray-500">Al iniciar sesión aceptas los términos y condiciones.</span>
        </div>
        <button className="w-full bg-[#7C3AED] text-white rounded-xl py-3 text-sm font-semibold">
          Iniciar sesión
        </button>
      </div>

      {/* ── Android nav bar ── 93-100% */}
      <div className="h-[7%] bg-[#1a1a1a] flex items-center justify-around px-8">
        <div className="w-4 h-4 border-2 border-gray-400 rounded-sm" style={{ transform: 'rotate(45deg) scale(0.7)' }} />
        <div className="w-4 h-4 border-2 border-gray-400 rounded-full" />
        <div className="w-4 h-4 border-2 border-gray-400" style={{ borderRadius: '2px' }} />
      </div>

      {/* ── Dark overlay ── */}
      <div className="absolute inset-0 bg-black/60" style={{ top: '5%', bottom: '7%' }} />

      {/* ── Permission dialog (absolute, floated center) ── covers y ≈ 30–80% */}
      <div
        className="absolute bg-white rounded-2xl overflow-hidden shadow-2xl"
        style={{ top: '30%', left: '10%', right: '10%' }}
      >
        {/* Icon + title */}
        <div className="px-6 pt-6 pb-4 text-center">
          <div className="w-10 h-10 rounded-full bg-[#EDE9FE] flex items-center justify-center mx-auto mb-3">
            <svg viewBox="0 0 24 24" className="w-6 h-6 fill-[#7C3AED]" xmlns="http://www.w3.org/2000/svg">
              <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5c-1.38 0-2.5-1.12-2.5-2.5s1.12-2.5 2.5-2.5 2.5 1.12 2.5 2.5-1.12 2.5-2.5 2.5z" />
            </svg>
          </div>
          <p className="text-[13px] font-semibold text-[#1E1B4B] leading-snug">
            ¿Permitir a Cabify acceder a la ubicación de este dispositivo?
          </p>
        </div>

        {/* ── Button 1: PERMITIR SIEMPRE (tap target y≈50–58%) ── */}
        <div className="border-t border-gray-100">
          <button className="w-full py-4 text-[13px] font-semibold text-[#059669] text-center uppercase tracking-wide active:bg-gray-50">
            Permitir siempre
          </button>
        </div>

        {/* Button 2 */}
        <div className="border-t border-gray-100">
          <button className="w-full py-4 text-[11px] font-medium text-[#059669] text-center uppercase tracking-wide active:bg-gray-50">
            Permitir sólo durante el uso de la app
          </button>
        </div>

        {/* Button 3 */}
        <div className="border-t border-gray-100">
          <button className="w-full py-4 text-[13px] font-medium text-[#059669] text-center uppercase tracking-wide active:bg-gray-50">
            Denegar
          </button>
        </div>
      </div>

      {/* App version label */}
      <div className="absolute bottom-[7%] left-0 right-0 flex justify-center py-1">
        <span className="text-[9px] text-gray-400 uppercase tracking-widest">Driver Logistics 1.21.0</span>
      </div>
    </div>
  );
}
