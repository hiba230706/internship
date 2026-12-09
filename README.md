# Customer Feedback Portal

A unified web-based Customer Feedback & Review Portal featuring separate **Customer Portal** and **Administrator Portal** experiences built on one shared dataset persisted in browser `localStorage`.

## Overview

Customer Feedback Portal enables customers to register, sign in, browse products and services, submit star ratings and detailed reviews, and monitor moderation decisions. Administrators sign in through a dedicated admin login flow to moderate pending submissions, publish official responses, manage the product/service catalog, inspect customer histories, and analyze rating metrics.

## Features

### Public Experience
- **Welcome / Landing Page (`/`)**: Platform overview, live catalog and rating metrics, verified review highlights, and clear entry points for Customer Login, Administrator Login, and Customer Registration.
- **Customer Login (`/login`) & Registration (`/register`)**: Form validation, duplicate email protection, and customer-only registration.
- **Administrator Login (`/admin/login`)**: Isolated administrator authentication portal.
- **Role-Based Route Protection**: Customers cannot access `/admin/*` routes, and administrators are routed strictly within the admin workspace.

### Customer Portal
- **Customer Dashboard (`/customer/dashboard`)**: Personalized welcome, total/approved/pending/rejected review counts, quick actions, and recent submissions.
- **Browse Products & Services (`/customer/products`)**: 12+ preloaded offerings across 6 categories with search, category filter, calculated average ratings, and approved review counts.
- **Product & Service Details (`/customer/products/:productId`)**: Detailed view with 1–5 star distribution breakdown and approved customer reviews (including official administrator responses).
- **Submit Review (`/customer/submit-review`)**: Product selector, interactive 1–5 star rating, title, and detailed feedback. New reviews default to `Pending`.
- **My Reviews (`/customer/my-reviews`)**: Status-filtered personal review history with edit (resets to `Pending` for re-moderation) and delete actions.
- **Browse All Approved Reviews (`/customer/reviews`)**: Publicly approved reviews with filtering by product, category, star rating, date window, keyword search, and sorting (newest, oldest, highest rated, lowest rated).
- **Customer Profile (`/customer/profile`)**: View and update name, email, or password, plus logout.

### Administrator Portal
- **Admin Dashboard (`/admin/dashboard`)**: Dynamic counts for customers, products/services, total/approved/pending/rejected reviews, overall average rating, rating distribution chart, satisfaction overview, and pending moderation queue.
- **Review Management (`/admin/reviews`)**: Searchable, filterable, and sortable table of all reviews with approve, reject, delete, details inspection, and official admin response controls.
- **Feedback Moderation (`/admin/moderation`)**: Focused pending queue for one-click approve/reject decisions that immediately update public reviews and rating calculations.
- **Product & Service Management (`/admin/products`)**: Add, edit, and delete catalog items.
- **Customer Management (`/admin/customers`)**: Search registered customers and inspect individual review histories.
- **Analytics & Rating Summary (`/admin/analytics`)**: Dynamic rating distribution, category rating comparison, monthly submission trend, and per-product 1–5 star breakdown table.
- **Admin Settings (`/admin/settings`)**: Export stored data to JSON or reset demonstration data to defaults.

## Technologies

- **React 19** + **TypeScript** + **Vite**
- **React Router** (`react-router-dom`)
- **React Context API** (`PortalContext`)
- **Tailwind CSS v4**
- **Lucide React** icons
- **Browser `localStorage`** (abstracted in `src/services/storageService.ts` for future backend integration)

## Installation & Running Locally

```bash
npm install
npm run dev
```

Open the development URL (default `http://localhost:3000`). No external database, backend server, or API keys are required.

## Demonstration Credentials

> **Note:** Authentication is demonstration-only using browser `localStorage` and is not intended as production-secure authentication.

- **Customer Account**
  - **Email:** `customer@example.com`
  - **Password:** `customer123`

- **Administrator Account**
  - **Email:** `admin@example.com`
  - **Password:** `admin123`

## How `localStorage` Persistence Works

On the first visit (`cfp_initialized_v1` unset), `src/services/storageService.ts` seeds `localStorage` with 11 customer accounts, 1 administrator account, 12 products/services, and 28 reviews (`cfp_users_v1`, `cfp_products_v1`, `cfp_reviews_v1`). Subsequent page loads and refreshes preserve your changes without overwriting existing data. Active sessions are stored under `cfp_session_v1`.

## Resetting Demo Data

1. Sign in via **Administrator Login** (`/admin/login`).
2. Navigate to **Admin Settings** (`/admin/settings`) in the sidebar.
3. Click **Reset Demo Data** and confirm to restore the original sample customers, products, and reviews.
