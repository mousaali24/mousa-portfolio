// Loads the editable content (the JSON files in /content that Pages CMS edits).
import site from '../../content/site.json';
import home from '../../content/home.json';

const projectFiles = import.meta.glob('../../content/projects/*.json', { eager: true });

export const LANGS = ['en', 'ar'];

export function getSite() {
  return site;
}

// Returns the language block of an item, falling back to English when the Arabic is empty.
export function pick(item, lang) {
  if (!item) return {};
  const chosen = item[lang];
  if (lang === 'ar' && (!chosen || !chosen.title && !chosen.headline && !(chosen.sections || []).length)) {
    return { ...(item.en || {}), _fallback: true };
  }
  return chosen || item.en || {};
}

export function getHome(lang) {
  return pick(home, lang);
}

export function getProjects() {
  return Object.values(projectFiles)
    .map((m) => m.default || m)
    .filter((p) => p && p.published !== false && p.slug)
    .sort((a, b) => (a.order ?? 99) - (b.order ?? 99));
}

export function getProject(slug) {
  return getProjects().find((p) => p.slug === slug);
}

// Builds a URL in the given language.
export function href(lang, path = '/') {
  const clean = path.startsWith('/') ? path : '/' + path;
  if (/^(https?:|mailto:|tel:|#)/.test(path)) return path;
  return lang === 'ar' ? ('/ar' + (clean === '/' ? '/' : clean)) : clean;
}

// Fixed interface words in both languages.
export const UI = {
  en: {
    projects: 'Projects', experience: 'Experience', contact: 'Contact', allProjects: 'All projects',
    seeAll: 'See all projects', back: 'Back to all projects', switchLabel: 'العربية', switchAria: 'عرض الموقع بالعربية',
    email: 'Email me', resume: 'Download resume', book: 'Book a call', linkedin: 'LinkedIn', skip: 'Skip to content',
    readCase: 'Read the case study', home: 'Home', notFound: 'Page not found', notFoundText: 'This page does not exist. Try the projects list.',
  },
  ar: {
    projects: 'المشاريع', experience: 'الخبرات', contact: 'تواصل', allProjects: 'جميع المشاريع',
    seeAll: 'عرض جميع المشاريع', back: 'العودة إلى جميع المشاريع', switchLabel: 'English', switchAria: 'View the site in English',
    email: 'راسلني', resume: 'تحميل السيرة الذاتية', book: 'احجز مكالمة', linkedin: 'لينكدإن', skip: 'انتقل إلى المحتوى',
    readCase: 'اقرأ دراسة الحالة', home: 'الرئيسية', notFound: 'الصفحة غير موجودة', notFoundText: 'هذه الصفحة غير موجودة. جرّب قائمة المشاريع.',
  },
};
