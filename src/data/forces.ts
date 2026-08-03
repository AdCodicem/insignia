// Métadonnées des armées / corps d'armée couverts par le jeu.
// Les couleurs servent aux fonds d'insigne (épaulette) et à l'identité visuelle de chaque force.
import type { Force } from '../types.ts';

export const FORCES: Force[] = [
  {
    id: 'terre',
    name: "Armée de Terre",
    short: 'Terre',
    color: '#2f3b26',
    accent: '#c9a24b',
    strapColor: '#39432c',
    barColor: '#d4af37',
    icon: 'sword',
  },
  {
    id: 'air',
    name: "Armée de l'Air et de l'Espace",
    short: 'Air et Espace',
    color: '#1b3a5c',
    accent: '#d4af37',
    strapColor: '#1f4468',
    barColor: '#d4af37',
    icon: 'wing',
  },
  {
    id: 'marine',
    name: 'Marine nationale',
    short: 'Marine',
    color: '#0b2340',
    accent: '#d4af37',
    strapColor: '#0f2c4d',
    barColor: '#d4af37',
    icon: 'anchor',
  },
  {
    id: 'gendarmerie',
    name: 'Gendarmerie nationale',
    short: 'Gendarmerie',
    color: '#0e1f4b',
    accent: '#c0c5cc',
    strapColor: '#132658',
    barColor: '#d4af37',
    icon: 'grenade',
  },
];

export function getForce(id: string | undefined): Force | undefined {
  return FORCES.find((f) => f.id === id);
}
