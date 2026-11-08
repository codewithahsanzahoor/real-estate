# Real Estate Listings

A modern, full-stack real estate listing platform built with Next.js, Prisma, and shadcn/ui.

## Features
- Server-side filtering and pagination via Next.js API routes
- Responsive grid layout with mobile-first design
- Dynamic property details modal
- SQLite database with Prisma ORM

## Tech Stack
- **Frontend:** Next.js (App Router), TypeScript, Tailwind CSS, shadcn/ui
- **Backend:** Next.js API Routes, Prisma ORM, SQLite
- **Package Manager:** pnpm

## Getting Started

1. Install dependencies:
   ```bash
   pnpm install
   ```

2. Set up the database:
   ```bash
   pnpm db:push
   pnpm db:seed
   ```

3. Run the development server:
   ```bash
   pnpm dev
   ```

4. Open [http://localhost:3000](http://localhost:3000) in your browser.

## Database Commands

- `pnpm db:push` - Sync schema to database
- `pnpm db:seed` - Seed sample data
- `pnpm db:studio` - Open Prisma Studio

## Project Structure

```
├── app/
│   ├── api/properties/     # API routes
│   ├── page.tsx            # Main listing page
│   └── layout.tsx          # Root layout
├── components/
│   ├── PropertyCard.tsx    # Property card component
│   ├── FilterSidebar.tsx   # Filter controls
│   ├── PropertyModal.tsx   # Details modal
│   └── ui/                 # shadcn/ui components
├── lib/
│   └── prisma.ts           # Prisma client singleton
└── prisma/
    ├── schema.prisma       # Database schema
    └── seed.ts             # Seed data
```
