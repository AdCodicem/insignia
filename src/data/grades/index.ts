import { TERRE } from './terre.ts';
import { AIR } from './air.ts';
import { MARINE } from './marine.ts';
import { GENDARMERIE } from './gendarmerie.ts';
import type { ForceId, Grade, GradeCategory } from '../../types.ts';

export const GRADES_BY_FORCE: Record<ForceId, Grade[]> = {
  terre: TERRE,
  air: AIR,
  marine: MARINE,
  gendarmerie: GENDARMERIE,
};

export function getGrades(forceId: string | undefined): Grade[] {
  if (forceId && forceId in GRADES_BY_FORCE) {
    return GRADES_BY_FORCE[forceId as ForceId];
  }
  return [];
}

export const CATEGORY_LABELS: Record<GradeCategory, string> = {
  rang: 'Militaire du rang',
  sousOfficier: 'Sous-officier',
  officier: 'Officier',
  officierGeneral: 'Officier général',
};
