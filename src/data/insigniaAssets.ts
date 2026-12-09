import type { Force, ForceId, Grade, GrattonArm, InsigniaVariant } from '../types.ts';

// Auto-discovers the real Wikimedia-sourced insignia SVGs downloaded into src/assets.
// Falls back gracefully: any grade without a matching file simply won't appear in these maps.
// An épaulette without a file is drawn as a stylized placeholder by Insignia.tsx; a missing gratton
// is drawn as an empty square (see GRATTON_BACKGROUNDS).
const regular = import.meta.glob('../assets/insignia/*/*.svg', {
  eager: true,
  query: '?url',
  import: 'default',
}) as Record<string, string>;
const gratton = import.meta.glob('../assets/insignia-gratton/*/*.svg', {
  eager: true,
  query: '?url',
  import: 'default',
}) as Record<string, string>;
const grattonBlanches = import.meta.glob('../assets/insignia-gratton-blanches/*/*.svg', {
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
// Grattons haute visibilité, variante « armes jaunes » (galons or), cohérente avec les épaulettes.
export const GRATTON_INSIGNIA = indexByGradeId(gratton);
// Variante « armes blanches » (galons argent), seulement pour les grades où elle diffère.
export const GRATTON_BLANCHES_INSIGNIA = indexByGradeId(grattonBlanches);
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

export const INSIGNIA_VARIANTS: InsigniaVariant[] = ['epaulette', 'gratton', 'grattonBV'];

export const INSIGNIA_VARIANT_LABELS: Record<InsigniaVariant, string> = {
  epaulette: 'Épaulette',
  gratton: 'Gratton',
  grattonBV: 'Gratton basse visibilité',
};

export const GRATTON_ARM_LABELS: Record<GrattonArm, string> = {
  jaunes: 'Armes jaunes',
  blanches: 'Armes blanches',
};

// Métal des galons et armes qui le portent, d'après Wikipédia (« Grades de l'Armée de terre
// française », note de la section Sous-officiers ; source dans CREDITS.md).
export const GRATTON_ARM_METALS: Record<GrattonArm, { metal: string; armes: string }> = {
  jaunes: { metal: 'Or', armes: 'infanterie, artillerie, génie, transmissions, ALAT, spahis' },
  blanches: { metal: 'Argent', armes: 'cavalerie, train, matériel, anciennes armes montées, chasseurs' },
};

// Le métal des galons varie selon l'arme pour les grades qui ont une version armes blanches.
export function hasArmMetals(grade: Grade): boolean {
  return Boolean(GRATTON_BLANCHES_INSIGNIA[grade.id]);
}

export function isGratton(variant: InsigniaVariant): boolean {
  return variant !== 'epaulette';
}

export function getInsigniaAsset(
  gradeId: string,
  variant: InsigniaVariant,
  arm: GrattonArm = 'jaunes'
): string | undefined {
  if (variant === 'grattonBV') return LOWVIS_INSIGNIA[gradeId];
  if (variant === 'gratton') return arm === 'blanches' ? GRATTON_BLANCHES_INSIGNIA[gradeId] : GRATTON_INSIGNIA[gradeId];
  return REGULAR_INSIGNIA[gradeId];
}

// Une épaulette peut toujours être dessinée (rendu stylisé de secours) ; un gratton seulement si
// son fichier existe. Sert à exclure du Test les grades sans gratton.
export function hasInsignia(grade: Grade, variant: InsigniaVariant): boolean {
  return !isGratton(variant) || getInsigniaAsset(grade.id, variant) !== undefined;
}

// Visuels proposables pour une armée : un type de gratton n'est proposé que si au moins un grade de
// l'armée en a un (sinon l'armée n'aurait que des carrés vides).
export function getAvailableVariants(grades: Grade[]): InsigniaVariant[] {
  return INSIGNIA_VARIANTS.filter((v) => grades.some((g) => hasInsignia(g, v)));
}

interface GrattonBackground {
  default: string;
  officierGeneral?: string;
}

// Fond du carré vide affiché à la place d'un gratton manquant : couleur de fond des autres
// grattons de la même série (CREDITS.md). Les grattons de généraux ont leur propre fond.
const GRATTON_BACKGROUNDS: Partial<Record<ForceId, Partial<Record<InsigniaVariant, GrattonBackground>>>> = {
  terre: {
    gratton: { default: '#2b3d14', officierGeneral: '#232222' },
    grattonBV: { default: '#9b8856' },
  },
};

export function getEmptyGrattonColor(force: Force, grade: Grade, variant: InsigniaVariant): string {
  const bg = GRATTON_BACKGROUNDS[force.id]?.[variant];
  if (!bg) return force.strapColor;
  return (grade.category === 'officierGeneral' && bg.officierGeneral) || bg.default;
}
