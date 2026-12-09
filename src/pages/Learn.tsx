import { useMemo, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { getForce } from '../data/forces.ts';
import { getGrades, CATEGORY_LABELS } from '../data/grades/index.ts';
import Insignia from '../components/Insignia.tsx';
import InsigniaVariantPicker from '../components/InsigniaVariantPicker.tsx';
import { GRATTON_ARM_LABELS, GRATTON_ARM_METALS, getAvailableVariants, hasArmMetals } from '../data/insigniaAssets.ts';
import type { Grade, GradeCategory, GrattonArm, InsigniaVariant } from '../types.ts';
import './Learn.css';

type IndexedGrade = Grade & { i: number };

export default function Learn() {
  const { forceId } = useParams();
  const force = getForce(forceId);
  const grades = getGrades(forceId);
  const [index, setIndex] = useState(0);
  const [variantChoice, setVariantChoice] = useState<InsigniaVariant>('epaulette');

  const availableVariants = useMemo(() => getAvailableVariants(grades), [grades]);
  const variant = availableVariants.includes(variantChoice) ? variantChoice : 'epaulette';

  const grouped = useMemo(() => {
    const map = new Map<GradeCategory, IndexedGrade[]>();
    grades.forEach((g, i) => {
      if (!map.has(g.category)) map.set(g.category, []);
      map.get(g.category)!.push({ ...g, i });
    });
    return map;
  }, [grades]);

  const grade = grades[index];
  const titledVariants = grade.abbreviation?.variants?.filter((v) => v.title) ?? [];
  // Gratton haute visibilité : les deux variantes d'arme quand elles diffèrent pour ce grade.
  const arms: GrattonArm[] = variant === 'gratton' && hasArmMetals(grade) ? ['jaunes', 'blanches'] : [];

  if (!force) return null;

  return (
    <div className="learn">
      <div className="learn-heading">
        <h1>Apprendre : {force.short}</h1>
        <InsigniaVariantPicker variants={availableVariants} value={variant} onChange={setVariantChoice} />
      </div>

      <div className="learn-layout">
        <nav className="grade-nav" aria-label="Liste des grades">
          {[...grouped.entries()].map(([cat, items]) => (
            <div key={cat} className="grade-nav-group">
              <h3>{CATEGORY_LABELS[cat]}</h3>
              <ul>
                {items.map((g) => (
                  <li key={g.id}>
                    <button
                      type="button"
                      className={g.i === index ? 'active' : ''}
                      onClick={() => setIndex(g.i)}
                    >
                      {g.designation}
                    </button>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </nav>

        <section className="grade-detail card">
          <span className="pill">{CATEGORY_LABELS[grade.category]}</span>
          <div className="grade-detail-body">
            {arms.length > 0 ? (
              <div className="grade-insignia-arms">
                {arms.map((arm) => (
                  <figure key={arm} className="grade-insignia-arm">
                    <Insignia grade={grade} force={force} size={110} variant={variant} arm={arm} />
                    <figcaption>
                      {GRATTON_ARM_LABELS[arm]}
                      <span className="grade-insignia-metal">{GRATTON_ARM_METALS[arm].metal}</span>
                    </figcaption>
                  </figure>
                ))}
              </div>
            ) : (
              <Insignia grade={grade} force={force} size={130} variant={variant} />
            )}
            <div className="grade-detail-text">
              <h2>{grade.designation}</h2>
              <dl>
                {grade.abbreviation && (
                  <div>
                    <dt>Abréviation</dt>
                    <dd className="grade-abbr">{grade.abbreviation.principal}</dd>
                  </div>
                )}
                {titledVariants.length > 0 && (
                  <div>
                    <dt>Selon l'arme ou le corps</dt>
                    <dd>
                      <ul>
                        {titledVariants.map((v) => (
                          <li key={v.abbr}>
                            {v.title} (<span className="grade-abbr">{v.abbr}</span>)
                            {v.context && <span className="grade-variant-context"> : {v.context}</span>}
                          </li>
                        ))}
                      </ul>
                    </dd>
                  </div>
                )}
                <div>
                  <dt>On l'appelle</dt>
                  <dd>« {grade.appellation} »</dd>
                </div>
                <div>
                  <dt>Commandement habituel</dt>
                  <dd>{grade.commandement}</dd>
                </div>
                {hasArmMetals(grade) && (
                  <div>
                    <dt>Couleur des galons selon l'arme</dt>
                    <dd>
                      <ul>
                        {(['jaunes', 'blanches'] as const).map((arm) => (
                          <li key={arm}>
                            {GRATTON_ARM_METALS[arm].metal}
                            <span className="grade-variant-context"> : {GRATTON_ARM_METALS[arm].armes}</span>
                          </li>
                        ))}
                      </ul>
                    </dd>
                  </div>
                )}
              </dl>
            </div>
          </div>

          <div className="grade-detail-nav">
            <button type="button" className="btn" disabled={index === 0} onClick={() => setIndex((i) => i - 1)}>
              ← Précédent
            </button>
            <span className="grade-detail-counter">{index + 1} / {grades.length}</span>
            <button
              type="button"
              className="btn"
              disabled={index === grades.length - 1}
              onClick={() => setIndex((i) => i + 1)}
            >
              Suivant →
            </button>
          </div>
        </section>
      </div>

      <div className="learn-footer">
        <Link to={`/force/${force.id}/test`} className="btn btn-primary">
          Passer au test →
        </Link>
      </div>
    </div>
  );
}
