import type { Lang } from '../data/site';
import { fr, type Dict } from './fr';
import { en } from './en';

export const dict = (lang: Lang): Dict => (lang === 'en' ? en : fr);
export type { Dict };
