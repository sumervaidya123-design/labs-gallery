import { Box, Fingerprint, BookOpen, LockKeyhole, Files, Headphones, MessageCircle, Terminal } from 'lucide-react';
import type { Project } from '../data/projects';
import { ProjectArt } from './ProjectArt';

const colors = ['#198180', '#1bbbc6', '#55eff9', '#34e9f6', '#1aa6ad'];

// Illustrative covers only. No live infrastructure metrics are implied.
function StackRing({ project }: { project: Project }) {
  const parts = [38, 24, 14, 24];
  const ringColors = [colors[0], colors[1], colors[3], colors[4]];
  return (
    <span className="mini-panel">
      <span className="mini-heading">Gasper <span>Stack</span></span>
      <svg viewBox="0 0 320 210" className="stack-ring">
        {Array.from({length: 15}, (_, layer) =>
          <g key={layer} transform={`translate(160 ${116-layer*1.85}) scale(1 .6) rotate(-90)`}
            style={{ filter: layer === 14 ? 'none' : 'brightness(.68)' }}>
            {parts.map((part, i) =>
              <circle key={i} r="110" pathLength="100" fill="none" strokeWidth="43"
                stroke={ringColors[i]} strokeDasharray={`${part-2} 100`}
                strokeDashoffset={-1-parts.slice(0,i).reduce((a,b) => a+b,0)} />)}
          </g>)}
        <text x="160" y="113" fill="white" textAnchor="middle" fontSize="28" fontWeight="600">Infra</text>
      </svg>
      <span className="mini-legend">{project.stack.map((item, i) =>
        <span key={item}><i style={{ background: ringColors[i] }}/>{item}</span>)}</span>
    </span>
  );
}

function Spectrum({ project }: { project: Project }) {
  const heights = [7,9,6,8,11,6,7,12,13,10,8,6,9,7,11,13,9,8,7,10];
  return (
    <span className="mini-panel">
      <span className="mini-heading">{project.name}<Headphones size="1em" /></span>
      <svg viewBox="0 0 320 176" className="spectrum">
        {heights.map((h,i) => <g key={i}>
          {Array.from({length:h}, (_,j) =>
            <rect key={j} x={i*16+2} y={162-j*12} width="10" height="10" rx="3"
              fill={colors[[0,1,2,4][Math.floor(4*j/h)]]}/>)}
        </g>)}
      </svg>
      <span className="mini-track"><i/></span>
    </span>
  );
}

export function ProjectPreview({ project: p }: { project: Project }) {
  switch (p.id) {
    case 'gasper': return <StackRing project={p}/>;
    case 'muzi':
    case 'neural-synth': return <Spectrum project={p}/>;
    case 'syntax-error':
      return <span className="event-poster">
        <span className="mini-heading"><Terminal size="1.2em"/> SDSLabs</span>
        <strong>Syntax<br/>Error.</strong><span>60-hour hackathon</span>
        <span className="event-pattern" />
      </span>;
    case 'rootex':
    case 'rubeus':
      return <span className="mini-panel">
        <span className="mini-heading">{p.name}<Box size="1.1em" /></span>
        <svg viewBox="0 0 300 126" className="engine-preview">
          {Array.from({length: 3}, (_, i) =>
            <g key={i} transform={`translate(150 ${76-20*i})`} fill={p.id === 'rootex' ? '#1bbbc6' : '#ff5851'} style={{filter: 'brightness(' + (.6 + i*.2) + ')'}}>
              <path d="M-76 0L0 34 76 0V10L0 44 -76 10Z" opacity=".5"/>
              <path d="M-76 0L0 -34 76 0 0 34Z"/>
              <path d="M-38 -17L38 17M-38 17L38 -17" stroke="white" opacity=".55"/>
            </g>)}
        </svg>
        <span className="mini-label">{p.id === 'rootex' ? '3D' : '2D'} game engine</span>
      </span>;
    case 'backdoor':
    case 'playctf':
    case 'codevillage':
      return <span className="mini-panel terminal-preview">
        <span className="mini-heading"><Terminal size="1.2em"/>{p.name}</span>
        <code>$ {p.name} start<br/><b>✓ Ready</b><br/>&gt; _</code>
      </span>;
    case 'studyportal':
    case 'earth':
    case 'lab-archive':
    case 'chat': {
      const Icon = { studyportal: BookOpen, earth: Fingerprint, 'lab-archive': Files, chat: MessageCircle }[p.id];
      return <span className="mini-panel">
        <span className="mini-heading">{p.name}<LockKeyhole size="1em"/></span>
        <span className="mini-icon"><Icon size="2.6em" strokeWidth={1.5}/></span>
        <span className="mini-label">{p.team}</span>
      </span>;
    }
    default: return <span className="mini-art"><ProjectArt name={p.name}/></span>;
  }
}
