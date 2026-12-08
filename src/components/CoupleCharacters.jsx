import React from 'react';

const BRIDE_OUTFITS = {
  sangeet: {
    blouse: '#c23468',
    skirt: '#f06a9c',
    skirtAccent: '#2cc2c9',
    dupatta: '#5ce0dc',
    dupattaOpacity: 0.78,
    jewelry: '#f7d574',
    floralGajra: '#ffe4ef',
  },
  reception: {
    blouse: '#0f6a6f',
    skirt: '#eb6c9c',
    skirtAccent: '#27a37a',
    dupatta: '#fda4c4',
    dupattaOpacity: 0.72,
    jewelry: '#fde68a',
    floralGajra: '#fff1f6',
  },
};

const GROOM_OUTFITS = {
  sangeet: {
    coat: '#136e78',
    coatTrim: '#f7d574',
    trousers: '#faf4e8',
    stole: '#e65b8e',
    turban: '#e65b8e',
    showTurban: false,
  },
  reception: {
    coat: '#12544b',
    coatTrim: '#f0c76e',
    trousers: '#f7f1e5',
    stole: '#e65b8e',
    turban: '#c94474',
    showTurban: false,
  },
};

export function BrideCharacter({
  variant = 'sangeet',
  pose = 'dancing',
  facing = 'left',
  size = 128,
  label = 'Sneha',
}) {
  const outfit = BRIDE_OUTFITS[variant] || BRIDE_OUTFITS.sangeet;
  const isDancing = pose === 'dancing';
  const isGreeting = pose === 'greeting';
  const poseClass = isDancing ? 'pose-dancing' : isGreeting ? 'pose-greeting' : 'pose-idle';

  return (
    <div
      className={`character-figure bride-figure ${poseClass}`}
      style={{
        width: size,
        height: size * 1.44,
        display: 'inline-flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'flex-end',
        position: 'relative',
      }}
      aria-label={label}
    >
      <svg
        viewBox="0 0 180 260"
        width="100%"
        height="100%"
        fill="none"
        style={{ transform: facing === 'left' ? 'scaleX(-1)' : undefined, overflow: 'visible' }}
      >
        <defs>
          <linearGradient id={`suBrideSkirt-${variant}`} x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor={outfit.skirt} />
            <stop offset="100%" stopColor={outfit.blouse} />
          </linearGradient>
        </defs>

        <ellipse cx="90" cy="248" rx="46" ry="7" fill="rgba(12, 34, 38, 0.28)" />

        {/* Flowing Dupatta Behind */}
        <path
          d="M58 96 C40 124, 34 170, 44 212 L68 205 C62 164, 64 128, 74 102 Z"
          fill={outfit.dupatta}
          fillOpacity={outfit.dupattaOpacity}
          className="char-dupatta-sway"
        />

        {/* Feet */}
        <g className="char-feet-step">
          <ellipse cx="78" cy="242" rx="8" ry="4" fill="#d99b72" />
          <ellipse cx="102" cy="242" rx="8" ry="4" fill="#d99b72" />
          <path d="M72 241 H84 M96 241 H108" stroke={outfit.jewelry} strokeWidth="2" strokeLinecap="round" />
        </g>

        {/* Swaying Lehenga Skirt */}
        <g className="char-skirt-sway" style={{ transformOrigin: '90px 132px' }}>
          <path
            d="M71 132 L109 132 L138 236 C110 245, 70 245, 42 236 Z"
            fill={`url(#suBrideSkirt-${variant})`}
            stroke={outfit.jewelry}
            strokeWidth="1.5"
          />
          <path d="M82 134 L70 236 M90 134 L90 238 M98 134 L110 236" stroke={outfit.skirtAccent} strokeWidth="1.2" strokeOpacity="0.65" strokeDasharray="3 4" />
          <path d="M44 226 C72 235, 108 235, 136 226 L138 236 C110 245, 70 245, 42 236 Z" fill={outfit.skirtAccent} opacity="0.92" />
          <path d="M48 220 C74 228, 106 228, 132 220" stroke={outfit.jewelry} strokeWidth="1.5" strokeDasharray="2 3" />
          <rect x="71" y="130" width="38" height="6" rx="2" fill={outfit.jewelry} />
        </g>

        {/* Choli / Blouse */}
        <path d="M70 96 C70 90, 110 90, 110 96 L108 130 H72 Z" fill={outfit.blouse} stroke={outfit.jewelry} strokeWidth="1.2" />

        {/* Draped Dupatta Sash */}
        <path
          d="M70 96 C82 114, 98 124, 115 138 L108 145 C90 130, 76 118, 66 104 Z"
          fill={outfit.dupatta}
          fillOpacity="0.88"
          stroke={outfit.jewelry}
          strokeWidth="1"
        />

        {/* Animated Arms */}
        {isDancing ? (
          <>
            <path d="M72 98 C54 88, 46 66, 52 50" stroke="#e6ac83" strokeWidth="7" strokeLinecap="round" className="char-arm-dance-left" style={{ transformOrigin: '72px 98px' }} />
            <path d="M108 98 C126 88, 134 66, 128 50" stroke="#e6ac83" strokeWidth="7" strokeLinecap="round" className="char-arm-dance-right" style={{ transformOrigin: '108px 98px' }} />
          </>
        ) : (
          <>
            <path d="M72 98 C66 116, 78 122, 88 112" stroke="#e6ac83" strokeWidth="6.5" strokeLinecap="round" />
            <path d="M108 98 C114 116, 102 122, 92 112" stroke="#e6ac83" strokeWidth="6.5" strokeLinecap="round" />
            <ellipse cx="90" cy="110" rx="5" ry="7" fill="#e6ac83" />
          </>
        )}

        {/* Necklace */}
        <path d="M78 92 C85 99, 95 99, 102 92" stroke={outfit.jewelry} strokeWidth="2.8" strokeLinecap="round" />
        <path d="M76 95 C85 108, 95 108, 104 95" stroke={outfit.jewelry} strokeWidth="1.6" strokeDasharray="2 2" />
        <circle cx="90" cy="105" r="2.6" fill={outfit.jewelry} />

        {/* Neck */}
        <rect x="84" y="79" width="12" height="14" rx="5" fill="#e0a278" />

        {/* Expressive Bride Head */}
        <g>
          <circle cx="72" cy="54" r="14" fill="#231418" />
          <path d="M64 46 C62 56, 63 64, 70 70" stroke={outfit.floralGajra} strokeWidth="5" strokeLinecap="round" strokeDasharray="2 4" />
          <path d="M68 58 C68 38, 112 38, 112 58 C112 66, 108 72, 104 74 C98 56, 82 56, 76 74 C72 72, 68 66, 68 58 Z" fill="#231418" />
          <ellipse cx="90" cy="61" rx="18" ry="21" fill="#e6ac83" />
          <path d="M72 56 C74 42, 106 42, 108 56 C100 48, 80 48, 72 56 Z" fill="#231418" />
          <line x1="90" y1="41" x2="90" y2="49" stroke={outfit.jewelry} strokeWidth="1.6" />
          <circle cx="90" cy="50" r="3.2" fill={outfit.jewelry} stroke="#c94474" strokeWidth="0.8" />
          <circle cx="71" cy="66" r="2.8" fill={outfit.jewelry} />
          <circle cx="109" cy="66" r="2.8" fill={outfit.jewelry} />
          <path d="M78 57 Q82 54.5 86 57" stroke="#2c1618" strokeWidth="1.5" strokeLinecap="round" />
          <path d="M94 57 Q98 54.5 102 57" stroke="#2c1618" strokeWidth="1.5" strokeLinecap="round" />
          <ellipse cx="82" cy="61" rx="2.4" ry="2.2" fill="#241315" />
          <circle cx="82.7" cy="60.3" r="0.7" fill="#ffffff" />
          <ellipse cx="98" cy="61" rx="2.4" ry="2.2" fill="#241315" />
          <circle cx="98.7" cy="60.3" r="0.7" fill="#ffffff" />
          <circle cx="90" cy="55.5" r="1.7" fill="#c94474" />
          <ellipse cx="78" cy="66.5" rx="3.4" ry="1.8" fill="#f43f5e" opacity="0.24" />
          <ellipse cx="102" cy="66.5" rx="3.4" ry="1.8" fill="#f43f5e" opacity="0.24" />
          <path d="M90 62 V66.5 L92 67.5" stroke="#c07e57" strokeWidth="1.2" strokeLinecap="round" />
          <path d="M84 71.5 Q90 76 96 71.5" stroke="#b93262" strokeWidth="1.8" strokeLinecap="round" fill="none" />
        </g>
      </svg>
    </div>
  );
}

export function GroomCharacter({
  variant = 'sangeet',
  pose = 'dancing',
  facing = 'right',
  size = 132,
  label = 'Utkarsh',
}) {
  const outfit = GROOM_OUTFITS[variant] || GROOM_OUTFITS.sangeet;
  const isDancing = pose === 'dancing';
  const poseClass = isDancing ? 'pose-dancing' : 'pose-greeting';

  return (
    <div
      className={`character-figure groom-figure ${poseClass}`}
      style={{
        width: size,
        height: size * 1.44,
        display: 'inline-flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'flex-end',
        position: 'relative',
      }}
      aria-label={label}
    >
      <svg
        viewBox="0 0 180 260"
        width="100%"
        height="100%"
        fill="none"
        style={{ transform: facing === 'right' ? 'scaleX(-1)' : undefined, overflow: 'visible' }}
      >
        <ellipse cx="90" cy="248" rx="44" ry="7" fill="rgba(12, 34, 38, 0.28)" />

        {/* Trousers */}
        <g className="char-feet-step">
          <rect x="70" y="174" width="16" height="62" rx="6" fill={outfit.trousers} stroke="rgba(0,0,0,0.1)" />
          <rect x="94" y="174" width="16" height="62" rx="6" fill={outfit.trousers} stroke="rgba(0,0,0,0.1)" />
          <path d="M67 235 H86 C86 243, 66 243, 67 235 Z" fill="#2d2022" stroke={outfit.coatTrim} strokeWidth="1.2" />
          <path d="M94 235 H113 C114 243, 94 243, 94 235 Z" fill="#2d2022" stroke={outfit.coatTrim} strokeWidth="1.2" />
        </g>

        {/* Bandhgala / Sherwani Jacket */}
        <path
          d="M62 96 C62 88, 118 88, 118 96 L122 186 C100 192, 80 192, 58 186 Z"
          fill={outfit.coat}
          stroke={outfit.coatTrim}
          strokeWidth="1.6"
        />
        <path d="M78 88 L90 95 L102 88" stroke={outfit.coatTrim} strokeWidth="2.2" fill="none" />
        <line x1="90" y1="95" x2="90" y2="178" stroke={outfit.coatTrim} strokeWidth="1.5" strokeDasharray="3 4" />
        {[106, 120, 134, 148].map((y) => (
          <circle key={y} cx="90" cy={y} r="2" fill={outfit.coatTrim} />
        ))}

        {/* Stole for Sangeet / Pocket Square for Reception */}
        {variant !== 'reception' ? (
          <path
            d="M66 92 C70 120, 74 156, 62 198 L76 202 C84 158, 82 122, 78 92 Z"
            fill={outfit.stole}
            opacity="0.92"
            stroke={outfit.coatTrim}
            strokeWidth="1"
          />
        ) : (
          <path d="M100 118 L108 112 L112 120 Z" fill={outfit.stole} />
        )}

        {/* Animated Arms */}
        {isDancing ? (
          <>
            <path d="M64 98 C46 88, 38 66, 44 50" stroke={outfit.coat} strokeWidth="11" strokeLinecap="round" className="char-arm-dance-left" style={{ transformOrigin: '64px 98px' }} />
            <path d="M116 98 C134 88, 142 66, 136 50" stroke={outfit.coat} strokeWidth="11" strokeLinecap="round" className="char-arm-dance-right" style={{ transformOrigin: '116px 98px' }} />
            <circle cx="44" cy="48" r="5" fill="#dda176" />
            <circle cx="136" cy="48" r="5" fill="#dda176" />
          </>
        ) : (
          <>
            <path d="M64 98 C56 118, 72 124, 86 114" stroke={outfit.coat} strokeWidth="10" strokeLinecap="round" />
            <path d="M116 98 C124 118, 108 124, 94 114" stroke={outfit.coat} strokeWidth="10" strokeLinecap="round" />
            <ellipse cx="90" cy="112" rx="5.5" ry="7" fill="#dda176" />
          </>
        )}

        {/* Neck */}
        <rect x="83" y="76" width="14" height="14" rx="5" fill="#d5956b" />

        {/* Expressive Groom Head */}
        <g>
          <ellipse cx="90" cy="59" rx="18" ry="21" fill="#dda176" />
          <path d="M71 54 C70 36, 110 35, 109 54 C104 45, 76 45, 71 54 Z" fill="#1f1416" />
          <path d="M77 55 Q81.5 52.5 86 55" stroke="#1f1416" strokeWidth="1.8" strokeLinecap="round" />
          <path d="M94 55 Q98.5 52.5 103 55" stroke="#1f1416" strokeWidth="1.8" strokeLinecap="round" />
          <ellipse cx="82" cy="59" rx="2.3" ry="2.1" fill="#1f1416" />
          <circle cx="82.6" cy="58.3" r="0.65" fill="#ffffff" />
          <ellipse cx="98" cy="59" rx="2.3" ry="2.1" fill="#1f1416" />
          <circle cx="98.6" cy="58.3" r="0.65" fill="#ffffff" />
          <path d="M72 62 C72 78, 108 78, 108 62 C106 72, 98 76, 90 76 C82 76, 74 72, 72 62 Z" fill="#281a1c" opacity="0.9" />
          <path d="M82 67 Q90 64.5 98 67" stroke="#1f1416" strokeWidth="2" strokeLinecap="round" />
          <path d="M90 59 V64 L92 65" stroke="#b97852" strokeWidth="1.2" strokeLinecap="round" />
          <path d="M85 70 Q90 73.5 95 70" stroke="#fff1e6" strokeWidth="1.6" strokeLinecap="round" fill="none" />
        </g>
      </svg>
    </div>
  );
}
