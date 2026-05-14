import type { HighlightArea } from '../types/training';

interface Props {
  stepId: string;
  highlight: HighlightArea;
  correctTarget: HighlightArea;
  onCorrect: () => void;
  onWrong: () => void;
}

export function TapTargetLayer({ stepId, highlight, correctTarget, onCorrect, onWrong }: Props) {
  const maskId = `spotlight-${stepId}`;

  return (
    <div className="absolute inset-0">
      {/* ── SVG overlay: dark mask with spotlight cutout ── */}
      <svg
        className="absolute inset-0 w-full h-full"
        xmlns="http://www.w3.org/2000/svg"
        style={{ zIndex: 20, pointerEvents: 'none' }}
      >
        <defs>
          <mask id={maskId}>
            {/* White = overlay is opaque */}
            <rect width="100%" height="100%" fill="white" />
            {/* Black = overlay is transparent (spotlight) */}
            <rect
              x={`${highlight.x}%`}
              y={`${highlight.y}%`}
              width={`${highlight.width}%`}
              height={`${highlight.height}%`}
              rx="10"
              ry="10"
              fill="black"
            />
          </mask>
        </defs>

        {/* Dark overlay with cutout */}
        <rect
          width="100%"
          height="100%"
          fill="rgba(0, 0, 0, 0.72)"
          mask={`url(#${maskId})`}
        />

        {/* Dashed border around spotlight */}
        <rect
          x={`${highlight.x}%`}
          y={`${highlight.y}%`}
          width={`${highlight.width}%`}
          height={`${highlight.height}%`}
          rx="10"
          ry="10"
          fill="none"
          stroke="rgba(255,255,255,0.7)"
          strokeWidth="1.5"
          strokeDasharray="6 3"
        />
      </svg>

      {/* ── Wrong-tap detector (full screen, below correct-tap area) ── */}
      <div
        className="absolute inset-0 cursor-pointer"
        style={{ zIndex: 30 }}
        onClick={onWrong}
      />

      {/* ── Correct-tap zone (positioned exactly over the target element) ── */}
      <div
        className="absolute cursor-pointer"
        style={{
          zIndex: 40,
          left: `${correctTarget.x}%`,
          top: `${correctTarget.y}%`,
          width: `${correctTarget.width}%`,
          height: `${correctTarget.height}%`,
        }}
        onClick={onCorrect}
      />
    </div>
  );
}
