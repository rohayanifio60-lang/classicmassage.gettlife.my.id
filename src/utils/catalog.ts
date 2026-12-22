import {
  PLAY_STORE_URL,
  type JakartaZone,
  type NewsArticle,
  type TreatmentCategory,
  type TreatmentItem,
} from '../data/spaData';

export function formatRupiah(amount: number): string {
  const safeAmount = Math.max(0, Math.round(amount));
  const formatted = safeAmount
    .toString()
    .replace(/\B(?=(\d{3})+(?!\d))/g, '.');
  return `Rp ${formatted}`;
}

export function filterTreatments(
  items: TreatmentItem[],
  category: TreatmentCategory,
): TreatmentItem[] {
  if (category === 'Semua') {
    return items;
  }
  return items.filter((item) => item.category === category);
}

export function getSelectedZone(
  zones: JakartaZone[],
  zoneId: string,
): JakartaZone {
  return zones.find((zone) => zone.id === zoneId) ?? zones[0];
}

export function splitFeaturedArticle(articles: NewsArticle[]): {
  featured: NewsArticle | null;
  secondary: NewsArticle[];
} {
  if (articles.length === 0) {
    return { featured: null, secondary: [] };
  }
  const featured = articles.find((article) => article.featured) ?? articles[0];
  const secondary = articles.filter((article) => article.id !== featured.id);
  return { featured, secondary };
}

export function isPlayStoreBacklink(url: string): boolean {
  return url === PLAY_STORE_URL;
}

export function validateAllBacklinks(urls: string[]): {
  valid: boolean;
  invalidUrls: string[];
} {
  const invalidUrls = urls.filter((url) => !isPlayStoreBacklink(url));
  return {
    valid: invalidUrls.length === 0,
    invalidUrls,
  };
}
