// Stylized SVG map of Al Sharqiyah (Eastern Province), Saudi Arabia
// Showing approximate positions of 10 municipalities on Gulf coast

import { MUNICIPALITIES, SEVERITY_COLORS, Municipality } from '../data/municipalities';

interface SharqiyahMapProps {
  onMunicipalityClick?: (m: Municipality) => void;
  selectedId?: string;
  compact?: boolean;
}

// Approximate pixel positions for each municipality in a 600x500 viewbox
const POSITIONS: Record<string, { x: number; y: number }> = {
  'khafji':      { x: 200, y: 45 },
  'hafr-batin':  { x: 85, y: 155 },
  'jubail':      { x: 235, y: 165 },
  'ras-tanura':  { x: 280, y: 200 },
  'qatif':       { x: 265, y: 230 },
  'dhahran':     { x: 258, y: 255 },
  'dammam':      { x: 250, y: 275 },
  'khobar':      { x: 270, y: 290 },
  'abqaiq':      { x: 195, y: 320 },
  'al-ahsa':     { x: 155, y: 370 },
};

const GULF_WATER_POINTS = "310,0 380,30 420,80 410,140 390,180 380,220 370,250 365,290 360,340 355,400 340,460 300,500 600,500 600,0";
const LAND_BORDER = "0,0 600,0 310,0 380,30 420,80 410,140 390,180 380,220 370,250 365,290 360,340 355,400 340,460 300,500 0,500 0,0";

export function SharqiyahMap({ onMunicipalityClick, selectedId, compact }: SharqiyahMapProps) {
  const vH = compact ? 320 : 480;
  const vW = 560;

  return (
    <div className="w-full h-full relative">
      <svg viewBox={`0 0 ${vW} ${vH}`} className="w-full h-full" style={{ fontFamily: 'Cairo, sans-serif' }}>
        <defs>
          <radialGradient id="gulfGrad" cx="70%" cy="30%" r="70%">
            <stop offset="0%" stopColor="#0A3A5E" />
            <stop offset="100%" stopColor="#05202E" />
          </radialGradient>
          <radialGradient id="landGrad" cx="30%" cy="50%" r="80%">
            <stop offset="0%" stopColor="#1A2E1E" />
            <stop offset="100%" stopColor="#0D2415" />
          </radialGradient>
          <filter id="glowFilter">
            <feGaussianBlur stdDeviation="3" result="coloredBlur" />
            <feMerge><feMergeNode in="coloredBlur" /><feMergeNode in="SourceGraphic" /></feMerge>
          </filter>
        </defs>

        {/* Background */}
        <rect width={vW} height={vH} fill="#071A1C" />

        {/* Land */}
        <polygon points={LAND_BORDER} fill="url(#landGrad)" />

        {/* Gulf water */}
        <polygon points={GULF_WATER_POINTS} fill="url(#gulfGrad)" opacity="0.9" />

        {/* Gulf label */}
        <text x={420} y={200} fill="#1A5A8E" fontSize="11" opacity="0.7" textAnchor="middle" fontStyle="italic">Arabian Gulf</text>
        <text x={420} y={215} fill="#1A5A8E" fontSize="9" opacity="0.5" textAnchor="middle" fontStyle="italic">الخليج العربي</text>

        {/* Grid lines */}
        {[0, 1, 2, 3, 4, 5].map(i => (
          <line key={`h${i}`} x1={0} y1={i * 80} x2={vW} y2={i * 80} stroke="#1A4A4D" strokeWidth="0.5" strokeDasharray="4,6" opacity="0.4" />
        ))}
        {[0, 1, 2, 3, 4, 5, 6].map(i => (
          <line key={`v${i}`} x1={i * 80} y1={0} x2={i * 80} y2={vH} stroke="#1A4A4D" strokeWidth="0.5" strokeDasharray="4,6" opacity="0.4" />
        ))}

        {/* Saudi-Kuwait border marker */}
        <line x1={190} y1={0} x2={210} y2={50} stroke="#2A5A5D" strokeWidth="1" strokeDasharray="6,4" />
        <text x={120} y={25} fill="#3A7A7D" fontSize="8" opacity="0.7">↑ Kuwait Border</text>

        {/* Wadi lines */}
        <path d="M 80,150 Q 120,180 160,200 Q 200,220 230,250" stroke="#1A4A6E" strokeWidth="1.5" fill="none" opacity="0.5" strokeDasharray="3,3" />
        <path d="M 60,280 Q 110,300 160,310 Q 200,315 230,320" stroke="#1A4A6E" strokeWidth="1.5" fill="none" opacity="0.5" strokeDasharray="3,3" />
        <text x={90} y={275} fill="#1A4A6E" fontSize="8" opacity="0.6" transform="rotate(-5,90,275)">Wadi Al Batin</text>

        {/* Municipalities */}
        {MUNICIPALITIES.map(mun => {
          const pos = POSITIONS[mun.id];
          if (!pos) return null;
          const adjustedY = compact ? pos.y * (vH / 480) : pos.y;
          const color = SEVERITY_COLORS[mun.severity];
          const isSelected = selectedId === mun.id;
          const radius = isSelected ? 8 : mun.population > 500000 ? 7 : mun.population > 200000 ? 6 : 5;

          return (
            <g key={mun.id} style={{ cursor: onMunicipalityClick ? 'pointer' : 'default' }}
              onClick={() => onMunicipalityClick?.(mun)}>
              {/* Pulse ring for high/very-high severity */}
              {(mun.severity === 'high' || mun.severity === 'very-high') && (
                <circle cx={pos.x} cy={adjustedY} r={radius + 6} fill={color} opacity="0.15">
                  <animate attributeName="r" from={radius + 4} to={radius + 12} dur="2s" repeatCount="indefinite" />
                  <animate attributeName="opacity" from="0.25" to="0" dur="2s" repeatCount="indefinite" />
                </circle>
              )}

              {/* Selection ring */}
              {isSelected && (
                <circle cx={pos.x} cy={adjustedY} r={radius + 4} fill="none" stroke="#00E5AA" strokeWidth="2" opacity="0.8" />
              )}

              {/* Main dot */}
              <circle cx={pos.x} cy={adjustedY} r={radius} fill={color} stroke="#0A2E31" strokeWidth="1.5" filter="url(#glowFilter)" opacity="0.9" />

              {/* Inner dot */}
              <circle cx={pos.x} cy={adjustedY} r={radius * 0.4} fill="rgba(255,255,255,0.5)" />

              {/* Label */}
              {!compact && (
                <text x={pos.x + radius + 5} y={adjustedY + 4} fill="#C8EAEB" fontSize="9.5" fontWeight="500">
                  {mun.nameEn}
                </text>
              )}
              {!compact && (
                <text x={pos.x + radius + 5} y={adjustedY + 15} fill="#5A9A9D" fontSize="8">
                  {mun.nameAr}
                </text>
              )}
            </g>
          );
        })}

        {/* Compass */}
        <g transform={`translate(${vW - 40}, 35)`}>
          <circle r={18} fill="#0D3B3E" stroke="#1A6B6E" strokeWidth="1" />
          <text y={-6} textAnchor="middle" fill="#8CCACC" fontSize="9" fontWeight="bold">N</text>
          <text y={14} textAnchor="middle" fill="#4A7A7D" fontSize="7">S</text>
          <text x={12} y={4} textAnchor="middle" fill="#4A7A7D" fontSize="7">E</text>
          <text x={-12} y={4} textAnchor="middle" fill="#4A7A7D" fontSize="7">W</text>
          <line y1={-12} y2={12} stroke="#8CCACC" strokeWidth="1" opacity="0.5" />
          <line x1={-12} x2={12} stroke="#8CCACC" strokeWidth="1" opacity="0.5" />
        </g>

        {/* Scale bar */}
        <g transform={`translate(20, ${vH - 25})`}>
          <line x1={0} y1={0} x2={60} y2={0} stroke="#4A7A7D" strokeWidth="1.5" />
          <line x1={0} y1={-4} x2={0} y2={4} stroke="#4A7A7D" strokeWidth="1.5" />
          <line x1={60} y1={-4} x2={60} y2={4} stroke="#4A7A7D" strokeWidth="1.5" />
          <text x={30} y={-6} textAnchor="middle" fill="#4A7A7D" fontSize="8">100 km</text>
        </g>

        {/* Legend */}
        {!compact && (
          <g transform="translate(20, 20)">
            <rect width={90} height={82} rx={4} fill="#071A1C" opacity="0.8" stroke="#1A4A4D" strokeWidth="0.5" />
            {[
              { label: 'Very High', color: '#7F1D1D' },
              { label: 'High', color: '#EF4444' },
              { label: 'Medium', color: '#EAB308' },
              { label: 'Low', color: '#22C55E' },
              { label: 'No Impact', color: '#6B7280' },
            ].map((item, i) => (
              <g key={item.label} transform={`translate(6, ${10 + i * 14})`}>
                <circle cx={5} cy={3} r={4} fill={item.color} />
                <text x={13} y={7} fill="#8CCACC" fontSize="8">{item.label}</text>
              </g>
            ))}
          </g>
        )}
      </svg>
    </div>
  );
}
