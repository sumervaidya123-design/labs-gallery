interface VectorArtProps {
  variant: number;
  className?: string;
}

const RED = '#ff4757';

export function VectorArt({ variant, className = 'card-photo' }: VectorArtProps) {
  const v = ((variant % 18) + 18) % 18;

  return (
    <svg
      viewBox="0 0 400 300"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={`vector-art-svg ${className}`}
      aria-hidden="true"
    >
      <rect width="400" height="300" fill="#000000" />

      {v === 0 && (
        /* 01: Isometric wireframe cube (rootex) */
        <g stroke={RED} strokeWidth="2.5">
          <polygon points="200,56 292,108 200,160 108,108" fill="none" />
          <polygon points="108,108 200,160 200,248 108,196" fill="none" />
          <polygon points="292,108 200,160 200,248 292,196" fill={RED} fillOpacity="0.88" />
          <rect x="193" y="153" width="14" height="14" fill="#000000" stroke="none" />
        </g>
      )}

      {v === 1 && (
        /* 02: Concentric security shield / lock bars (backdoor) */
        <g>
          <rect x="116" y="70" width="168" height="160" stroke={RED} strokeWidth="2.5" />
          <rect x="148" y="102" width="104" height="96" stroke={RED} strokeWidth="2.5" />
          <rect x="182" y="132" width="36" height="36" fill={RED} />
          <line x1="70" y1="150" x2="116" y2="150" stroke={RED} strokeWidth="2.5" />
          <line x1="284" y1="150" x2="330" y2="150" stroke={RED} strokeWidth="2.5" />
        </g>
      )}

      {v === 2 && (
        /* 03: Stacked cloud server blocks (gasper) */
        <g>
          <rect x="96" y="72" width="208" height="36" stroke={RED} strokeWidth="2.5" />
          <rect x="96" y="132" width="208" height="36" fill={RED} />
          <rect x="96" y="192" width="208" height="36" stroke={RED} strokeWidth="2.5" />
          <rect x="114" y="84" width="12" height="12" fill={RED} />
          <rect x="114" y="144" width="12" height="12" fill="#000000" />
          <rect x="114" y="204" width="12" height="12" fill={RED} />
        </g>
      )}

      {v === 3 && (
        /* 04: Minimalist stacked index / pages (studyportal) */
        <g>
          <rect x="110" y="64" width="180" height="172" stroke={RED} strokeWidth="2.5" />
          <line x1="142" y1="108" x2="258" y2="108" stroke={RED} strokeWidth="3" />
          <line x1="142" y1="138" x2="234" y2="138" stroke={RED} strokeWidth="3" />
          <line x1="142" y1="168" x2="258" y2="168" stroke={RED} strokeWidth="3" />
          <rect x="142" y="192" width="44" height="14" fill={RED} />
        </g>
      )}

      {v === 4 && (
        /* 05: Neural node lattice (cerebro) */
        <g stroke={RED} strokeWidth="2.2">
          <line x1="112" y1="92" x2="200" y2="74" />
          <line x1="112" y1="92" x2="200" y2="150" />
          <line x1="112" y1="208" x2="200" y2="150" />
          <line x1="112" y1="208" x2="200" y2="226" />
          <line x1="200" y1="74" x2="288" y2="150" />
          <line x1="200" y1="150" x2="288" y2="150" />
          <line x1="200" y1="226" x2="288" y2="150" />
          <circle cx="112" cy="92" r="10" fill="#000000" />
          <circle cx="112" cy="208" r="10" fill="#000000" />
          <circle cx="200" cy="74" r="10" fill="#000000" />
          <circle cx="200" cy="150" r="14" fill={RED} />
          <circle cx="200" cy="226" r="10" fill="#000000" />
          <circle cx="288" cy="150" r="12" fill={RED} />
        </g>
      )}

      {v === 5 && (
        /* 06: Minimalist vinyl rings & playhead block (muzi) */
        <g>
          <circle cx="200" cy="150" r="90" stroke={RED} strokeWidth="2.5" />
          <circle cx="200" cy="150" r="56" stroke={RED} strokeWidth="2" />
          <circle cx="200" cy="150" r="22" fill={RED} />
          <rect x="276" y="74" width="14" height="84" fill={RED} />
        </g>
      )}

      {v === 6 && (
        /* 07: 2D geometric physics primitives (rubeus) */
        <g>
          <polygon points="122,208 164,124 206,208" stroke={RED} strokeWidth="2.5" />
          <circle cx="252" cy="116" r="32" fill={RED} />
          <rect x="224" y="172" width="56" height="36" stroke={RED} strokeWidth="2.5" />
          <line x1="88" y1="224" x2="312" y2="224" stroke={RED} strokeWidth="2.5" />
        </g>
      )}

      {v === 7 && (
        /* 08: 2x2 interactive quiz tiles (quizio) */
        <g>
          <rect x="112" y="76" width="80" height="66" stroke={RED} strokeWidth="2.5" />
          <rect x="208" y="76" width="80" height="66" fill={RED} />
          <rect x="112" y="158" width="80" height="66" stroke={RED} strokeWidth="2.5" />
          <rect x="208" y="158" width="80" height="66" stroke={RED} strokeWidth="2.5" />
        </g>
      )}

      {v === 8 && (
        /* 09: Bold diagonal slash & geometric blocks (syntax error) */
        <g>
          <polygon points="154,60 186,60 132,240 100,240" fill={RED} />
          <polygon points="214,60 246,60 192,240 160,240" stroke={RED} strokeWidth="2.5" />
          <rect x="256" y="196" width="44" height="44" fill={RED} />
        </g>
      )}

      {v === 9 && (
        /* 10: Golden-ratio geometric grid (erdos) */
        <g stroke={RED} strokeWidth="2.5">
          <rect x="92" y="66" width="216" height="168" />
          <line x1="224" y1="66" x2="224" y2="234" />
          <line x1="224" y1="150" x2="308" y2="150" />
          <line x1="266" y1="150" x2="266" y2="234" />
          <rect x="224" y="150" width="42" height="84" fill={RED} stroke="none" />
        </g>
      )}

      {v === 10 && (
        /* 11: Container orchestration matrix (beast) */
        <g>
          {[0, 1, 2, 3].map((col) =>
            [0, 1, 2].map((row) => (
              <rect
                key={`${col}-${row}`}
                x={98 + col * 54}
                y={78 + row * 52}
                width="40"
                height="38"
                fill={(col === 1 && row === 1) || (col === 2 && row === 0) ? RED : 'none'}
                stroke={RED}
                strokeWidth="2.2"
              />
            ))
          )}
        </g>
      )}

      {v === 11 && (
        /* 12: Geometric CTF flag (playctf) */
        <g>
          <rect x="142" y="64" width="12" height="172" fill={RED} />
          <polygon points="154,68 272,110 154,152" fill={RED} />
          <rect x="116" y="226" width="64" height="10" fill={RED} />
        </g>
      )}

      {v === 12 && (
        /* 13: Minimalist geometric globe (earth) */
        <g stroke={RED} strokeWidth="2.5">
          <circle cx="200" cy="150" r="84" />
          <ellipse cx="200" cy="150" rx="40" ry="84" />
          <line x1="116" y1="150" x2="284" y2="150" />
          <line x1="128" y1="108" x2="272" y2="108" />
          <line x1="128" y1="192" x2="272" y2="192" />
          <circle cx="200" cy="150" r="10" fill={RED} stroke="none" />
        </g>
      )}

      {v === 13 && (
        /* 14: Geometric code lines & cursor block (codevillage) */
        <g>
          <rect x="96" y="84" width="96" height="14" fill={RED} />
          <rect x="128" y="116" width="152" height="14" stroke={RED} strokeWidth="2.5" />
          <rect x="128" y="148" width="112" height="14" stroke={RED} strokeWidth="2.5" />
          <rect x="96" y="180" width="76" height="14" stroke={RED} strokeWidth="2.5" />
          <rect x="188" y="180" width="22" height="36" fill={RED} />
        </g>
      )}

      {v === 14 && (
        /* 15: Parallel geometric wave ribbons (shader lab) */
        <g stroke={RED} strokeWidth="3" fill="none">
          {[0, 1, 2, 3, 4].map((i) => (
            <path
              key={i}
              d={`M 76 ${92 + i * 28} Q 138 ${64 + i * 28} 200 ${92 + i * 28} T 324 ${92 + i * 28}`}
            />
          ))}
        </g>
      )}

      {v === 15 && (
        /* 16: Minimalist geometric chat blocks (sds chat) */
        <g>
          <rect x="92" y="76" width="168" height="58" stroke={RED} strokeWidth="2.5" />
          <polygon points="116,134 116,154 142,134" fill={RED} />
          <rect x="140" y="166" width="168" height="58" fill={RED} />
        </g>
      )}

      {v === 16 && (
        /* 17: Equalizer / synth vertical bars (neural synth) */
        <g>
          {[56, 128, 86, 168, 112, 148, 72].map((h, i) => (
            <rect
              key={i}
              x={100 + i * 30}
              y={150 - h / 2}
              width="16"
              height={h}
              fill={i % 2 === 1 ? RED : 'none'}
              stroke={RED}
              strokeWidth="2.2"
            />
          ))}
        </g>
      )}

      {v === 17 && (
        /* 18: Minimalist geometric timeline (lab archive) */
        <g>
          <line x1="200" y1="58" x2="200" y2="242" stroke={RED} strokeWidth="2.5" />
          <rect x="116" y="82" width="68" height="24" fill={RED} />
          <rect x="216" y="138" width="76" height="24" stroke={RED} strokeWidth="2.5" />
          <rect x="128" y="194" width="56" height="24" stroke={RED} strokeWidth="2.5" />
          <rect x="193" y="87" width="14" height="14" fill={RED} />
          <rect x="193" y="143" width="14" height="14" fill={RED} />
          <rect x="193" y="199" width="14" height="14" fill={RED} />
        </g>
      )}
    </svg>
  );
}
