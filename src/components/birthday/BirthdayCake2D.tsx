import React from 'react';
import { CAKE_DESIGNS, CakeDesignId } from '../../data/everafterData';

interface BirthdayCake2DProps {
  cakeDesign?: CakeDesignId;
  candlesLit: boolean[];
  onToggleCandle: (index: number) => void;
  smokeActive: boolean;
}

export const BirthdayCake2D: React.FC<BirthdayCake2DProps> = ({
  cakeDesign = 'velvet-berry',
  candlesLit,
  onToggleCandle,
  smokeActive,
}) => {
  const palette = CAKE_DESIGNS.find((c) => c.id === cakeDesign) || CAKE_DESIGNS[0];

  const candlePositions = [78, 109, 140, 171, 202];

  return (
    <div className="relative w-full max-w-sm mx-auto select-none">
      <svg viewBox="0 0 280 270" className="w-full h-auto drop-shadow-2xl" role="img" aria-label="Interactive birthday cake">
        {/* Pedestal Stand */}
        <ellipse cx="140" cy="242" rx="92" ry="12" fill="rgba(49,3,44,0.12)" />
        <path d="M116 216 L164 216 L176 240 L104 240 Z" fill="#E8C17B" />
        <ellipse cx="140" cy="214" rx="108" ry="14" fill="#FDF9F6" stroke="#C9A461" strokeWidth="2" />

        {/* Bottom Tier */}
        <rect x="46" y="156" width="188" height="58" rx="14" fill={palette.baseHex} stroke={palette.trimHex} strokeWidth="2" />
        <path
          d="M46 168 Q62 182 78 168 Q94 182 110 168 Q126 182 140 168 Q156 182 172 168 Q188 182 204 168 Q220 182 234 168 L234 156 L46 156 Z"
          fill={palette.frostingHex}
        />

        {/* Top Tier */}
        <rect x="74" y="104" width="132" height="54" rx="12" fill={palette.frostingHex} stroke={palette.trimHex} strokeWidth="2" />
        <path
          d="M74 116 Q88 128 102 116 Q116 128 130 116 Q144 128 158 116 Q172 128 186 116 Q198 128 206 116 L206 104 L74 104 Z"
          fill={palette.baseHex}
        />

        {/* Pearl Beads */}
        {[60, 82, 104, 126, 148, 170, 192, 214].map((bx) => (
          <circle key={bx} cx={bx} cy="208" r="4" fill={palette.trimHex} />
        ))}

        {/* Decorative Sprinkles */}
        {[92, 118, 144, 168, 186].map((sx, idx) => (
          <rect
            key={sx}
            x={sx}
            y={132 + (idx % 2) * 8}
            width="8"
            height="3"
            rx="1.5"
            transform={`rotate(${idx * 25} ${sx} 135)`}
            fill={idx % 2 === 0 ? palette.trimHex : '#FFFFFF'}
          />
        ))}

        {/* 5 Interactive Candles */}
        {candlePositions.map((cx, idx) => {
          const isLit = candlesLit[idx];
          return (
            <g
              key={cx}
              onClick={() => onToggleCandle(idx)}
              className="cursor-pointer"
              role="button"
              tabIndex={0}
              aria-label={`Candle ${idx + 1}: ${isLit ? 'lit' : 'blown out'}`}
            >
              {/* Invisible generous hit target for mobile touch */}
              <rect x={cx - 12} y="32" width="24" height="76" fill="transparent" />

              {/* Candle body */}
              <rect
                x={cx - 5}
                y="62"
                width="10"
                height="42"
                rx="3"
                fill={idx % 2 === 0 ? '#F4A6C0' : '#FFEED7'}
                stroke="#C9A461"
                strokeWidth="1.2"
              />
              {/* Wick */}
              <line x1={cx} y1="62" x2={cx} y2="56" stroke="#31032C" strokeWidth="1.8" />

              {/* Glowing Flame */}
              {isLit && (
                <g className="animate-flame origin-center">
                  <circle cx={cx} cy="45" r="13" fill="rgba(255,209,102,0.28)" />
                  <path
                    d={`M${cx} 33 C${cx + 7} 43 ${cx + 6} 53 ${cx} 54 C${cx - 6} 53 ${cx - 7} 43 ${cx} 33 Z`}
                    fill="#FFB703"
                  />
                  <path
                    d={`M${cx} 40 C${cx + 3.5} 45 ${cx + 3} 51 ${cx} 52 C${cx - 3} 51 ${cx - 3.5} 45 ${cx} 40 Z`}
                    fill="#FFF3B0"
                  />
                </g>
              )}

              {/* Rising Smoke Wisp when extinguished */}
              {!isLit && smokeActive && (
                <g className="animate-smoke">
                  <circle cx={cx} cy="48" r="5" fill="rgba(220,215,230,0.65)" />
                  <circle cx={cx + 3} cy="38" r="7" fill="rgba(235,230,242,0.45)" />
                </g>
              )}
            </g>
          );
        })}
      </svg>
    </div>
  );
};
