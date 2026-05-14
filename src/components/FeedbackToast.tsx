import { useEffect } from 'react';

interface Props {
  type: 'success' | 'error';
  message: string;
  onDismiss: () => void;
}

export function FeedbackToast({ type, message, onDismiss }: Props) {
  useEffect(() => {
    if (type === 'error') {
      const t = setTimeout(onDismiss, 2800);
      return () => clearTimeout(t);
    }
    // success toasts stay until dismissed or step advances
  }, [type, onDismiss]);

  const isSuccess = type === 'success';

  return (
    <div
      className={`
        flex items-start gap-3 rounded-2xl px-4 py-3 shadow-lg
        ${isSuccess ? 'bg-[#059669]' : 'bg-[#DC2626]'}
      `}
    >
      <div className="mt-0.5 flex-shrink-0">
        {isSuccess ? (
          <svg className="w-5 h-5 text-white" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
            <path d="M5 13l4 4L19 7" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        ) : (
          <svg className="w-5 h-5 text-white" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
            <path d="M18 6L6 18M6 6l12 12" strokeLinecap="round" />
          </svg>
        )}
      </div>
      <p className="text-white text-sm leading-snug flex-1">{message}</p>
      {!isSuccess && (
        <button onClick={onDismiss} className="text-white/70 hover:text-white flex-shrink-0">
          <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M18 6L6 18M6 6l12 12"/></svg>
        </button>
      )}
    </div>
  );
}
