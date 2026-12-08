import React from 'react';

export function HeartSwatch({ color }) {
  return (
    <svg
      width="17"
      height="16"
      viewBox="0 0 24 22"
      aria-hidden="true"
      style={{
        filter: 'drop-shadow(0 1px 2px rgba(0,0,0,0.18))',
        flexShrink: 0,
      }}
    >
      <path
        d="M12 20.5C12 20.5 2 13.7 2 6.8C2 3.6 4.5 1.2 7.5 1.2C9.5 1.2 11.2 2.2 12 3.8C12.8 2.2 14.5 1.2 16.5 1.2C19.5 1.2 22 3.6 22 6.8C22 13.7 12 20.5 12 20.5Z"
        fill={color}
        stroke="rgba(255,255,255,0.42)"
        strokeWidth="1.2"
      />
    </svg>
  );
}

export function CoverAmbientLayer() {
  return (
    <div className="ambient-overlay" aria-hidden="true">
      {/* Delicate Pink, Turquoise & Green translucent watercolor petals */}
      <svg
        className="butterfly-fly"
        style={{ top: '34%', left: '16%', animationDelay: '0s' }}
        width="26"
        height="22"
        viewBox="0 0 26 22"
      >
        <path
          d="M13 12 C8 3, 1 5, 3 11 C4 14, 9 14, 13 12 Z"
          fill="rgba(50, 184, 192, 0.45)"
          stroke="rgba(16, 130, 140, 0.55)"
          strokeWidth="0.7"
        />
        <path
          d="M13 12 C18 3, 25 5, 23 11 C22 14, 17 14, 13 12 Z"
          fill="rgba(235, 118, 160, 0.45)"
          stroke="rgba(196, 67, 114, 0.55)"
          strokeWidth="0.7"
        />
      </svg>

      <svg
        className="butterfly-fly"
        style={{ top: '26%', right: '18%', animationDelay: '-2.1s' }}
        width="22"
        height="18"
        viewBox="0 0 26 22"
      >
        <path
          d="M13 12 C8 3, 1 5, 3 11 C4 14, 9 14, 13 12 Z"
          fill="rgba(72, 184, 132, 0.44)"
          stroke="rgba(30, 123, 89, 0.52)"
          strokeWidth="0.7"
        />
        <path
          d="M13 12 C18 3, 25 5, 23 11 C22 14, 17 14, 13 12 Z"
          fill="rgba(235, 118, 160, 0.42)"
          stroke="rgba(196, 67, 114, 0.52)"
          strokeWidth="0.7"
        />
      </svg>

      {/* Flying silhouette flock along bottom-right like video */}
      <svg
        className="birds-flock"
        style={{ bottom: '4.5%', right: '10%' }}
        width="74"
        height="24"
        viewBox="0 0 74 24"
      >
        <path d="M4 14 Q9 9 14 14 Q19 9 24 13" fill="none" stroke="#315457" strokeWidth="1.4" strokeLinecap="round" />
        <path d="M27 9 Q31 5 35 9 Q39 5 43 8" fill="none" stroke="#315457" strokeWidth="1.2" strokeLinecap="round" />
        <path d="M48 16 Q52 12 56 16 Q60 12 64 15" fill="none" stroke="#315457" strokeWidth="1.15" strokeLinecap="round" />
      </svg>
    </div>
  );
}

export function ParentsAmbientLayer() {
  return (
    <div className="ambient-overlay" aria-hidden="true">
      <svg
        className="birds-flock"
        style={{ bottom: '22%', left: '34%', animationDelay: '-3s' }}
        width="82"
        height="28"
        viewBox="0 0 82 28"
      >
        <path d="M6 16 Q10 11 14 16 Q18 11 22 15" fill="none" stroke="#2c6b66" strokeWidth="1.35" strokeLinecap="round" />
        <path d="M28 10 Q31 6 35 10 Q38 6 42 9" fill="none" stroke="#2c6b66" strokeWidth="1.15" strokeLinecap="round" />
        <path d="M48 18 Q51 14 55 18 Q58 14 62 17" fill="none" stroke="#2c6b66" strokeWidth="1.1" strokeLinecap="round" />
      </svg>
    </div>
  );
}

export function CeremonyAmbientLayer({ sceneType }) {
  if (sceneType === 'ballroom') {
    return (
      <div className="ambient-overlay" aria-hidden="true">
        <span className="music-note" style={{ bottom: '28%', left: '20%', animationDelay: '0s' }}>♫</span>
        <span className="music-note" style={{ bottom: '34%', left: '27%', animationDelay: '1.6s', color: '#8ff0ea' }}>♪</span>
        <span className="music-note" style={{ bottom: '30%', right: '22%', animationDelay: '2.8s', color: '#ffb5d2' }}>♫</span>
        <span className="twinkle-star" style={{ top: '20%', left: '32%', animationDelay: '0.4s' }} />
        <span className="twinkle-star" style={{ top: '36%', right: '28%', animationDelay: '1.5s' }} />
        <span className="twinkle-star" style={{ top: '48%', left: '25%', animationDelay: '2.1s' }} />
      </div>
    );
  }

  if (sceneType === 'emerald') {
    return (
      <div className="ambient-overlay" aria-hidden="true">
        <span className="twinkle-star" style={{ top: '16%', left: '26%', animationDelay: '0.2s' }} />
        <span className="twinkle-star" style={{ top: '22%', right: '24%', animationDelay: '1.1s' }} />
        <span className="twinkle-star" style={{ top: '34%', left: '19%', animationDelay: '2.0s' }} />
        <span className="twinkle-star" style={{ top: '42%', right: '20%', animationDelay: '0.8s' }} />
        <span className="twinkle-star" style={{ top: '52%', left: '30%', animationDelay: '1.7s' }} />
      </div>
    );
  }

  return null;
}
