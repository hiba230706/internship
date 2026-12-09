import React, { createContext, useCallback, useContext, useMemo, useState } from 'react';
import {
  calculateGlobalAnalytics,
  calculateProductRatingSummary,
} from '../services/analyticsService';
import { storageService } from '../services/storageService';
import {
  GlobalAnalytics,
  ModerationStatus,
  Product,
  ProductRatingSummary,
  Review,
  SessionUser,
  ToastMessage,
  User,
  UserRole,
} from '../types/portal';

interface AuthResult {
  ok: boolean;
  error?: string;
}

interface PortalContextValue {
  currentUser: SessionUser | null;
  users: User[];
  products: Product[];
  reviews: Review[];
  globalAnalytics: GlobalAnalytics;
  toasts: ToastMessage[];
  dismissToast: (id: string) => void;
  notify: (type: ToastMessage['type'], title: string, description?: string) => void;
  loginCustomer: (email: string, password: string) => AuthResult;
  loginAdmin: (email: string, password: string) => AuthResult;
  registerCustomer: (name: string, email: string, password: string) => AuthResult;
  logout: () => UserRole | null;
  updateCustomerProfile: (input: {
    name: string;
    email: string;
    newPassword?: string;
  }) => AuthResult;
  submitReview: (input: {
    productId: string;
    rating: 1 | 2 | 3 | 4 | 5;
    title: string;
    comment: string;
  }) => AuthResult;
  updateCustomerReview: (
    reviewId: string,
    input: { rating: 1 | 2 | 3 | 4 | 5; title: string; comment: string }
  ) => AuthResult;
  deleteReview: (reviewId: string) => void;
  moderateReview: (reviewId: string, status: Exclude<ModerationStatus, 'pending'>) => void;
  respondToReview: (reviewId: string, message: string) => void;
  addProduct: (input: Omit<Product, 'id' | 'createdAt'>) => void;
  updateProduct: (productId: string, input: Omit<Product, 'id' | 'createdAt'>) => void;
  deleteProduct: (productId: string) => void;
  getProductSummary: (productId: string) => ProductRatingSummary;
  resetDemoData: () => void;
}

const PortalContext = createContext<PortalContextValue | undefined>(undefined);

function toSessionUser(user: User): SessionUser {
  return {
    id: user.id,
    name: user.name,
    email: user.email,
    role: user.role,
    createdAt: user.createdAt,
  };
}

export function PortalProvider({ children }: { children: React.ReactNode }) {
  const [users, setUsers] = useState<User[]>(() => storageService.getUsers());
  const [products, setProducts] = useState<Product[]>(() => storageService.getProducts());
  const [reviews, setReviews] = useState<Review[]>(() => storageService.getReviews());
  const [currentUser, setCurrentUser] = useState<SessionUser | null>(() => {
    const stored = storageService.getSession();
    if (!stored) return null;
    const valid = storageService.getUsers().find((u) => u.id === stored.id && u.role === stored.role);
    return valid ? toSessionUser(valid) : null;
  });
  const [toasts, setToasts] = useState<ToastMessage[]>([]);

  const dismissToast = useCallback((id: string) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  }, []);

  const notify = useCallback(
    (type: ToastMessage['type'], title: string, description?: string) => {
      const id = `toast-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`;
      setToasts((prev) => [...prev, { id, type, title, description }]);
      window.setTimeout(() => {
        setToasts((prev) => prev.filter((t) => t.id !== id));
      }, 4200);
    },
    []
  );

  const loginCustomer = useCallback(
    (email: string, password: string): AuthResult => {
      const normalizedEmail = email.trim().toLowerCase();
      const matched = users.find((u) => u.email.toLowerCase() === normalizedEmail);
      if (!matched) {
        return { ok: false, error: 'No account found with that email address.' };
      }
      if (matched.role !== 'customer') {
        return {
          ok: false,
          error: 'Administrator accounts must sign in through the Administrator Login portal.',
        };
      }
      if (matched.password !== password) {
        return { ok: false, error: 'Incorrect password. Please try again.' };
      }
      const session = toSessionUser(matched);
      setCurrentUser(session);
      storageService.saveSession(session);
      notify('success', `Welcome back, ${matched.name}`);
      return { ok: true };
    },
    [users, notify]
  );

  const loginAdmin = useCallback(
    (email: string, password: string): AuthResult => {
      const normalizedEmail = email.trim().toLowerCase();
      const matched = users.find((u) => u.email.toLowerCase() === normalizedEmail);
      if (!matched) {
        return { ok: false, error: 'Invalid administrator credentials.' };
      }
      if (matched.role !== 'admin') {
        return {
          ok: false,
          error: 'Access denied. Customer accounts cannot access the Administrator Portal.',
        };
      }
      if (matched.password !== password) {
        return { ok: false, error: 'Invalid administrator password.' };
      }
      const session = toSessionUser(matched);
      setCurrentUser(session);
      storageService.saveSession(session);
      notify('success', 'Signed in to Administrator Portal');
      return { ok: true };
    },
    [users, notify]
  );

  const registerCustomer = useCallback(
    (name: string, email: string, password: string): AuthResult => {
      const normalizedEmail = email.trim().toLowerCase();
      const trimmedName = name.trim();
      if (!trimmedName || !normalizedEmail || !password) {
        return { ok: false, error: 'All fields are required.' };
      }
      if (users.some((u) => u.email.toLowerCase() === normalizedEmail)) {
        return { ok: false, error: 'An account with this email address already exists.' };
      }
      const newUser: User = {
        id: `usr-cust-${Date.now()}`,
        name: trimmedName,
        email: normalizedEmail,
        password,
        role: 'customer',
        createdAt: new Date().toISOString(),
      };
      const nextUsers = [...users, newUser];
      setUsers(nextUsers);
      storageService.saveUsers(nextUsers);

      const session = toSessionUser(newUser);
      setCurrentUser(session);
      storageService.saveSession(session);
      notify('success', 'Account created', `Welcome to Customer Feedback Portal, ${trimmedName}.`);
      return { ok: true };
    },
    [users, notify]
  );

  const logout = useCallback((): UserRole | null => {
    const previousRole = currentUser?.role ?? null;
    setCurrentUser(null);
    storageService.saveSession(null);
    notify('info', 'Signed out', 'Your session has ended.');
    return previousRole;
  }, [currentUser, notify]);

  const updateCustomerProfile = useCallback(
    (input: { name: string; email: string; newPassword?: string }): AuthResult => {
      if (!currentUser) {
        return { ok: false, error: 'You must be logged in.' };
      }
      const trimmedName = input.name.trim();
      const normalizedEmail = input.email.trim().toLowerCase();

      if (!trimmedName || !normalizedEmail) {
        return { ok: false, error: 'Name and email are required.' };
      }

      const duplicate = users.find(
        (u) => u.email.toLowerCase() === normalizedEmail && u.id !== currentUser.id
      );
      if (duplicate) {
        return { ok: false, error: 'That email address is already used by another account.' };
      }

      const nextUsers = users.map((u) => {
        if (u.id !== currentUser.id) return u;
        return {
          ...u,
          name: trimmedName,
          email: normalizedEmail,
          password: input.newPassword ? input.newPassword : u.password,
        };
      });

      const nextReviews = reviews.map((r) =>
        r.customerId === currentUser.id
          ? { ...r, customerName: trimmedName, customerEmail: normalizedEmail }
          : r
      );

      setUsers(nextUsers);
      setReviews(nextReviews);
      storageService.saveUsers(nextUsers);
      storageService.saveReviews(nextReviews);

      const updatedUser = nextUsers.find((u) => u.id === currentUser.id)!;
      const session = toSessionUser(updatedUser);
      setCurrentUser(session);
      storageService.saveSession(session);

      notify('success', 'Profile updated', 'Your account details have been saved.');
      return { ok: true };
    },
    [currentUser, users, reviews, notify]
  );

  const submitReview = useCallback(
    (input: {
      productId: string;
      rating: 1 | 2 | 3 | 4 | 5;
      title: string;
      comment: string;
    }): AuthResult => {
      if (!currentUser || currentUser.role !== 'customer') {
        return { ok: false, error: 'Only signed-in customers can submit reviews.' };
      }
      const productExists = products.some((p) => p.id === input.productId);
      if (!productExists) {
        return { ok: false, error: 'Please select a valid product or service.' };
      }
      const newReview: Review = {
        id: `rev-${Date.now()}`,
        productId: input.productId,
        customerId: currentUser.id,
        customerName: currentUser.name,
        customerEmail: currentUser.email,
        rating: input.rating,
        title: input.title.trim(),
        comment: input.comment.trim(),
        status: 'pending',
        createdAt: new Date().toISOString(),
      };
      const nextReviews = [newReview, ...reviews];
      setReviews(nextReviews);
      storageService.saveReviews(nextReviews);
      notify(
        'success',
        'Review submitted for moderation',
        'Your feedback is saved with status Pending and will appear publicly once approved.'
      );
      return { ok: true };
    },
    [currentUser, products, reviews, notify]
  );

  const updateCustomerReview = useCallback(
    (
      reviewId: string,
      input: { rating: 1 | 2 | 3 | 4 | 5; title: string; comment: string }
    ): AuthResult => {
      if (!currentUser) {
        return { ok: false, error: 'Authentication required.' };
      }
      const target = reviews.find((r) => r.id === reviewId);
      if (!target || target.customerId !== currentUser.id) {
        return { ok: false, error: 'Review not found or permission denied.' };
      }

      const nextReviews = reviews.map((r) => {
        if (r.id !== reviewId) return r;
        return {
          ...r,
          rating: input.rating,
          title: input.title.trim(),
          comment: input.comment.trim(),
          status: 'pending' as ModerationStatus,
          updatedAt: new Date().toISOString(),
        };
      });

      setReviews(nextReviews);
      storageService.saveReviews(nextReviews);
      notify(
        'success',
        'Review updated',
        'Your edited review has been placed in the Pending moderation queue.'
      );
      return { ok: true };
    },
    [currentUser, reviews, notify]
  );

  const deleteReview = useCallback(
    (reviewId: string) => {
      if (!currentUser) return;
      const target = reviews.find((r) => r.id === reviewId);
      if (!target) return;
      if (currentUser.role !== 'admin' && target.customerId !== currentUser.id) {
        notify('error', 'Permission denied', 'You can only delete your own reviews.');
        return;
      }
      const nextReviews = reviews.filter((r) => r.id !== reviewId);
      setReviews(nextReviews);
      storageService.saveReviews(nextReviews);
      notify('info', 'Review deleted', 'The review has been permanently removed.');
    },
    [currentUser, reviews, notify]
  );

  const moderateReview = useCallback(
    (reviewId: string, status: Exclude<ModerationStatus, 'pending'>) => {
      if (!currentUser || currentUser.role !== 'admin') return;
      const nextReviews = reviews.map((r) =>
        r.id === reviewId ? { ...r, status, updatedAt: new Date().toISOString() } : r
      );
      setReviews(nextReviews);
      storageService.saveReviews(nextReviews);
      notify(
        status === 'approved' ? 'success' : 'info',
        status === 'approved' ? 'Review approved' : 'Review rejected',
        status === 'approved'
          ? 'Review is now public and included in rating calculations.'
          : 'Review has been marked rejected and excluded from public ratings.'
      );
    },
    [currentUser, reviews, notify]
  );

  const respondToReview = useCallback(
    (reviewId: string, message: string) => {
      if (!currentUser || currentUser.role !== 'admin') return;
      const trimmed = message.trim();
      const nextReviews = reviews.map((r) => {
        if (r.id !== reviewId) return r;
        if (!trimmed) {
          const rest = { ...r };
          delete rest.adminResponse;
          return rest;
        }
        return {
          ...r,
          adminResponse: {
            authorName: currentUser.name,
            message: trimmed,
            respondedAt: new Date().toISOString(),
          },
        };
      });
      setReviews(nextReviews);
      storageService.saveReviews(nextReviews);
      notify(
        'success',
        trimmed ? 'Response published' : 'Response removed',
        trimmed ? 'Your administrator response is saved.' : 'Administrator response cleared.'
      );
    },
    [currentUser, reviews, notify]
  );

  const addProduct = useCallback(
    (input: Omit<Product, 'id' | 'createdAt'>) => {
      if (!currentUser || currentUser.role !== 'admin') return;
      const newProduct: Product = {
        ...input,
        id: `prod-${Date.now()}`,
        createdAt: new Date().toISOString(),
      };
      const nextProducts = [newProduct, ...products];
      setProducts(nextProducts);
      storageService.saveProducts(nextProducts);
      notify('success', 'Product added', `${newProduct.name} is now live in the catalog.`);
    },
    [currentUser, products, notify]
  );

  const updateProduct = useCallback(
    (productId: string, input: Omit<Product, 'id' | 'createdAt'>) => {
      if (!currentUser || currentUser.role !== 'admin') return;
      const nextProducts = products.map((p) =>
        p.id === productId ? { ...p, ...input } : p
      );
      setProducts(nextProducts);
      storageService.saveProducts(nextProducts);
      notify('success', 'Product updated', `${input.name} has been updated.`);
    },
    [currentUser, products, notify]
  );

  const deleteProduct = useCallback(
    (productId: string) => {
      if (!currentUser || currentUser.role !== 'admin') return;
      const target = products.find((p) => p.id === productId);
      const nextProducts = products.filter((p) => p.id !== productId);
      const nextReviews = reviews.filter((r) => r.productId !== productId);
      setProducts(nextProducts);
      setReviews(nextReviews);
      storageService.saveProducts(nextProducts);
      storageService.saveReviews(nextReviews);
      notify(
        'info',
        'Catalog item deleted',
        target ? `${target.name} and its associated reviews were removed.` : 'Item removed.'
      );
    },
    [currentUser, products, reviews, notify]
  );

  const getProductSummary = useCallback(
    (productId: string) => calculateProductRatingSummary(productId, reviews),
    [reviews]
  );

  const resetDemoData = useCallback(() => {
    const fresh = storageService.resetDemoData();
    setUsers(fresh.users);
    setProducts(fresh.products);
    setReviews(fresh.reviews);
    notify(
      'success',
      'Demo data restored',
      'All sample customers, products, and reviews have been reset to defaults.'
    );
  }, [notify]);

  const globalAnalytics = useMemo(
    () => calculateGlobalAnalytics(users, products, reviews),
    [users, products, reviews]
  );

  const value = useMemo<PortalContextValue>(
    () => ({
      currentUser,
      users,
      products,
      reviews,
      globalAnalytics,
      toasts,
      dismissToast,
      notify,
      loginCustomer,
      loginAdmin,
      registerCustomer,
      logout,
      updateCustomerProfile,
      submitReview,
      updateCustomerReview,
      deleteReview,
      moderateReview,
      respondToReview,
      addProduct,
      updateProduct,
      deleteProduct,
      getProductSummary,
      resetDemoData,
    }),
    [
      currentUser,
      users,
      products,
      reviews,
      globalAnalytics,
      toasts,
      dismissToast,
      notify,
      loginCustomer,
      loginAdmin,
      registerCustomer,
      logout,
      updateCustomerProfile,
      submitReview,
      updateCustomerReview,
      deleteReview,
      moderateReview,
      respondToReview,
      addProduct,
      updateProduct,
      deleteProduct,
      getProductSummary,
      resetDemoData,
    ]
  );

  return <PortalContext.Provider value={value}>{children}</PortalContext.Provider>;
}

export function usePortal(): PortalContextValue {
  const ctx = useContext(PortalContext);
  if (!ctx) {
    throw new Error('usePortal must be used within a PortalProvider');
  }
  return ctx;
}
