import { FORCE_LOGOS } from '../data/insigniaAssets.ts';
import type { ForceId } from '../types.ts';

interface ForceLogoProps {
  forceId: ForceId;
  size?: number;
  alt?: string;
}

// Logo officiel de la force (libre de droits, sourcé sur Wikimedia Commons).
export default function ForceLogo({ forceId, size = 34, alt = '' }: ForceLogoProps) {
  const src = FORCE_LOGOS[forceId];
  if (!src) return null;
  return <img src={src} alt={alt} style={{ width: size, height: size, objectFit: 'contain' }} />;
}
