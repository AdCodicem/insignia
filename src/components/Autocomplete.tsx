import type { ChangeEvent, KeyboardEvent, ReactNode } from 'react';
import { useEffect, useId, useLayoutEffect, useMemo, useRef, useState } from 'react';
import { fold, normalize } from '../utils/text.ts';
import './Autocomplete.css';

// Champ de saisie avec liste de suggestions, en remplacement de <datalist> dont le rendu natif
// est peu lisible sur mobile (barre de suggestions iOS tronquée, menu Android masqué par le clavier).
// Implémente le motif ARIA « combobox » (liste filtrée, navigation au clavier, sélection tactile).

const MIN_LIST_HEIGHT = 120;
const MAX_LIST_HEIGHT = 320;
const VIEWPORT_MARGIN = 12;

type Placement = 'below' | 'above';

interface AutocompleteProps {
  value: string;
  onChange: (value: string) => void;
  suggestions: string[];
  disabled?: boolean;
  placeholder?: string;
  className?: string;
}

// Suggestions contenant la saisie : celles qui commencent par la saisie d'abord, puis ordre alphabétique.
function filterSuggestions(suggestions: string[], query: string): string[] {
  const q = normalize(query);
  if (!q) return [];
  const byLabel = (a: string, b: string) => a.localeCompare(b, 'fr');
  const startsWith: string[] = [];
  const contains: string[] = [];
  suggestions.forEach((s) => {
    const folded = fold(s);
    if (folded.startsWith(q)) startsWith.push(s);
    else if (folded.includes(q)) contains.push(s);
  });
  return [...startsWith.sort(byLabel), ...contains.sort(byLabel)];
}

// Met en gras la partie de la suggestion qui correspond à la saisie. fold() conserve la longueur des
// chaînes en forme composée (NFC), les indices trouvés s'appliquent donc au libellé d'origine.
function highlight(label: string, query: string): ReactNode {
  const q = normalize(query);
  const start = fold(label).indexOf(q);
  if (!q || start < 0 || fold(label).length !== label.length) return label;
  return (
    <>
      {label.slice(0, start)}
      <mark>{label.slice(start, start + q.length)}</mark>
      {label.slice(start + q.length)}
    </>
  );
}

export default function Autocomplete({
  value,
  onChange,
  suggestions,
  disabled = false,
  placeholder,
  className = '',
}: AutocompleteProps) {
  const listId = useId();
  const inputRef = useRef<HTMLInputElement>(null);
  const listRef = useRef<HTMLUListElement>(null);
  const [open, setOpen] = useState(false);
  const [activeIndex, setActiveIndex] = useState(-1);
  const [placement, setPlacement] = useState<Placement>('below');
  const [maxHeight, setMaxHeight] = useState(MAX_LIST_HEIGHT);

  const matches = useMemo(() => filterSuggestions(suggestions, value), [suggestions, value]);
  const expanded = open && !disabled && matches.length > 0;

  // Place la liste sous le champ, ou au-dessus quand le clavier virtuel ne laisse pas assez de place
  // en dessous ; la hauteur suit la zone réellement visible (visualViewport exclut le clavier).
  useLayoutEffect(() => {
    if (!expanded) return;
    const viewport = window.visualViewport;
    function updatePosition() {
      const input = inputRef.current;
      if (!input) return;
      const rect = input.getBoundingClientRect();
      const top = viewport ? viewport.offsetTop : 0;
      const bottom = viewport ? viewport.offsetTop + viewport.height : window.innerHeight;
      const spaceBelow = bottom - rect.bottom - VIEWPORT_MARGIN;
      const spaceAbove = rect.top - top - VIEWPORT_MARGIN;
      const next: Placement = spaceBelow < MIN_LIST_HEIGHT && spaceAbove > spaceBelow ? 'above' : 'below';
      const space = next === 'below' ? spaceBelow : spaceAbove;
      setPlacement(next);
      setMaxHeight(Math.max(MIN_LIST_HEIGHT, Math.min(MAX_LIST_HEIGHT, space)));
    }
    updatePosition();
    viewport?.addEventListener('resize', updatePosition);
    viewport?.addEventListener('scroll', updatePosition);
    window.addEventListener('resize', updatePosition);
    window.addEventListener('scroll', updatePosition, { passive: true });
    return () => {
      viewport?.removeEventListener('resize', updatePosition);
      viewport?.removeEventListener('scroll', updatePosition);
      window.removeEventListener('resize', updatePosition);
      window.removeEventListener('scroll', updatePosition);
    };
  }, [expanded]);

  useEffect(() => {
    if (activeIndex < 0) return;
    const option = listRef.current?.children[activeIndex];
    if (option instanceof HTMLElement) option.scrollIntoView({ block: 'nearest' });
  }, [activeIndex]);

  function select(label: string) {
    onChange(label);
    setOpen(false);
    setActiveIndex(-1);
  }

  function handleChange(e: ChangeEvent<HTMLInputElement>) {
    onChange(e.target.value);
    setOpen(true);
    setActiveIndex(-1);
  }

  function handleKeyDown(e: KeyboardEvent<HTMLInputElement>) {
    if (e.key === 'ArrowDown' || e.key === 'ArrowUp') {
      if (matches.length === 0) return;
      e.preventDefault();
      if (!expanded) {
        setOpen(true);
        return;
      }
      if (e.key === 'ArrowDown') setActiveIndex((i) => (i + 1 >= matches.length ? 0 : i + 1));
      else setActiveIndex((i) => (i <= 0 ? matches.length - 1 : i - 1));
    } else if (e.key === 'Enter' && expanded && activeIndex >= 0) {
      // Entrée choisit la suggestion surlignée ; sans suggestion surlignée, le formulaire est soumis.
      e.preventDefault();
      select(matches[activeIndex]);
    } else if (e.key === 'Escape' && expanded) {
      e.preventDefault();
      setOpen(false);
      setActiveIndex(-1);
    }
  }

  return (
    <div className="autocomplete">
      <input
        ref={inputRef}
        type="text"
        role="combobox"
        aria-autocomplete="list"
        aria-expanded={expanded}
        aria-controls={listId}
        aria-activedescendant={expanded && activeIndex >= 0 ? `${listId}-${activeIndex}` : undefined}
        value={value}
        onChange={handleChange}
        onKeyDown={handleKeyDown}
        onFocus={() => setOpen(true)}
        onBlur={() => setOpen(false)}
        placeholder={placeholder}
        disabled={disabled}
        className={className}
        autoComplete="off"
        autoCorrect="off"
        autoCapitalize="off"
        spellCheck={false}
        enterKeyHint="go"
      />
      <ul
        ref={listRef}
        id={listId}
        role="listbox"
        className={`autocomplete-list autocomplete-list-${placement}`}
        style={{ maxHeight }}
        hidden={!expanded}
      >
        {expanded &&
          matches.map((label, i) => (
            <li
              key={label}
              id={`${listId}-${i}`}
              role="option"
              aria-selected={i === activeIndex}
              className={i === activeIndex ? 'active' : ''}
              // Empêche le champ de perdre le focus (et la liste de se fermer) avant le clic.
              onMouseDown={(e) => e.preventDefault()}
              onClick={() => select(label)}
            >
              <span>{highlight(label, value)}</span>
            </li>
          ))}
      </ul>
    </div>
  );
}
