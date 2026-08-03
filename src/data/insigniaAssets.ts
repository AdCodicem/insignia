// Auto-discovers the real Wikimedia-sourced insignia SVGs downloaded into src/assets.
// Falls back gracefully: any grade without a matching file simply won't appear in these maps,
// and Insignia.tsx draws a stylized placeholder instead.
const regular = import.meta.glob('../assets/insignia/*/*.svg', {
  eager: true,
  query: '?url',
  import: 'default',
}) as Record<string, string>;
const lowVis = import.meta.glob('../assets/insignia-lowvis/*/*.svg', {
  eager: true,
  query: '?url',
  import: 'default',
}) as Record<string, string>;
const logos = import.meta.glob('../assets/logos/*.svg', {
  eager: true,
  query: '?url',
  import: 'default',
}) as Record<string, string>;

function indexByGradeId(modules: Record<string, string>): Record<string, string> {
  const map: Record<string, string> = {};
  for (const [path, url] of Object.entries(modules)) {
    const id = path.split('/').pop()!.replace('.svg', '');
    map[id] = url;
  }
  return map;
}

export const REGULAR_INSIGNIA = indexByGradeId(regular);
export const LOWVIS_INSIGNIA = indexByGradeId(lowVis);

export const FORCE_LOGOS = indexByGradeId(logos);

// Gendarmerie sous-officier/officier files ("*_gd.svg" source series) are drawn sideways
// (sleeve orientation) on Wikimedia Commons and need a 90° rotation to read as a shoulder board.
export const ROTATE_90_GRADE_IDS = new Set([
  'gendarmerie-gendarme',
  'gendarmerie-gendarme-sous-contrat',
  'gendarmerie-aspirant',
  'gendarmerie-mdl-chef',
  'gendarmerie-adjudant',
  'gendarmerie-adjudant-chef',
  'gendarmerie-major',
  'gendarmerie-sous-lieutenant',
  'gendarmerie-lieutenant',
  'gendarmerie-capitaine',
  'gendarmerie-chef-escadron',
  'gendarmerie-lieutenant-colonel',
  'gendarmerie-colonel',
]);
