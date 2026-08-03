import type { CSSProperties } from 'react';
import { Link } from 'react-router-dom';
import { FORCES } from '../data/forces.ts';
import ForceLogo from '../components/ForceLogo.tsx';
import './Home.css';

export default function Home() {
  return (
    <div className="home">
      <h1>Grades &amp; Insignes de l'armée française</h1>
      <p className="lede">
        Apprends les grades, insignes et appellations de l'Armée de Terre, de l'Armée de l'Air
        et de l'Espace, de la Marine nationale et de la Gendarmerie nationale — puis teste tes
        connaissances en jeu.
      </p>
      <div className="force-grid">
        {FORCES.map((force) => (
          <Link
            key={force.id}
            to={`/force/${force.id}`}
            className="force-card"
            style={{ '--force-color': force.color, '--force-accent': force.accent } as CSSProperties}
          >
            <div className="force-card-icon">
              <ForceLogo forceId={force.id} size={38} alt={`Logo ${force.name}`} />
            </div>
            <h2>{force.name}</h2>
            <span className="force-card-cta">Découvrir →</span>
          </Link>
        ))}
      </div>
    </div>
  );
}
