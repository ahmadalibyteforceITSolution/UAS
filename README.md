# VeloMed Care — Next.js + MongoDB Medical & Wellness E-Commerce

A conversion-focused D2C healthcare and wellness e-commerce storefront built with **Next.js (App Router)**, **TypeScript**, **Tailwind CSS**, and **MongoDB (Mongoose)**, inspired by modern clinical wellness brands like MyoMed Health and Hexo Care.

## Features
- **High-Converting Storefront (`/`)**: Clinical hero banner, trust guarantees, shop-by-relief-area grid, best sellers, 3-in-1 therapy comparison table, bundle promo banner, verified customer reviews, and interactive FAQ accordion.
- **Filterable Catalog (`/shop`)**: Category pills, live search, and price/rating sorting.
- **D2C Product Pages (`/product/[slug]`)**: Bundle & Save quantity tiers (Buy 1 / Buy 2 Save 10% / Buy 3 Save 15%), instant COD checkout button, clinical highlights, 3-step usage guide, technical specs, and verified reviews.
- **Slide-Out Cart Drawer**: Persistent `localStorage` cart with free-shipping progress bar.
- **1-Step COD & Bank Transfer Checkout (`/checkout`)**: Captures delivery details, creates orders via `POST /api/orders`, and returns a unique tracking Order ID (`VM-2026-XXXX`).
- **Live Order Tracking (`/track-order`)**: Look up orders by Order ID or phone number with a 4-stage delivery stepper.
- **Admin Dashboard (`/admin`)**: View revenue & order metrics, update order statuses (`Pending` → `Confirmed` → `Dispatched` → `Delivered`), add/delete products, and seed MongoDB in one click.
- **Zero-Friction Demo Mode + Real MongoDB**: Runs immediately out of the box with sample products & orders even before `MONGODB_URI` is set. As soon as you add `MONGODB_URI` to `.env.local`, all products and orders persist to MongoDB automatically.

## Quick Start

1. **Install dependencies:**
   ```bash
   npm install
   ```

2. **Configure MongoDB (optional for local preview, recommended for production):**
   Copy `.env.example` to `.env.local` and paste your MongoDB Atlas or local connection string:
   ```env
   MONGODB_URI=mongodb+srv://<user>:<password>@cluster0.xxxxx.mongodb.net/velomed?retryWrites=true&w=majority
   ```

3. **Run the development server:**
   ```bash
   npm run dev
   ```

4. Open [http://localhost:3000](http://localhost:3000) in your browser.

## Easy Rebranding
Edit `src/lib/siteConfig.ts` to change the brand name, currency (`PKR`, `INR`, `USD`), support phone/email, and free-shipping threshold across the entire website.
