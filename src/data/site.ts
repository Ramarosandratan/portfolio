export const site = {
  name: 'Rinasoa Ramarosandratana',
  email: 'ramarosandratana2019@gmail.com',
  linkedin: 'https://www.linkedin.com/in/rinasoa-mampionona-ramarosandratana/',
  github: 'https://github.com/Ramarosandratan',
  whatsapp: 'https://wa.me/261341592473',
  cv: 'CV_RAMAROSANDRATANA_FullStack.pdf',
  cvEn: 'CV_RAMAROSANDRATANA_FullStack_EN.pdf',
  cvPaper: 'CV_RAMAROSANDRATANA_FullStack_Papier.pdf',
  cvPaperEn: 'CV_RAMAROSANDRATANA_FullStack_Paper_EN.pdf',
  phone: '+261 34 15 924 73',
  url: 'https://ramarosandratan.github.io/portfolio/',
} as const;

export type Lang = 'fr' | 'en';

/** Adresse interne : tient compte du dossier /portfolio et de la langue. */
export function href(path: string, lang: Lang = 'fr'): string {
  const base = import.meta.env.BASE_URL.replace(/\/$/, '');
  const prefix = lang === 'en' ? '/en' : '';
  const clean = path === '/' ? '/' : `/${path.replace(/^\/|\/$/g, '')}/`;
  return `${base}${prefix}${clean}`;
}

/** Fichier du CV dans la langue voulue. */
export function cvFile(lang: Lang = 'fr'): string {
  return lang === 'en' ? site.cvEn : site.cv;
}

/** Fichier de public/ (CV, images). */
export function asset(file: string): string {
  return `${import.meta.env.BASE_URL.replace(/\/$/, '')}/${file}`;
}
