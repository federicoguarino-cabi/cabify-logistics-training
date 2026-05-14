import type { ReactNode } from 'react';

interface Props {
  children: ReactNode;
}

export function PhoneFrame({ children }: Props) {
  return (
    /* Outer bezel */
    <div
      className="relative rounded-[2.8rem] bg-[#111] shadow-2xl"
      style={{
        width: '100%',
        maxWidth: '340px',
        padding: '10px 8px',
      }}
    >
      {/* Top notch bar */}
      <div className="flex justify-center mb-2">
        <div className="w-20 h-1.5 bg-[#333] rounded-full" />
      </div>

      {/* Screen area — clips content, preserves aspect ratio */}
      <div
        className="relative bg-white overflow-hidden rounded-[1.8rem]"
        style={{ aspectRatio: '9 / 18' }}
      >
        {children}
      </div>

      {/* Bottom home indicator */}
      <div className="flex justify-center mt-2">
        <div className="w-20 h-1.5 bg-[#333] rounded-full" />
      </div>
    </div>
  );
}
