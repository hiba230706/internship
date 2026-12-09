import { SEED_PRODUCTS, SEED_REVIEWS, SEED_USERS } from '../data/seedData';
import { Product, Review, SessionUser, User } from '../types/portal';

const KEYS = {
  INITIALIZED: 'cfp_initialized_v1',
  USERS: 'cfp_users_v1',
  PRODUCTS: 'cfp_products_v1',
  REVIEWS: 'cfp_reviews_v1',
  SESSION: 'cfp_session_v1',
} as const;

function safeParse<T>(raw: string | null, fallback: T): T {
  if (!raw) return fallback;
  try {
    return JSON.parse(raw) as T;
  } catch {
    return fallback;
  }
}

export const storageService = {
  initializeIfNeeded(): void {
    const initialized = localStorage.getItem(KEYS.INITIALIZED);
    if (!initialized) {
      localStorage.setItem(KEYS.USERS, JSON.stringify(SEED_USERS));
      localStorage.setItem(KEYS.PRODUCTS, JSON.stringify(SEED_PRODUCTS));
      localStorage.setItem(KEYS.REVIEWS, JSON.stringify(SEED_REVIEWS));
      localStorage.setItem(KEYS.INITIALIZED, 'true');
    }
  },

  resetDemoData(): { users: User[]; products: Product[]; reviews: Review[] } {
    localStorage.setItem(KEYS.USERS, JSON.stringify(SEED_USERS));
    localStorage.setItem(KEYS.PRODUCTS, JSON.stringify(SEED_PRODUCTS));
    localStorage.setItem(KEYS.REVIEWS, JSON.stringify(SEED_REVIEWS));
    localStorage.setItem(KEYS.INITIALIZED, 'true');
    return {
      users: SEED_USERS,
      products: SEED_PRODUCTS,
      reviews: SEED_REVIEWS,
    };
  },

  getUsers(): User[] {
    this.initializeIfNeeded();
    return safeParse<User[]>(localStorage.getItem(KEYS.USERS), SEED_USERS);
  },

  saveUsers(users: User[]): void {
    localStorage.setItem(KEYS.USERS, JSON.stringify(users));
  },

  getProducts(): Product[] {
    this.initializeIfNeeded();
    return safeParse<Product[]>(localStorage.getItem(KEYS.PRODUCTS), SEED_PRODUCTS);
  },

  saveProducts(products: Product[]): void {
    localStorage.setItem(KEYS.PRODUCTS, JSON.stringify(products));
  },

  getReviews(): Review[] {
    this.initializeIfNeeded();
    return safeParse<Review[]>(localStorage.getItem(KEYS.REVIEWS), SEED_REVIEWS);
  },

  saveReviews(reviews: Review[]): void {
    localStorage.setItem(KEYS.REVIEWS, JSON.stringify(reviews));
  },

  getSession(): SessionUser | null {
    return safeParse<SessionUser | null>(localStorage.getItem(KEYS.SESSION), null);
  },

  saveSession(session: SessionUser | null): void {
    if (session) {
      localStorage.setItem(KEYS.SESSION, JSON.stringify(session));
    } else {
      localStorage.removeItem(KEYS.SESSION);
    }
  },
};
