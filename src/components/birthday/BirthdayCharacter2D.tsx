import React from 'react';
import { CHARACTER_OPTIONS, CharacterChoiceId } from '../../data/everafterData';

export type CharacterPose = 'welcome' | 'envelope' | 'dance' | 'wave' | 'clap';

interface BirthdayCharacter2DProps {
  character?: CharacterChoiceId;
  pose?: CharacterPose;
  className?: string;
  onClick?: () => void;
}

export const BirthdayCharacter2D: React.FC<BirthdayCharacter2DProps> = ({
  character = 'teddy',
  pose = 'welcome',
  className = 'w-44 h-44',
  onClick,
}) => {
  const cfg = CHARACTER_OPTIONS.find((c) => c.id === character) || CHARACTER_OPTIONS[0];
  const isDancing = pose === 'dance' || pose === 'clap';
  const isWaving = pose === 'wave' || pose === 'welcome';
  const holdingEnvelope = pose === 'envelope';

  const earColor = character === 'panda' ? '#231F20' : cfg.furHex;
  const innerEarColor = character === 'panda' ? '#4A4346' : cfg.accentHex;
  const muzzleColor = character === 'teddy' ? '#F3DEC9' : character === 'puppy' ? '#FCEBD5' : '#FFFFFF';

  const Wrapper = onClick ? 'button' : 'div';

  return (
    <Wrapper
      {...(onClick ? { type: 'button' as const, onClick } : {})}
      className={`relative inline-flex items-center justify-center select-none ${
        isDancing ? 'animate-dance' : 'animate-float-slow'
      } ${onClick ? 'cursor-pointer hover:scale-105 transition-transform' : ''} ${className}`}
      aria-label={`${cfg.name} character`}
    >
      <svg viewBox="0 0 220 230" className="w-full h-full drop-shadow-lg" role="img" aria-hidden="true">
        {/* Shadow */}
        <ellipse cx="110" cy="216" rx="54" ry="10" fill="rgba(49,3,44,0.14)" />

        {/* Ears */}
        {character === 'bunny' ? (
          <>
            <g transform="rotate(-10 82 54)">
              <ellipse cx="80" cy="40" rx="15" ry="38" fill={earColor} stroke="#D3C2CB" strokeWidth="1.5" />
              <ellipse cx="80" cy="42" rx="8" ry="26" fill={innerEarColor} />
            </g>
            <g transform="rotate(10 138 54)">
              <ellipse cx="140" cy="40" rx="15" ry="38" fill={earColor} stroke="#D3C2CB" strokeWidth="1.5" />
              <ellipse cx="140" cy="42" rx="8" ry="26" fill={innerEarColor} />
            </g>
          </>
        ) : character === 'puppy' ? (
          <>
            <ellipse cx="58" cy="96" rx="16" ry="30" transform="rotate(20 58 96)" fill="#9E622B" />
            <ellipse cx="162" cy="96" rx="16" ry="30" transform="rotate(-20 162 96)" fill="#9E622B" />
          </>
        ) : (
          <>
            <circle cx="68" cy="60" r="22" fill={earColor} />
            <circle cx="68" cy="60" r="12" fill={innerEarColor} />
            <circle cx="152" cy="60" r="22" fill={earColor} />
            <circle cx="152" cy="60" r="12" fill={innerEarColor} />
          </>
        )}

        {/* Body */}
        <ellipse cx="110" cy="166" rx="44" ry="44" fill={cfg.furHex} />
        <ellipse cx="110" cy="170" rx="28" ry="30" fill={muzzleColor} opacity="0.92" />

        {/* Festive Bow Tie */}
        <polygon points="94,138 110,145 94,152" fill="#D96B8A" />
        <polygon points="126,138 110,145 126,152" fill="#D96B8A" />
        <circle cx="110" cy="145" r="5" fill="#C9A461" />

        {/* Party Hat on Head */}
        <polygon points="110,16 92,52 128,52" fill="#D96B8A" />
        <line x1="101" y1="34" x2="119" y2="34" stroke="#FFEED7" strokeWidth="3" />
        <circle cx="110" cy="14" r="7" fill="#C9A461" />

        {/* Head */}
        <circle cx="110" cy="96" r="46" fill={cfg.furHex} />

        {/* Panda eye patches */}
        {character === 'panda' && (
          <>
            <ellipse cx="90" cy="92" rx="12" ry="15" transform="rotate(-15 90 92)" fill="#231F20" />
            <ellipse cx="130" cy="92" rx="12" ry="15" transform="rotate(15 130 92)" fill="#231F20" />
          </>
        )}

        {/* Muzzle */}
        <ellipse cx="110" cy="108" rx="22" ry="16" fill={muzzleColor} />
        <ellipse cx="110" cy="103" rx="7" ry="5" fill="#31032C" />
        <path
          d="M102 112 Q110 119 118 112"
          fill="none"
          stroke="#31032C"
          strokeWidth="2.5"
          strokeLinecap="round"
        />

        {/* Eyes & Rosy Cheeks */}
        <circle cx="91" cy="91" r="5" fill={character === 'panda' ? '#FFFFFF' : '#231F20'} />
        <circle cx="92" cy="89.5" r="1.8" fill={character === 'panda' ? '#231F20' : '#FFFFFF'} />
        <circle cx="129" cy="91" r="5" fill={character === 'panda' ? '#FFFFFF' : '#231F20'} />
        <circle cx="130" cy="89.5" r="1.8" fill={character === 'panda' ? '#231F20' : '#FFFFFF'} />
        <ellipse cx="78" cy="105" rx="8" ry="4.5" fill="#F4A6C0" opacity="0.65" />
        <ellipse cx="142" cy="105" rx="8" ry="4.5" fill="#F4A6C0" opacity="0.65" />

        {/* Arms */}
        {holdingEnvelope ? (
          <>
            <ellipse cx="70" cy="160" rx="16" ry="12" transform="rotate(24 70 160)" fill={earColor} />
            <ellipse cx="150" cy="160" rx="16" ry="12" transform="rotate(-24 150 160)" fill={earColor} />
            {/* Wax-Sealed Birthday Envelope Held in Paws */}
            <g transform="translate(68, 146)">
              <rect x="0" y="0" width="84" height="54" rx="8" fill="#FDF9F6" stroke="#C9A461" strokeWidth="2" />
              <polyline points="2,2 42,30 82,2" fill="none" stroke="#D3C2CB" strokeWidth="2" />
              <circle cx="42" cy="28" r="9" fill="#9E1B32" stroke="#C9A461" strokeWidth="1.5" />
            </g>
          </>
        ) : (
          <>
            <g className={isWaving ? 'origin-[72px_154px] animate-wave' : ''}>
              <ellipse cx="58" cy="146" rx="14" ry="20" transform="rotate(-35 58 146)" fill={earColor} />
            </g>
            <g className={pose === 'clap' ? 'origin-[148px_154px] animate-wave' : ''}>
              <ellipse
                cx="162"
                cy="146"
                rx="14"
                ry="20"
                transform={pose === 'clap' ? 'rotate(35 162 146)' : 'rotate(20 162 146)'}
                fill={earColor}
              />
            </g>
          </>
        )}

        {/* Feet */}
        <ellipse cx="86" cy="208" rx="17" ry="11" fill={earColor} />
        <ellipse cx="134" cy="208" rx="17" ry="11" fill={earColor} />
      </svg>
    </Wrapper>
  );
};
