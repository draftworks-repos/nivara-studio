import type { BudgetRange, DesignStyle, Project, RoomType } from './data';

export interface ProjectFilters {
  roomTypes: RoomType[];
  styles: DesignStyle[];
  budgets: BudgetRange[];
}

export const EMPTY_FILTERS: ProjectFilters = {
  roomTypes: [],
  styles: [],
  budgets: [],
};

export function toggleFilterValue<T extends string>(current: readonly T[], value: T): T[] {
  if (current.includes(value)) {
    return current.filter((item) => item !== value);
  }
  return [...current, value];
}

export function countActiveFilters(filters: ProjectFilters): number {
  return filters.roomTypes.length + filters.styles.length + filters.budgets.length;
}

export function filterProjects(projects: readonly Project[], filters: ProjectFilters): Project[] {
  return projects.filter((project) => {
    const matchesRoom =
      filters.roomTypes.length === 0 || filters.roomTypes.includes(project.roomType);
    const matchesStyle =
      filters.styles.length === 0 || filters.styles.includes(project.style);
    const matchesBudget =
      filters.budgets.length === 0 || filters.budgets.includes(project.budget);
    return matchesRoom && matchesStyle && matchesBudget;
  });
}

export function formatResultCount(visible: number, total: number, activeCount: number): string {
  if (visible === 0) {
    return '0 matching projects';
  }
  if (activeCount === 0) {
    const noun = visible === 1 ? 'project' : 'projects';
    return `Showing ${visible} ${noun}`;
  }
  const totalNoun = total === 1 ? 'project' : 'projects';
  return `Showing ${visible} of ${total} ${totalNoun}`;
}

export function buildTelHref(phone: string): string {
  const sanitized = phone.trim().replace(/[^\d+X]/gi, '');
  return `tel:${sanitized}`;
}

export function buildWhatsAppHref(number: string, message: string): string {
  // Keep placeholder X digits intact so template placeholders remain visible and editable.
  const cleaned = number.trim().replace(/^\+/, '').replace(/[^\dX]/gi, '');
  const encoded = encodeURIComponent(message.trim());
  return `https://wa.me/${cleaned}?text=${encoded}`;
}

export function buildEmailHref(email: string, subject: string, body: string): string {
  const cleanEmail = email.trim();
  const params = [
    `subject=${encodeURIComponent(subject.trim())}`,
    `body=${encodeURIComponent(body.trim())}`,
  ].join('&');
  return `mailto:${cleanEmail}?${params}`;
}

export interface ContactFormValues {
  name: string;
  phone: string;
  roomType: string;
  budget: string;
  message: string;
}

export type ContactFormErrors = Partial<Record<keyof ContactFormValues, string>>;

export function validateContactForm(values: ContactFormValues): ContactFormErrors {
  const errors: ContactFormErrors = {};
  const name = values.name.trim();
  const phone = values.phone.trim();
  const message = values.message.trim();

  if (name.length < 2) {
    errors.name = 'Please enter your name.';
  }

  const digitsOnly = phone.replace(/\D/g, '');
  if (!phone) {
    errors.phone = 'Please enter a phone number.';
  } else if (digitsOnly.length < 7) {
    errors.phone = 'Please enter a valid phone number with at least 7 digits.';
  }

  if (!values.roomType.trim()) {
    errors.roomType = 'Please choose a room type.';
  }

  if (!values.budget.trim()) {
    errors.budget = 'Please choose a budget range.';
  }

  if (message.length < 10) {
    errors.message = 'Please add a short note about your space (at least 10 characters).';
  }

  return errors;
}

export function formatContactInquiry(values: ContactFormValues): string {
  const lines = [
    'Hello Nivara Studio,',
    '',
    `Name: ${values.name.trim()}`,
    `Phone: ${values.phone.trim()}`,
    `Room type: ${values.roomType.trim()}`,
    `Budget: ${values.budget.trim()}`,
    '',
    `Message: ${values.message.trim()}`,
  ];
  return lines.join('\n');
}

export function formatCounterValue(target: number, progress: number, suffix: string): string {
  const clamped = Math.max(0, Math.min(1, progress));
  const eased = 1 - Math.pow(1 - clamped, 3);
  const current = Math.round(target * eased);
  return `${current}${suffix}`;
}

export interface ParsedHashRoute {
  pathname: string;
  search: string;
  params: Record<string, string>;
}

export function parseHashRoute(rawHash: string): ParsedHashRoute {
  const stripped = rawHash.startsWith('#') ? rawHash.slice(1) : rawHash;
  const normalized = stripped.startsWith('/') ? stripped : `/${stripped}`;
  const queryIndex = normalized.indexOf('?');

  const pathnameRaw = queryIndex >= 0 ? normalized.slice(0, queryIndex) : normalized;
  const search = queryIndex >= 0 ? normalized.slice(queryIndex) : '';
  const pathname = pathnameRaw.length > 1 && pathnameRaw.endsWith('/')
    ? pathnameRaw.slice(0, -1)
    : pathnameRaw || '/';

  const params: Record<string, string> = {};
  if (search.length > 1) {
    const searchParams = new URLSearchParams(search.slice(1));
    searchParams.forEach((value, key) => {
      params[key] = value;
    });
  }

  return { pathname, search, params };
}

export type MatchedPage =
  | { page: 'home' }
  | { page: 'projects' }
  | { page: 'project-detail'; slug: string }
  | { page: 'services' }
  | { page: 'about' }
  | { page: 'contact' }
  | { page: 'not-found' };

export function matchPageRoute(pathname: string): MatchedPage {
  if (pathname === '/' || pathname === '') return { page: 'home' };
  if (pathname === '/projects') return { page: 'projects' };
  if (pathname.startsWith('/projects/')) {
    const slug = decodeURIComponent(pathname.slice('/projects/'.length));
    if (slug && !slug.includes('/')) {
      return { page: 'project-detail', slug };
    }
    return { page: 'not-found' };
  }
  if (pathname === '/services') return { page: 'services' };
  if (pathname === '/about') return { page: 'about' };
  if (pathname === '/contact') return { page: 'contact' };
  return { page: 'not-found' };
}
