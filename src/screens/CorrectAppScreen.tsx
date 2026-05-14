const LOGISTICS_ICON = 'https://play-lh.googleusercontent.com/gs2ChmE2DoX_UGXbrwKnE_9Xus9OR9xj21E8a53yXz1QhuuRgd3oIsWKv9tshiYwxU71=w240-h480';
const CABIFY_ICON = 'https://play-lh.googleusercontent.com/cD-_QuzaXqANt_tmczxXccqUlHJ1fJnPA0KAwJLdq8F8rsonSB-c1HxuURtNFNIHQd0=w240-h480';

interface Props {
  onNext?: () => void;
}

export function CorrectAppScreen({ onNext }: Props) {
  return (
    <div className="h-full flex flex-col items-center justify-center bg-[#F3F4F6] px-5 py-5">
      {/* Title */}
      <h2 className="text-base font-bold text-[#1E1B4B] text-center mb-1">¿Qué app usar?</h2>
      <p className="text-[10px] text-gray-500 text-center mb-5">Solo una de estas apps es la correcta para Logistics.</p>

      {/* Comparison */}
      <div className="flex gap-4 w-full justify-center mb-5">
        {/* Wrong app */}
        <div className="flex flex-col items-center gap-2 flex-1 max-w-[130px]">
          <div className="relative">
            <img
              src={CABIFY_ICON}
              alt="Cabify"
              className="rounded-2xl shadow-md"
              style={{ width: 72, height: 72 }}
            />
            <div className="absolute -bottom-2 -right-2 w-6 h-6 bg-red-600 rounded-full flex items-center justify-center border-2 border-white">
              <svg viewBox="0 0 16 16" className="w-3.5 h-3.5" xmlns="http://www.w3.org/2000/svg">
                <path d="M4 4l8 8M12 4l-8 8" stroke="white" strokeWidth="2.5" strokeLinecap="round" fill="none" />
              </svg>
            </div>
          </div>
          <span className="text-xs font-medium text-gray-500 text-center">Cabify</span>
          <span className="text-[10px] text-gray-400 text-center">(pasajeros)</span>
          <span className="text-xs font-bold text-red-500 uppercase tracking-wide">NO</span>
        </div>

        {/* Separator */}
        <div className="flex flex-col items-center justify-center gap-1 pt-3">
          <div className="w-px h-12 bg-gray-300" />
          <span className="text-xs text-gray-400 font-medium">vs</span>
          <div className="w-px h-12 bg-gray-300" />
        </div>

        {/* Correct app */}
        <div className="flex flex-col items-center gap-2 flex-1 max-w-[130px]">
          <div className="relative">
            <img
              src={LOGISTICS_ICON}
              alt="Cabify Logistics"
              className="rounded-2xl shadow-md"
              style={{ width: 72, height: 72 }}
            />
            <div className="absolute -bottom-2 -right-2 w-6 h-6 bg-green-500 rounded-full flex items-center justify-center border-2 border-white">
              <svg viewBox="0 0 16 16" className="w-3.5 h-3.5" xmlns="http://www.w3.org/2000/svg">
                <path d="M3 8l3.5 3.5L13 5" stroke="white" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" fill="none" />
              </svg>
            </div>
          </div>
          <span className="text-xs font-bold text-[#1E1B4B] text-center">Cabify Logistics</span>
          <span className="text-[10px] text-gray-400 text-center">(conductores)</span>
          <span className="text-xs font-bold text-green-600 uppercase tracking-wide">SÍ</span>
        </div>
      </div>

      {/* Key message */}
      <div className="bg-[#EDE9FE] rounded-2xl p-3 w-full mb-5">
        <p className="text-[11px] text-[#1E1B4B] text-center leading-relaxed">
          Descarga <strong>Cabify Logistics</strong> desde <strong>Google Play</strong> e inicia sesión con tu cuenta de conductor.
        </p>
      </div>

      {/* Continue button inside phone */}
      <button
        onClick={onNext}
        className="w-full bg-[#7C3AED] text-white py-3.5 rounded-2xl text-sm font-bold active:scale-[0.98] transition-transform"
      >
        Continuar
      </button>
    </div>
  );
}
