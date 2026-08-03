import type { CSSProperties } from 'react';
import { Link, useParams } from 'react-router-dom';
import { getForce } from '../data/forces.ts';
import { getGrades } from '../data/grades/index.ts';
import ForceLogo from '../components/ForceLogo.tsx';
import './ModeSelect.css';

export default function ModeSelect() {
  const { forceId } = useParams();
  const force = getForce(forceId);
  const grades = getGrades(forceId);

  if (!force) return null;

  return (
    <div className="mode-select">
      <div
        className="mode-header"
        style={{ '--force-color': force.color, '--force-accent': force.accent } as CSSProperties}
      >
        <div className="mode-header-icon">
          <ForceLogo forceId={force.id} size={46} alt={`Logo ${force.name}`} />
        </div>
        <div>
          <h1>{force.name}</h1>
          <p>{grades.length} grades, du plus jeune au plus élevé.</p>
        </div>
      </div>

      <div className="mode-grid">
        <Link to={`/force/${force.id}/apprendre`} className="mode-card">
          <span className="pill">Apprentissage</span>
          <h2>Apprendre les grades</h2>
          <p>Parcours tous les grades avec leur insigne, désignation, appellation et niveau de commandement habituel.</p>
          <span className="mode-card-cta">Commencer →</span>
        </Link>
        <Link to={`/force/${force.id}/test`} className="mode-card">
          <span className="pill">Test</span>
          <h2>Tester mes connaissances</h2>
          <p>Choisis ta difficulté et le type de question, puis mets tes connaissances à l'épreuve.</p>
          <span className="mode-card-cta">Commencer →</span>
        </Link>
      </div>
    </div>
  );
}
