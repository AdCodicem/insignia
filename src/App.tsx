import type { ReactNode } from 'react';
import { Routes, Route, Link, useParams, Navigate } from 'react-router-dom';
import Home from './pages/Home.tsx';
import ModeSelect from './pages/ModeSelect.tsx';
import Learn from './pages/Learn.tsx';
import QuizFlow from './pages/QuizFlow.tsx';
import Breadcrumb from './components/Breadcrumb.tsx';
import ForceMenu from './components/ForceMenu.tsx';
import { getForce } from './data/forces.ts';
import './App.css';

function ForceGuard({ children }: { children: ReactNode }) {
  const { forceId } = useParams();
  const force = getForce(forceId);
  if (!force) return <Navigate to="/" replace />;
  return children;
}

export default function App() {
  return (
    <>
      <header className="app-header">
        <div className="app-header-row">
          <Link to="/" className="brand">
            <span className="brand-badge">★</span>
            <span>Grades &amp; Insignes</span>
          </Link>
          <ForceMenu />
        </div>
        <Breadcrumb />
      </header>
      <main className="container">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route
            path="/force/:forceId"
            element={
              <ForceGuard>
                <ModeSelect />
              </ForceGuard>
            }
          />
          <Route
            path="/force/:forceId/apprendre"
            element={
              <ForceGuard>
                <Learn />
              </ForceGuard>
            }
          />
          <Route
            path="/force/:forceId/test"
            element={
              <ForceGuard>
                <QuizFlow />
              </ForceGuard>
            }
          />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </main>
      <footer className="app-footer">
        <p>
          Insignes et logos issus de Wikimedia Commons (CC BY-SA / domaine public) — auteurs :
          Rama, Mangouste35, Bilou, Skjoldbro, Cdjp1, Cheposo, Futurhit12, Dorian crd. Quelques
          grades sans image libre disponible affichent une reconstitution stylisée maison. Grattons
          haute visibilité de l'Armée de Terre redessinés d'après l'infographie officielle « Grades et
          distinctions de l'Armée de terre » (SIRPAT, 2022).
          L'usage de ces symboles officiels peut être soumis à des restrictions indépendantes du
          droit d'auteur (usage pédagogique non commercial ici). Détails : CREDITS.md.
        </p>
      </footer>
    </>
  );
}
