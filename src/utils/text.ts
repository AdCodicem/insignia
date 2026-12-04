// Comparaison de textes insensible à la casse et aux accents (« Élève » == « eleve »).

// Sans trim : conserve la longueur caractère par caractère, utile pour repérer une sous-chaîne.
export function fold(str: string): string {
  return str.normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase();
}

export function normalize(str: string): string {
  return fold(str).trim();
}
