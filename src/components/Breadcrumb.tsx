import { Link, matchPath, useLocation } from 'react-router-dom';
import { getForce } from '../data/forces.ts';
import './Breadcrumb.css';

interface Crumb {
  label: string;
  to?: string;
}

function useBreadcrumbCrumbs(): Crumb[] {
  const location = useLocation();
  const crumbs: Crumb[] = [{ label: 'Accueil', to: '/' }];

  const match = matchPath('/force/:forceId/*', location.pathname);
  if (!match) return crumbs;

  const force = getForce(match.params.forceId);
  if (!force) return crumbs;

  crumbs.push({ label: force.short, to: `/force/${force.id}` });

  const rest = match.params['*'];
  if (rest === 'apprendre') crumbs.push({ label: 'Apprentissage' });
  else if (rest === 'test') crumbs.push({ label: 'Test' });

  return crumbs;
}

// Fil d'Ariane global affiché dans le header. Reste fixe pendant le déroulé du
// test (configuration / jeu / résultats) car ce sont des étapes internes d'une
// seule route (/force/:forceId/test), sans changement d'URL entre elles.
export default function Breadcrumb() {
  const crumbs = useBreadcrumbCrumbs();
  if (crumbs.length < 2) return null;

  return (
    <nav className="breadcrumb" aria-label="Fil d'Ariane">
      <ol>
        {crumbs.map((crumb, i) => {
          const isLast = i === crumbs.length - 1;
          return (
            <li key={i}>
              {crumb.to && !isLast ? (
                <Link to={crumb.to}>{crumb.label}</Link>
              ) : (
                <span aria-current={isLast ? 'page' : undefined}>{crumb.label}</span>
              )}
              {!isLast && (
                <span className="breadcrumb-sep" aria-hidden="true">
                  /
                </span>
              )}
            </li>
          );
        })}
      </ol>
    </nav>
  );
}
