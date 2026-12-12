import React from 'react';
import { CreationMode, OCCASION_META, OccasionId } from '../data/everafterData';
import { SafeImage } from './SafeImage';

interface OccasionArtworkProps {
  occasion: OccasionId;
  mode?: CreationMode;
  image?: string;
  title?: string;
  className?: string;
}

/**
 * Renders either a curated photographic render (when image is available)
 * or an occasion-tailored editorial SVG composition so every one of the 9
 * occasions & both modes looks bespoke and complete with zero broken images.
 */
export const OccasionArtwork: React.FC<OccasionArtworkProps> = ({
  occasion,
  mode,
  image,
  title,
  className = 'w-full h-56',
}) => {
  const meta = OCCASION_META[occasion];

  if (image) {
    return (
      <div className={`relative overflow-hidden ${className}`}>
        <SafeImage
          src={image}
          alt={title || `${meta.title} ${mode || ''} showcase`}
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
        />
        {mode && (
          <div className="absolute bottom-3 left-3 px-3 py-1 rounded-full bg-black/55 text-warm-ivory font-label text-label-sm tracking-wide">
            {mode === '3d' ? 'Interactive 3D' : 'Animation Experience'}
          </div>
        )}
      </div>
    );
  }

  // Purpose-built bespoke SVG illustrations for Love, Friendship, Graduation, Thank You, Just Because (and fallback)
  const paletteByOccasion: Record<
    OccasionId,
    { bg1: string; bg2: string; accent: string; secondary: string; ink: string }
  > = {
    birthday: { bg1: '#FBE8EE', bg2: '#F3ECF9', accent: '#D96B8A', secondary: '#C9A461', ink: '#31032C' },
    anniversary: { bg1: '#3B1020', bg2: '#5B1A33', accent: '#C9A461', secondary: '#FBE8EE', ink: '#FDF9F6' },
    love: { bg1: '#4A0E1C', bg2: '#7A1B38', accent: '#F29BB2', secondary: '#C9A461', ink: '#FFF5F7' },
    friendship: { bg1: '#FFF3E4', bg2: '#FFE0BD', accent: '#D97736', secondary: '#5C3419', ink: '#3B1E0D' },
    christmas: { bg1: '#0F2922', bg2: '#163D32', accent: '#C9A461', secondary: '#9E1B32', ink: '#FDF9F6' },
    newyear: { bg1: '#0D1528', bg2: '#1B2848', accent: '#C9A461', secondary: '#FFEED7', ink: '#FDF9F6' },
    graduation: { bg1: '#101D36', bg2: '#1E345E', accent: '#D4AF37', secondary: '#F8F4EC', ink: '#FDF9F6' },
    thankyou: { bg1: '#EDF5EE', bg2: '#D5E7D9', accent: '#2E5A44', secondary: '#C9A461', ink: '#173325' },
    justbecause: { bg1: '#1E1B38', bg2: '#352D63', accent: '#FFEED7', secondary: '#C4B5FD', ink: '#FDF9F6' },
  };

  const p = paletteByOccasion[occasion];

  return (
    <div
      className={`relative overflow-hidden flex items-center justify-center ${className}`}
      style={{ background: `linear-gradient(135deg, ${p.bg1}, ${p.bg2})` }}
      aria-label={title || `${meta.title} illustration`}
    >
      <svg viewBox="0 0 400 260" className="w-full h-full" role="img" aria-hidden="true">
        <defs>
          <radialGradient id={`glow-${occasion}`} cx="50%" cy="48%" r="45%">
            <stop offset="0%" stopColor={p.accent} stopOpacity="0.28" />
            <stop offset="100%" stopColor={p.accent} stopOpacity="0" />
          </radialGradient>
        </defs>
        <circle cx="200" cy="130" r="115" fill={`url(#glow-${occasion})`} />

        {/* Subtle geometric halo rings */}
        <circle cx="200" cy="130" r="82" fill="none" stroke={p.accent} strokeOpacity="0.3" strokeWidth="1" strokeDasharray="4 6" />
        <circle cx="200" cy="130" r="56" fill="none" stroke={p.secondary} strokeOpacity="0.35" strokeWidth="1" />

        {occasion === 'love' && (
          <g>
            {/* Layered stylized heart + rose petals */}
            <path
              d="M200 185 C155 152 132 126 132 98 C132 76 150 62 168 62 C183 62 194 71 200 82 C206 71 217 62 232 62 C250 62 268 76 268 98 C268 126 245 152 200 185 Z"
              fill={p.accent}
              fillOpacity="0.88"
              stroke={p.secondary}
              strokeWidth="2"
            />
            <path
              d="M200 166 C170 144 154 124 154 104 C154 89 166 79 179 79 C190 79 196 86 200 94 C204 86 210 79 221 79 C234 79 246 89 246 104 C246 124 230 144 200 166 Z"
              fill="none"
              stroke={p.ink}
              strokeOpacity="0.55"
              strokeWidth="1.5"
            />
            <circle cx="110" cy="78" r="4" fill={p.secondary} />
            <circle cx="290" cy="84" r="5" fill={p.accent} />
            <circle cx="275" cy="176" r="3.5" fill={p.secondary} />
          </g>
        )}

        {occasion === 'friendship' && (
          <g>
            {/* Overlapping Polaroids */}
            <g transform="translate(115 58) rotate(-10)">
              <rect width="92" height="114" rx="8" fill="#FFFFFF" stroke={p.accent} strokeOpacity="0.35" strokeWidth="1.5" />
              <rect x="8" y="8" width="76" height="76" rx="4" fill={p.accent} fillOpacity="0.22" />
              <circle cx="46" cy="46" r="18" fill={p.accent} fillOpacity="0.65" />
            </g>
            <g transform="translate(194 52) rotate(9)">
              <rect width="92" height="114" rx="8" fill="#FFFFFF" stroke={p.secondary} strokeOpacity="0.35" strokeWidth="1.5" />
              <rect x="8" y="8" width="76" height="76" rx="4" fill="#FDE68A" fillOpacity="0.5" />
              <path d="M46 32 L54 48 L70 50 L58 60 L61 76 L46 68 L31 76 L34 60 L22 50 L38 48 Z" fill={p.accent} fillOpacity="0.8" />
            </g>
            <circle cx="96" cy="170" r="6" fill={p.accent} fillOpacity="0.45" />
            <circle cx="312" cy="74" r="5" fill={p.secondary} fillOpacity="0.35" />
          </g>
        )}

        {occasion === 'graduation' && (
          <g>
            {/* Mortarboard Cap */}
            <polygon points="200,56 286,92 200,126 114,92" fill={p.accent} fillOpacity="0.92" stroke={p.secondary} strokeWidth="2" />
            <path d="M150 108 V142 C150 156 250 156 250 142 V108" fill="#1E3A6D" stroke={p.accent} strokeWidth="2" />
            <line x1="274" y1="96" x2="274" y2="150" stroke={p.accent} strokeWidth="3" />
            <circle cx="274" cy="154" r="6" fill={p.accent} />
            {/* Rolled Diploma */}
            <rect x="148" y="170" width="104" height="22" rx="11" fill={p.secondary} />
            <rect x="193" y="168" width="14" height="26" rx="3" fill="#9E1B32" />
          </g>
        )}

        {occasion === 'thankyou' && (
          <g>
            {/* Botanical Leaves & Gratitude Envelope */}
            <path d="M200 184 C200 130 175 95 144 74 C172 78 194 98 200 128 C206 98 228 78 256 74 C225 95 200 130 200 184 Z" fill={p.accent} fillOpacity="0.82" />
            <path d="M200 184 C174 152 142 142 114 146 C136 128 166 132 200 162" fill={p.accent} fillOpacity="0.45" />
            <path d="M200 184 C226 152 258 142 286 146 C264 128 234 132 200 162" fill={p.accent} fillOpacity="0.45" />
            <circle cx="200" cy="68" r="10" fill={p.secondary} />
            <circle cx="136" cy="96" r="4" fill={p.secondary} />
            <circle cx="264" cy="96" r="4" fill={p.secondary} />
          </g>
        )}

        {occasion === 'justbecause' && (
          <g>
            {/* Floating Sky Lanterns */}
            <g transform="translate(166 56)">
              <path d="M8 10 Q34 -4 60 10 L52 72 Q34 78 16 72 Z" fill={p.accent} fillOpacity="0.88" stroke="#C9A461" strokeWidth="2" />
              <ellipse cx="34" cy="68" rx="11" ry="5" fill="#F59E0B" />
              <line x1="34" y1="74" x2="34" y2="92" stroke="#C9A461" strokeWidth="1.5" />
            </g>
            <g transform="translate(96 106) scale(0.65)">
              <path d="M8 10 Q34 -4 60 10 L52 72 Q34 78 16 72 Z" fill={p.secondary} fillOpacity="0.72" stroke="#FFEED7" strokeWidth="2" />
              <ellipse cx="34" cy="68" rx="11" ry="5" fill="#FBBF24" />
            </g>
            <g transform="translate(262 94) scale(0.7)">
              <path d="M8 10 Q34 -4 60 10 L52 72 Q34 78 16 72 Z" fill={p.accent} fillOpacity="0.78" stroke="#C9A461" strokeWidth="2" />
              <ellipse cx="34" cy="68" rx="11" ry="5" fill="#FBBF24" />
            </g>
            <circle cx="144" cy="66" r="2.5" fill="#FFEED7" />
            <circle cx="256" cy="62" r="2" fill="#FFEED7" />
            <circle cx="294" cy="166" r="3" fill="#C4B5FD" />
          </g>
        )}

        {(occasion === 'birthday' || occasion === 'anniversary' || occasion === 'christmas' || occasion === 'newyear') && (
          <g>
            <rect x="148" y="88" width="104" height="90" rx="12" fill={p.accent} fillOpacity="0.85" stroke={p.secondary} strokeWidth="2" />
            <rect x="192" y="88" width="16" height="90" fill={p.secondary} />
            <rect x="148" y="124" width="104" height="14" fill={p.secondary} />
            <circle cx="200" cy="84" r="14" fill="none" stroke={p.secondary} strokeWidth="3" />
          </g>
        )}
      </svg>

      {mode && (
        <div
          className="absolute bottom-3 left-3 px-3 py-1 rounded-full font-label text-label-sm tracking-wide shadow-sm"
          style={{
            backgroundColor: 'rgba(18, 16, 22, 0.72)',
            color: '#FDF9F6',
          }}
        >
          {mode === '3d' ? 'Interactive 3D' : 'Animation Experience'}
        </div>
      )}
    </div>
  );
};
