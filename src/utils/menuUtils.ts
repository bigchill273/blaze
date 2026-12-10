import type { MenuCategoryId, MenuItem } from '../data/blazeMenu';

export type PageRoute = 'home' | 'menu';
export type SortOption = 'featured' | 'price-asc' | 'price-desc' | 'prep-asc';

export interface FilterCriteria {
  category: MenuCategoryId;
  query: string;
  fastingOnly: boolean;
  sort: SortOption;
}

export interface VisitInquiryInput {
  guestName: string;
  phone: string;
  partySize: string;
  preferredTime: string;
  message: string;
}

export interface VisitInquiryValidation {
  valid: boolean;
  errors: Partial<Record<'guestName' | 'phone' | 'partySize' | 'message', string>>;
}

export const HOME_SPECIAL_IDS = [
  'blaze-special-combo',
  'blaze-special-pizza',
  'special-chechebsa',
  'blaze-special-burger',
  'fish-gulash',
  'torta-cake',
] as const;

export function formatBirr(amount: number): string {
  return `Birr ${amount.toLocaleString('en-US', {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  })}`;
}

export function getVariantPrice(item: MenuItem, variantId?: string): number {
  const variant = variantId
    ? item.variants.find((v) => v.id === variantId) ?? item.variants[0]
    : item.variants[0];
  const delta = variant ? variant.priceDelta : 0;
  return Math.max(0, item.basePrice + delta);
}

export function getHomeSpecials(items: MenuItem[]): MenuItem[] {
  const curated = HOME_SPECIAL_IDS.map((id) => items.find((item) => item.id === id)).filter(
    (item): item is MenuItem => Boolean(item)
  );
  if (curated.length >= 6) return curated;

  const fallback = items.filter(
    (item) => item.isFeatured && !curated.some((existing) => existing.id === item.id)
  );
  return [...curated, ...fallback].slice(0, 6);
}

export function filterMenuItems(items: MenuItem[], criteria: FilterCriteria): MenuItem[] {
  const normalizedQuery = criteria.query.trim().toLowerCase();

  const filtered = items.filter((item) => {
    if (criteria.category !== 'all' && item.category !== criteria.category) {
      return false;
    }
    if (criteria.fastingOnly && !item.isFasting) {
      return false;
    }
    if (normalizedQuery.length > 0) {
      const haystack = [
        item.name,
        item.amharic,
        item.description,
        item.categoryLabel,
        item.tag ?? '',
        ...item.variants.map((v) => v.label),
      ]
        .join(' ')
        .toLowerCase();
      if (!haystack.includes(normalizedQuery)) {
        return false;
      }
    }
    return true;
  });

  const sorted = [...filtered];
  if (criteria.sort === 'price-asc') {
    sorted.sort((a, b) => a.basePrice - b.basePrice);
  } else if (criteria.sort === 'price-desc') {
    sorted.sort((a, b) => b.basePrice - a.basePrice);
  } else if (criteria.sort === 'prep-asc') {
    sorted.sort((a, b) => a.prepMinutes - b.prepMinutes);
  } else {
    const specialRank = new Map<string, number>(
      HOME_SPECIAL_IDS.map((id, index) => [id, index])
    );
    sorted.sort((a, b) => {
      const rankA = specialRank.get(a.id);
      const rankB = specialRank.get(b.id);
      if (rankA !== undefined && rankB !== undefined) return rankA - rankB;
      if (rankA !== undefined) return -1;
      if (rankB !== undefined) return 1;
      return Number(Boolean(b.isFeatured)) - Number(Boolean(a.isFeatured));
    });
  }

  return sorted;
}

export function validateVisitInquiry(input: VisitInquiryInput): VisitInquiryValidation {
  const errors: VisitInquiryValidation['errors'] = {};

  if (input.guestName.trim().length < 2) {
    errors.guestName = 'Please enter your name.';
  }

  const phoneDigits = input.phone.replace(/\D/g, '');
  if (phoneDigits.length < 9) {
    errors.phone = 'Enter a valid phone number (e.g. +251 9XX XXX XXX).';
  }

  const guests = Number(input.partySize);
  if (!Number.isFinite(guests) || guests < 1 || guests > 150) {
    errors.partySize = 'Enter a guest count between 1 and 150.';
  }

  if (input.message.trim().length < 6) {
    errors.message = 'Please add a short note about your visit or inquiry.';
  }

  return {
    valid: Object.keys(errors).length === 0,
    errors,
  };
}

export function resolvePageFromPath(pathname: string, baseUrl = '/'): PageRoute {
  const normalizedBase = baseUrl.endsWith('/') ? baseUrl.slice(0, -1) : baseUrl;
  let relative = pathname;
  if (normalizedBase && normalizedBase !== '/' && pathname.startsWith(normalizedBase)) {
    relative = pathname.slice(normalizedBase.length);
  }
  const cleaned = relative.replace(/\/+$/, '') || '/';
  return cleaned === '/menu' ? 'menu' : 'home';
}

export function buildPathForPage(page: PageRoute, baseUrl = '/'): string {
  const normalizedBase = baseUrl.endsWith('/') ? baseUrl : `${baseUrl}/`;
  return page === 'menu' ? `${normalizedBase}menu` : normalizedBase;
}
