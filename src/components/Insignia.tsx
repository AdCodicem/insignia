import './Insignia.css';
import { REGULAR_INSIGNIA, LOWVIS_INSIGNIA, ROTATE_90_GRADE_IDS } from '../data/insigniaAssets.ts';
import type { Force, Grade, InsigniaColor } from '../types.ts';

const GOLD = '#d4af37';
const SILVER = '#d8dbe0';

function colorFor(name: InsigniaColor): string {
  return name === 'gold' ? GOLD : name === 'silver' ? SILVER : name;
}

// Étoile à 5 branches centrée sur (cx, cy), de "rayon" r.
function starPoints(cx: number, cy: number, r: number): string {
  const points: string[] = [];
  const inner = r * 0.42;
  for (let i = 0; i < 10; i++) {
    const radius = i % 2 === 0 ? r : inner;
    const angle = (Math.PI / 5) * i - Math.PI / 2;
    points.push(`${cx + radius * Math.cos(angle)},${cy + radius * Math.sin(angle)}`);
  }
  return points.join(' ');
}

interface ChevronsProps {
  count: number;
  color: InsigniaColor;
}

function Chevrons({ count, color }: ChevronsProps) {
  if (count <= 0) return null;
  const items = [];
  const startY = 128;
  const step = 16;
  for (let i = 0; i < count; i++) {
    const y = startY - i * step;
    items.push(
      <polyline
        key={i}
        points={`28,${y} 60,${y - 14} 92,${y}`}
        fill="none"
        stroke={colorFor(color)}
        strokeWidth="7"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    );
  }
  return <g>{items}</g>;
}

interface BarsProps {
  count: number;
  color: InsigniaColor;
  extra?: number;
  wide?: boolean;
}

function Bars({ count, color, extra, wide }: BarsProps) {
  const items = [];
  const startY = 40;
  const step = wide ? 0 : 16;
  const barCount = wide ? 1 : count;
  for (let i = 0; i < barCount; i++) {
    const y = startY + i * step;
    items.push(
      <rect
        key={`bar-${i}`}
        x="26"
        y={y}
        width="68"
        height={wide ? 20 : 9}
        rx="3"
        fill={colorFor(color)}
      />
    );
  }
  if (extra) {
    const loY = startY + barCount * step + (wide ? 30 : 14);
    for (let i = 0; i < extra; i++) {
      const cx = 60 + (i - (extra - 1) / 2) * 22;
      items.push(
        <rect
          key={`extra-${i}`}
          x={cx - 7}
          y={loY - 7}
          width="14"
          height="14"
          rx="2"
          fill={colorFor('silver')}
          stroke="#8a8f99"
          strokeWidth="1"
          transform={`rotate(45 ${cx} ${loY})`}
        />
      );
    }
  }
  return <g>{items}</g>;
}

interface StarsProps {
  count: number;
  color: InsigniaColor;
}

function Stars({ count, color }: StarsProps) {
  const items = [];
  const perRow = count <= 3 ? count : Math.ceil(count / 2);
  const rows = count <= 3 ? 1 : 2;
  let idx = 0;
  for (let row = 0; row < rows; row++) {
    const remaining = count - idx;
    const inRow = row === rows - 1 ? remaining : perRow;
    const y = rows === 1 ? 85 : 65 + row * 45;
    for (let i = 0; i < inRow; i++) {
      const cx = 60 + (i - (inRow - 1) / 2) * 28;
      items.push(<polygon key={idx} points={starPoints(cx, y, 14)} fill={colorFor(color)} />);
      idx++;
    }
  }
  return <g>{items}</g>;
}

interface StylizedInsigniaProps {
  grade: Grade;
  force: Force;
  size: number;
}

// Rendu de secours : reconstitution stylisée (non officielle) de l'insigne, utilisée
// uniquement quand aucune image réelle libre de droits n'a été trouvée pour ce grade.
function StylizedInsignia({ grade, force, size }: StylizedInsigniaProps) {
  const { symbol, color, count, extra, wide } = grade.insignia;
  return (
    <svg viewBox="0 0 120 170" width={size} height={size * (170 / 120)}>
      <path
        d="M20,160 L20,45 C20,45 20,20 60,12 C100,20 100,45 100,45 L100,160 C100,166 94,170 88,170 L32,170 C26,170 20,166 20,160 Z"
        fill={force.strapColor}
        stroke="rgba(255,255,255,0.15)"
        strokeWidth="1.5"
      />
      {symbol === 'chevron' && <Chevrons count={count} color={color} />}
      {symbol === 'bar' && <Bars count={count} color={color} extra={extra} wide={wide} />}
      {symbol === 'star' && <Stars count={count} color={color} />}
    </svg>
  );
}

interface InsigniaProps {
  grade: Grade;
  force: Force;
  size?: number;
  showLabel?: boolean;
  lowVis?: boolean;
}

/**
 * Insigne de grade : utilise l'image réelle (SVG libre de droits, sourcée sur Wikimedia
 * Commons) quand elle est disponible pour ce grade, sinon retombe sur une reconstitution
 * stylisée maison. Passer lowVis pour afficher la variante basse visibilité quand elle existe
 * (sinon, retombe silencieusement sur l'insigne standard).
 */
export default function Insignia({ grade, force, size = 120, showLabel = false, lowVis = false }: InsigniaProps) {
  const width = size;
  const height = size * (170 / 120);
  const assetUrl = (lowVis && LOWVIS_INSIGNIA[grade.id]) || REGULAR_INSIGNIA[grade.id];
  const needsRotation = ROTATE_90_GRADE_IDS.has(grade.id);

  return (
    <div className="insignia" style={{ width: size }}>
      <div className="insignia-frame" style={{ width, height }}>
        {assetUrl ? (
          needsRotation ? (
            <div className="insignia-rotate" style={{ width: height, height: width }}>
              <img src={assetUrl} alt={grade.designation} />
            </div>
          ) : (
            <img src={assetUrl} alt={grade.designation} className="insignia-img" />
          )
        ) : (
          <StylizedInsignia grade={grade} force={force} size={size} />
        )}
      </div>
      {showLabel && <div className="insignia-label">{grade.designation}</div>}
    </div>
  );
}
