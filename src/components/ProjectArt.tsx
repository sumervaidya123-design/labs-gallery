import { useId } from 'react';
import { PROJECTS } from '../data/projects';

// Poster art for entries without screenshots. Keys stay stable across sorting.
const palettes = [
  ['#191919','#ff5851','#ffffff'], ['#f1f1f1','#191919','#575757'],
  ['#193838','#e2fdfe','#198180'], ['#ffecef','#4e1b1a','#f99e9c'],
  ['#191919','#ffffff','#6b6b6b'], ['#b8f9fb','#193838','#55eff9'],
  ['#4e1b1a','#f37875','#ffffff'], ['#b8f9fb','#193838','#198180'],
  ['#c8201b','#ffffff','#791d1a'], ['#e7e7e7','#191919','#b3b3b3'],
  ['#193838','#e2fdfe','#198180'], ['#ff5851','#191919','#f99e9c'],
  ['#191919','#34e9f6','#ffffff'], ['#ffecef','#791d1a','#f37875'],
  ['#191919','#ffffff','#575757'], ['#e2fdfe','#193838','#87f5fb'],
  ['#4e1b1a','#ffffff','#c8201b'], ['#d7d7d7','#191919','#f8f8f8'],
];

export function ProjectArt({ name }: { name: string }) {
  const gradient = useId();
  const index = PROJECTS.findIndex(p => p.name === name);
  const [ground, ink, tint] = palettes[index] ?? palettes[0];
  const motif = index % 6;
  const size = Math.min(116, (motif === 1 ? 660 : 770) / name.length);
  return (
    <svg className="project-art" viewBox="0 0 640 360" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
      <defs>
        <radialGradient id={gradient} cx="72%" cy="80%" r="80%">
          <stop stopColor={tint}/><stop offset="1" stopColor={ground}/>
        </radialGradient>
      </defs>
      <rect width="640" height="360" fill={ground}/>
      {motif === 0 ? (
        <g transform="translate(320 180)" fill="none" stroke={ink} strokeWidth="4">
          {Array.from({length: 30}, (_, i) =>
            <rect key={i} x="-195" y="-195" width="390" height="390" transform={`rotate(${i*3}) scale(${1.6-i*.035})`}/>)}
        </g>
      ) : motif === 1 ? (
        <g fill={ink} transform="rotate(-12 320 180)">
          {Array.from({length: 36}, (_, i) =>
            <rect key={i} x={i*22-70} y="-100" width={3+(i*7)%16} height="560"/>)}
          <rect x="-100" y="104" width="850" height="152" fill={ground}/>
        </g>
      ) : motif === 2 ? (
        <g>
          <rect width="640" height="360" fill={`url(#${gradient})`}/>
          {Array.from({length: 24}, (_, i) =>
            <path key={i} d={`M-30 ${i*10} Q180 ${-250+i*23} 325 ${i*18-120} T680 ${i*9+200}`} fill="none" stroke={ink} opacity=".6" strokeWidth="2"/>)}
        </g>
      ) : motif === 3 ? (
        <g fill={tint}>
          {Array.from({length: 12}, (_, i) =>
            <ellipse key={i} cx="320" cy="180" rx="80" ry="248" transform={`rotate(${15*i} 320 180)`}/>)}
        </g>
      ) : motif === 4 ? (
        <g fill="none" stroke={tint} strokeWidth="2">
          {Array.from({length: 34}, (_, i) =>
            <ellipse key={i} cx="320" cy="180" rx="286" ry="124" transform={`rotate(${i*5.3} 320 180)`}/>)}
        </g>
      ) : (
        <g fill={tint}>{Array.from({length: 32}, (_, i) => {
          const h = 100 + 75*Math.cos(i*.63);
          return <rect key={i} x={20*i} y={180-h} rx="8" width="16" height={2*h}/>;
        })}</g>
      )}
      <text x="320" y="180" textAnchor="middle" dy=".32em" fill={motif === 0 ? tint : ink}
        fontSize={size} fontWeight="600" letterSpacing={-size*.02}
        fontFamily="var(--font-display)">
        {motif === 1 ? name.toUpperCase() : name}
      </text>
    </svg>
  );
}
