export type UserRole = 'customer' | 'admin';

export type ModerationStatus = 'pending' | 'approved' | 'rejected';

export type ProductVisualType =
  | 'image'
  | 'svg-vault'
  | 'svg-workflow'
  | 'svg-shield'
  | 'svg-gateway'
  | 'svg-concierge'
  | 'svg-audit';

export interface User {
  id: string;
  name: string;
  email: string;
  password: string;
  role: UserRole;
  createdAt: string;
}

export interface SessionUser {
  id: string;
  name: string;
  email: string;
  role: UserRole;
  createdAt: string;
}

export interface Product {
  id: string;
  name: string;
  category: string;
  type: 'Product' | 'Service';
  priceLabel: string;
  description: string;
  visualType: ProductVisualType;
  imageUrl?: string;
  createdAt: string;
}

export interface AdminResponse {
  authorName: string;
  message: string;
  respondedAt: string;
}

export interface Review {
  id: string;
  productId: string;
  customerId: string;
  customerName: string;
  customerEmail: string;
  rating: 1 | 2 | 3 | 4 | 5;
  title: string;
  comment: string;
  status: ModerationStatus;
  createdAt: string;
  updatedAt?: string;
  adminResponse?: AdminResponse;
}

export interface RatingDistribution {
  5: number;
  4: number;
  3: number;
  2: number;
  1: number;
}

export interface ProductRatingSummary {
  productId: string;
  averageRating: number;
  approvedCount: number;
  totalCount: number;
  distribution: RatingDistribution;
}

export interface GlobalAnalytics {
  totalCustomers: number;
  totalProducts: number;
  totalReviews: number;
  approvedReviews: number;
  pendingReviews: number;
  rejectedReviews: number;
  overallAverageRating: number;
  approvalRate: number;
  positiveShare: number;
  responseRate: number;
  distribution: RatingDistribution;
}

export interface CategoryMetric {
  category: string;
  productCount: number;
  approvedReviewCount: number;
  averageRating: number;
}

export interface MonthlyTrendPoint {
  monthKey: string;
  label: string;
  total: number;
  approved: number;
  pending: number;
  rejected: number;
  averageRating: number;
}

export interface ToastMessage {
  id: string;
  type: 'success' | 'error' | 'info';
  title: string;
  description?: string;
}
