# 🚨 STRICT PROJECT RULES (MUST FOLLOW)

## 1. Package Manager (CRITICAL)
- **STRICTLY USE `pnpm`** for all package management.
- **NEVER** use `npm`, `yarn`, or `bun`.
- **NEVER** use `npx`. Instead, use `pnpm exec <command>` or `pnpm dlx <command>`.
- Example: `pnpm exec prisma db push` (NOT `npx prisma db push`).

## 2. Code Style & Human-Like Output
- Write concise, clean, and professional code.
- Use **short, natural variable names** (e.g., `properties`, `filters`, `isLoading`). Avoid verbose names like `arrayOfPropertyObjects`.
- **Minimal comments**: Only comment complex logic (e.g., pagination math). Do NOT comment obvious things like `// fetch data from API`.
- Avoid over-engineering. Keep it simple and production-ready.

## 3. Tech Stack & Architecture
- **Framework**: Next.js 14+ (App Router). Use Server Components by default. Only add `'use client'` when absolutely necessary (state, hooks, event listeners).
- **Language**: TypeScript (Strict mode). Avoid `any`; use proper interfaces/types.
- **Styling**: Tailwind CSS ONLY. Do not create custom `.css` files unless absolutely necessary.
- **UI Library**: **shadcn/ui**. ALWAYS import from `@/components/ui/...`. Do not build custom buttons/inputs from scratch if a shadcn component exists.
- **Icons**: Use `lucide-react`.
- **Images**: ALWAYS use Next.js `<Image />` component instead of standard `<img>` tags.
- **Database**: Prisma ORM + SQLite.

## 4. Error Handling & UX
- Always handle loading states (e.g., show a skeleton or "Loading..." text).
- Always handle empty states (e.g., "No properties found").
- Ensure responsive design (mobile-first approach using Tailwind breakpoints).

## 5. Git & Commits (If applicable)
- Write realistic, human-like commit messages (e.g., `feat: add property filter sidebar`, `fix: pagination layout on mobile`).