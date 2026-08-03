import type { CSSProperties } from 'react';
import { Link, matchPath, useLocation } from 'react-router-dom';
import { FORCES } from '../data/forces.ts';
import ForceLogo from './ForceLogo.tsx';
import './ForceMenu.css';

// Accès rapide aux 4 armées depuis n'importe quelle page : mène toujours au
// choix du mode (/force/:id) de l'armée cliquée, quelle que soit la page de départ.
export default function ForceMenu() {
  const location = useLocation();
  const match = matchPath('/force/:forceId/*', location.pathname);
  const activeForceId = match?.params.forceId;

  return (
    <nav className="force-menu" aria-label="Accès rapide aux armées">
      {FORCES.map((force) => (
        <Link
          key={force.id}
          to={`/force/${force.id}`}
          className={`force-menu-item ${force.id === activeForceId ? 'active' : ''}`}
          style={{ '--force-accent': force.accent } as CSSProperties}
          title={force.name}
        >
          <ForceLogo forceId={force.id} size={26} alt={`Logo ${force.name}`} />
        </Link>
      ))}
    </nav>
  );
}
