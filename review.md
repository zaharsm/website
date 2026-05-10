# Code Review: SM Zahar Professional Portfolio
**Review Date:** May 10, 2026  
**Reviewer:** Antigravity AI  
**Scope:** Full codebase — Next.js 15, TypeScript, CSS Modules, Framer Motion, OpenRouter AI

---

## Executive Summary

The project is a well-structured, visually polished single-page application built on a solid modern stack. It delivers a strong first impression and is production-ready at a basic level. However, there are several **security, performance, accessibility, and maintainability** issues that need to be addressed before it can be considered a professional-grade production deployment.

**Overall Rating: 6.5 / 10** — Good foundation, but with notable gaps in security, accessibility, and code quality.

---

## 1. Security Issues (Critical)

### 1.1 API Key Guard Missing

**File:** `src/app/api/chat/route.ts`

The API key is correctly read from `process.env.OPENROUTER_API_KEY` on the server. However, there is no validation that the key actually exists before using it.

```typescript
// CURRENT (Vulnerable)
"Authorization": `Bearer ${process.env.OPENROUTER_API_KEY}`,
// If .env is missing, this silently sends "Bearer undefined"

// REMEDIAL ACTION: Add a guard at the top of the POST function:
if (!process.env.OPENROUTER_API_KEY) {
  return NextResponse.json({ error: "API key not configured." }, { status: 503 });
}
```

**Action:** Add an explicit environment variable check at the start of the `POST` function.

---

### 1.2 No Rate Limiting on the AI Endpoint

**File:** `src/app/api/chat/route.ts`

The `/api/chat` route is completely open. Any person or automated bot can send unlimited requests, rapidly draining your OpenRouter API credit quota.

**Action:** Integrate `@upstash/ratelimit` with a Vercel KV store. A limit of 10 requests per IP per minute would prevent abuse.

---

### 1.3 No Input Sanitization on User Messages

**Files:** `src/app/api/chat/route.ts`, `src/components/DigitalTwin.tsx`

User input from the chat widget is forwarded directly to the AI API with zero validation:

```typescript
// CURRENT (No validation)
const { messages } = await req.json();
// messages are immediately passed to OpenRouter
```

A malicious user could send thousands of characters in a prompt injection attempt, wasting token credits or manipulating Zia's responses.

**Action:** Validate that `messages` is an array on the server. Enforce a maximum character limit per message (e.g., 500 chars). Cap historical messages sent (e.g., last 10 only).

---

### 1.4 `.env` File May Be Committed to Git

**File:** `.gitignore`

Confirm that `.env` (not just `.env.local`) is in `.gitignore`. If pushed to a public GitHub repo, the `OPENROUTER_API_KEY` will be publicly exposed.

**Action:** Rename to `.env.local` (Next.js automatically excludes this from git) and verify `.gitignore` covers all `.env*` variants.

---

## 2. Performance Issues (Medium)

### 2.1 Raw img Tags Instead of Next.js Image Component

**File:** `src/components/Portfolio.tsx` (Line 70)

```tsx
// CURRENT (Unoptimized)
<img src={project.image} alt={project.title} className={styles.image} />

// BETTER
import Image from 'next/image';
<Image src={project.image} alt={project.title} fill className={styles.image} />
```

Six portfolio images are loaded without compression or format conversion, significantly hurting load times. Next.js's `Image` component automatically serves WebP format, resizes based on device, and adds lazy loading for free.

**Action:** Replace all `<img>` tags in `Portfolio.tsx` with `next/image`'s `<Image />` component.

---

### 2.2 Google Fonts Loaded Twice

**Files:** `src/app/globals.css` (Line 1) and `src/app/layout.tsx` (Lines 5-13)

```css
/* globals.css */
@import url('https://fonts.googleapis.com/css2?family=Inter...');
```
```tsx
// layout.tsx — same fonts ALSO loaded via next/font
import { Inter, Outfit } from "next/font/google";
```

Both methods load the same fonts, causing a duplicate network request and negating `next/font`'s performance benefit.

**Action:** Remove the `@import` line from `globals.css`. The `next/font` setup in `layout.tsx` is the correct, optimal approach.

---

### 2.3 Framer Motion Animations Not Respecting "Reduce Motion"

**Files:** Multiple component files

Every section uses `whileInView` with durations of 0.5-0.8 seconds. This ignores users who have "Reduce Motion" enabled in their OS accessibility settings, and can hide content on slow devices.

**Action:** Use Framer Motion's `useReducedMotion()` hook to conditionally disable animations. Shorten durations to 0.3s or less for better perceived performance.

---

## 3. Accessibility Issues (Medium)

### 3.1 Chat Messages Have No ARIA Live Region

**File:** `src/components/DigitalTwin.tsx`

When Zia replies, screen readers cannot detect the new content.

```tsx
// CURRENT
<div className={styles.messages}>

// BETTER
<div className={styles.messages} aria-live="polite" aria-label="Zia chat messages">
```

**Action:** Add `aria-live="polite"` to the messages container.

---

### 3.2 onKeyPress is Deprecated

**File:** `src/components/DigitalTwin.tsx` (Line 95)

```tsx
// CURRENT (Deprecated API)
onKeyPress={(e) => e.key === 'Enter' && handleSend()}

// CORRECT
onKeyDown={(e) => e.key === 'Enter' && handleSend()}
```

`onKeyPress` is deprecated and will eventually stop working in modern browsers.

**Action:** Replace `onKeyPress` with `onKeyDown` in the chat input.

---

### 3.3 Icon-Only Links Have No aria-label

**File:** `src/components/Contact.tsx` (Lines 29-40)

LinkedIn, GitHub, Phone, and Email links contain only icons with no readable text. Screen readers would announce "link, link, link, link" with zero context.

```tsx
// CURRENT (Inaccessible)
<a href="https://github.com/zaharsm" className={styles.socialLink}>
  <Github size={24} />
</a>

// BETTER
<a href="https://github.com/zaharsm" aria-label="GitHub Profile" className={styles.socialLink}>
  <Github size={24} aria-hidden="true" />
</a>
```

**Action:** Add descriptive `aria-label` attributes to all icon-only anchor tags in `Contact.tsx`.

---

### 3.4 Hero Section Has No id Attribute

**File:** `src/components/Hero.tsx`

Every other section has an `id` for anchor navigation. The Hero `<section>` has none, making it impossible to link directly to the top of the page.

**Action:** Add `id="home"` to the hero `<section>` element.

---

## 4. Code Quality Issues (Medium)

### 4.1 Array Index Used as key Prop

**Files:** `Portfolio.tsx`, `Skills.tsx`, `Certifications.tsx`, `Experience.tsx`

```tsx
// CURRENT (Anti-pattern)
{projects.map((project, index) => (
  <motion.div key={index} ...>
```

Using array indices as `key` props means React cannot reliably track items if they are ever reordered, added, or removed.

**Action:** Add a unique `id` field to each data object and use `key={project.id}` instead.

---

### 4.2 Contact Information Hardcoded in Multiple Files

**Files:** `Contact.tsx`, `api/chat/route.ts`

Email, phone, LinkedIn URL, and GitHub URL are duplicated across multiple files. A single change would require manual updates in at least 3 locations.

**Action:** Create a central constants file:

```typescript
// src/config/profile.ts
export const PROFILE = {
  name: "SM Zahar",
  email: "zaharswork@gmail.com",
  phone: "+918660033490",
  linkedin: "https://www.linkedin.com/in/sm-zahar/",
  github: "https://github.com/zaharsm",
};
```

Import from this file in all components that need contact details.

---

### 4.3 Unused motion Import in Contact.tsx

**File:** `src/components/Contact.tsx` (Line 5)

```tsx
import { motion } from 'framer-motion'; // Imported but never used in this file
```

**Action:** Remove the unused import. Unused imports increase bundle size and create noise for maintainers.

---

### 4.4 Footer Uses Inline Styles in page.tsx

**File:** `src/app/page.tsx` (Line 27)

```tsx
// CURRENT — inconsistent with CSS Modules pattern used everywhere else
<footer style={{ padding: '50px 0', textAlign: 'center', borderTop: '1px solid var(--glass-border)' }}>
```

Inline styles cannot be overridden, cannot use pseudo-classes, and are not reusable.

**Action:** Extract the footer into a dedicated `Footer.tsx` component with `Footer.module.css`, consistent with the project's architecture.

---

### 4.5 TypeScript Types Are Too Loose in DigitalTwin.tsx

**File:** `src/components/DigitalTwin.tsx` (Line 10)

```typescript
// CURRENT (Loose — any string is valid as a role)
useState<{ role: string; content: string }[]>

// BETTER (Strict union type catches errors at compile time)
type Message = {
  role: 'user' | 'assistant' | 'system';
  content: string;
};
useState<Message[]>
```

**Action:** Define a `Message` type and use it consistently in both `DigitalTwin.tsx` and `route.ts`.

---

## 5. SEO Issues (Low-Medium)

### 5.1 No Open Graph or Social Share Metadata

**File:** `src/app/layout.tsx`

The site has a basic title and description but no Open Graph tags. Sharing the link on LinkedIn or Twitter will show a plain text link with no rich preview card.

```typescript
// Add to the metadata export in layout.tsx:
openGraph: {
  title: "SM Zahar | Solutions Engineer",
  description: "Professional portfolio of SM Zahar...",
  url: "https://your-domain.com",
  images: [{ url: "/og-image.png", width: 1200, height: 630 }],
  type: "website",
},
twitter: {
  card: "summary_large_image",
},
```

**Action:** Add an `openGraph` and `twitter` block to the metadata export in `layout.tsx` and create an `og-image.png` in `/public`.

---

### 5.2 No robots.txt or sitemap.xml

There is no `robots.txt` to guide web crawlers and no `sitemap.xml` to assist Google indexing. Both are trivial to add in Next.js 15 via App Router file conventions.

**Action:** Create `src/app/robots.ts` and `src/app/sitemap.ts` following the Next.js documentation.

---

## Summary Table

| Priority | Issue | File(s) | Action |
|---|---|---|---|
| Critical | No API key null check | `route.ts` | Add guard before fetch call |
| Critical | No rate limiting | `route.ts` | Integrate `@upstash/ratelimit` |
| Critical | No input validation | `route.ts`, `DigitalTwin.tsx` | Validate array, cap message length |
| Critical | `.env` may be in git | `.gitignore` | Use `.env.local`, verify gitignore |
| Medium | Raw img tags | `Portfolio.tsx` | Replace with `next/image` |
| Medium | Duplicate font loading | `globals.css` | Remove `@import` line |
| Medium | No Reduce Motion support | All animated components | Use `useReducedMotion()` |
| Medium | No ARIA live region | `DigitalTwin.tsx` | Add `aria-live="polite"` |
| Medium | `onKeyPress` deprecated | `DigitalTwin.tsx` | Replace with `onKeyDown` |
| Medium | Icon links not accessible | `Contact.tsx` | Add `aria-label` to all icon links |
| Medium | Hero section has no `id` | `Hero.tsx` | Add `id="home"` to section |
| Medium | Array index as `key` | Multiple components | Use unique ID fields as keys |
| Medium | Hardcoded contact info | Multiple files | Centralise in `src/config/profile.ts` |
| Low | Unused `motion` import | `Contact.tsx` | Remove the import |
| Low | Inline styles in footer | `page.tsx` | Extract into `Footer.tsx` component |
| Low | Loose TypeScript types | `DigitalTwin.tsx` | Define `Message` type union |
| Low | No Open Graph metadata | `layout.tsx` | Add `openGraph` metadata block |
| Low | No sitemap / robots.txt | (missing) | Add via Next.js App Router conventions |

---

*This review was conducted against the source files as they exist on May 10, 2026. No code changes were made as part of this review.*
