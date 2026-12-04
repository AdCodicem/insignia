import { INSIGNIA_VARIANT_LABELS } from '../data/insigniaAssets.ts';
import type { InsigniaVariant } from '../types.ts';
import './InsigniaVariantPicker.css';

interface InsigniaVariantPickerProps {
  variants: InsigniaVariant[];
  value: InsigniaVariant;
  onChange: (variant: InsigniaVariant) => void;
}

// Sélecteur Épaulette / Gratton / Gratton basse visibilité. Masqué quand l'armée n'a qu'un seul
// visuel disponible (aucun gratton trouvé).
export default function InsigniaVariantPicker({ variants, value, onChange }: InsigniaVariantPickerProps) {
  if (variants.length < 2) return null;
  return (
    <div className="variant-picker" role="radiogroup" aria-label="Visuel des insignes">
      {variants.map((v) => (
        <button
          key={v}
          type="button"
          role="radio"
          aria-checked={value === v}
          className={`variant-picker-btn ${value === v ? 'selected' : ''}`}
          onClick={() => onChange(v)}
        >
          {INSIGNIA_VARIANT_LABELS[v]}
        </button>
      ))}
    </div>
  );
}
