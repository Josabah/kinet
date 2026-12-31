# Kinet Portfolio Inventory (Verified Sources)

Last updated: 2026-12-29

All metrics and engineering claims below come strictly from:
- Yosef Abay Belihun CV (attached 2026-12-29)
- Local source repositories under `/Users/josaba/Projects/`
- Live browser captures at `1440×900` (`research/captures/web-*.png`)
- Live ADB captures on Samsung `SM_A075F` (`research/captures/havan-*.png`, `entrancemodel-*.png`)

---

## 1. Havan Academy (`havanacademy`)
- **URL:** `https://havanacademy.com`
- **Role:** Lead Full-Stack Engineer (05/2025 – Present · Remote)
- **Local Repo:** `/Users/josaba/Projects/clients/havanacademy` (private) · 149 commits · 214 PHP files · 71 test files
- **Stack:** Laravel 10, MySQL, Sanctum, Vite, Tailwind CSS, Flutter (`com.havan.app`), Cloudflare Workers/R2/D1, FFmpeg, Chapa, Node.js/FCM
- **Verified Metrics:**
  - **12,150+ students**, **4,007 paying learners** (**41.7% recent conversion**), **3,338+ paid orders** across **12+ universities** (CV)
  - **17,000+ subscribers** in 6 months via co-built Telegram referral bot (**4,500+ invites**) (CV)
  - **590 passing automated tests** (2,824 assertions) in `CODE_QUALITY_REPORT.md` (154 tests in competitions domain)
  - **399 MP4 lesson videos (~25 GB)** managed on origin; HLS pilot shrunk **151 MB MP4 → 32 MB HLS (129 segments)**
- **Deep Technical Highlights:**
  - 5 MB chunked faststart upload pipeline bypassing PHP limits and Cloudflare's 100 MB POST ceiling
  - Cloudflare Worker + R2 + D1 encrypted HLS streaming with signed 2h playlist tokens and IP rate-limit autoban
  - Materialized package entitlement table (`access:reconcile`) with explicit admin revocation preservation
  - Server-authoritative timed competitions with standard competition ranking (1, 2, 2, 4) and offline bulk submit
  - Frozen backward-compatible `/api/*` contract powering the Flutter Android app (`com.havan.app`)
- **Assets saved in `public/projects/havanacademy/`:**
  - `hero.png`, `exam-center.png`, `app-home.png`, `app-learning.png`, `app-explore.png`, `app-competitions.png`

---

## 2. FreshmanExam (`freshmanexam`)
- **URL:** `https://freshmanexam.com`
- **Role:** Lead Full-Stack Engineer
- **Local Repo:** `/Users/josaba/Projects/clients/freshmanexam` · 73 commits · 147 PHP files · 54 test files
- **Stack:** Laravel 10, MySQL, Vite, Tailwind CSS, PHPUnit
- **Verified Metrics:**
  - **8.35K Google Search clicks**, **26K impressions in 3 months** (**32.1% CTR**, **#4.0 avg position**) (CV)
  - **14,172+ questions** and **43 universities** live on homepage (`freshmanexam.com`, captured 2026-12-29)
  - **436+ automated tests** (CV)
- **Deep Technical Highlights:**
  - Programmatic university/subject XML sitemaps, canonical hygiene, and `noindex` dashboard isolation
  - Hierarchical 4-tier entitlement resolution (`global_bundle → subject_global → university_bundle → subject_university`)
  - Validated CSV importer, SVG sanitization, math rendering, and server-authoritative first-wins grading
  - Private payment proof storage outside web root with 365-day scheduled retention cleanup
- **Assets saved in `public/projects/freshmanexam/`:**
  - `hero.png`, `universities.png`, `exams.png`

---

## 3. UAT Model (`uatmodel`)
- **URL:** `https://uatmodel.com`
- **Local Repo:** `/Users/josaba/Projects/clients/uatmodel` (37 commits)
- **Stack:** Laravel 12, MySQL, TypeScript, Tailwind CSS
- **Verified Metrics:**
  - **8,535+ accounts** (8,401 students, 52 schools, 11 NGOs)
  - **6,094+ completed sittings** · **1,806+ paid orders** · **2,529 questions**
  - **4.1K Google Search clicks (#5.6 avg rank)** via JSON-LD and SEO pages (CV)
- **Deep Technical Highlights:**
  - Multi-tenant site-scoping architecture allowing `uatmodel.com`, `gatmodel`, and `modelexam.et` to share a DB safely
  - SQL `ROW_NUMBER()` window-function leaderboard replacing in-PHP grouping with cursor pagination
- **Assets saved in `public/projects/uatmodel/`:**
  - `hero.png`, `packages.png`, `leaderboard.png`, `review-math.png`

---

## 4. Entrance Model (`entrancemodel`)
- **URL:** `https://entrancemodel.com`
- **Local Repos:** `/Users/josaba/Projects/clients/EntranceModel` (60 commits) + `/Users/josaba/Projects/clients/EntranceModel App` (19 commits, 106 Dart files, 15 modules, 34 test files) + `/Users/josaba/Projects/EntranceModelContext` (50-rev API/mobile contract)
- **Stack:** Laravel 10, MariaDB, Sanctum, Flutter, Dart, Drift (SQLite), Riverpod, FCM
- **Deep Technical Highlights:**
  - Structured EAES exam schema (`Exam → Part → Group → Question`) supporting reading passages, shared diagrams, and LaTeX math
  - Performance discipline: hero compressed `1,052 KB PNG → 47 KB WebP`, `SiteCache` invalidation, `--classmap-authoritative`, pre-generated payment-proof thumbnails, speculation link prefetching
  - Offline-first Flutter app with Drift/SQLite persistence, native LaTeX (`flutter_math_fork`), embedded PDF viewer, and bundled mock preview mode
  - Cross-repo living contract (`EntranceModelContext`) tracking 50 revisions between backend API and Flutter app
- **Assets saved in `public/projects/entrancemodel/`:**
  - `hero.png`, `app-home.png`, `app-learning.png`

---

## 5. AGA Holding (`agaholding`)
- **URL:** `https://agaholding.org` (invite-only login gate)
- **Local Repo:** `/Users/josaba/Projects/clients/aga-holding-mvp/aga-holding` · GitHub: `Josabah/aga-holding` (private) · 30 commits · 55 PHP test files · 184 TS/TSX files
- **Stack:** Laravel 13, Inertia 3, React 19, TypeScript, Tailwind CSS 4, PostgreSQL 18 (prod 13.23), Larastan L7, Pest 5, Playwright
- **Deep Technical Highlights:**
  - PL/pgSQL `pg_advisory_xact_lock` + `daterange` overlap trigger replacing `btree_gist` on constrained cPanel PostgreSQL 13
  - Double-payout prevention via `FOR UPDATE` row locks, server-derived UTC+3 business periods, snapshotted prices, and immutable audit log
  - Read-only `aga:reconcile` integrity check run on every deploy + SHA-256 `pg_dump` backup & scratch restore drills
  - Phone-first Ethiopian E.164 auth and strictly role-segregated views (Owner, Networker, Distributor)
- **Assets saved in `public/projects/agaholding/`:**
  - `hero.png` (login), `contact.png` (public contact form). *Authenticated Owner/Hub dashboard screenshot pending user sign-in.*

---

## 6. PullTalk (`pulltalk`)
- **URL:** `https://github.com/pulltalk/pulltalk-extension` (Open Source, MIT)
- **Local Repo:** `/Users/josaba/Projects/products/PullTalk` · 29 commits · 83 TS/TSX files · 15 Vitest test files (**103 tests**, CV)
- **Stack:** TypeScript 5.2 (91.2% of repo), Chrome Extensions MV3, Vite 7, `ffmpeg.wasm`, MediaPipe Selfie Segmentation, Firebase (Auth, Storage, Firestore, Cloud Functions)
- **Deep Technical Highlights:**
  - Real-time Canvas compositor (tab/window/screen/region crop + camera PiP + MediaPipe background) with push-to-talk Web Audio and live drawing/text/arrow annotations in a Shadow DOM capsule
  - MV3-resilient session handoff surviving service worker sleep via `chrome.storage.session` + IndexedDB blob transfer
  - Dual-path media pipeline: in-browser `ffmpeg.wasm` two-pass trim with `VP9 → VP8 → VP8+scale` OOM fallbacks, plus optional Firebase Cloud Functions server transcode
  - MutationObserver GitHub/GitLab PR injection inserting formatted video blockquotes with immutable Firebase Storage rules (`<100 MB`, `video/*` only)
- **Assets saved in `public/projects/pulltalk/`:**
  - `hero.png` (repo overview), `readme.png` (README & features)

---

## 7. Existing Portfolio Case Studies (already in `src/data/projects.ts`)
- **Kidus Petros Gibi Gubae** (`kiduspetros.com`) — Next.js, TypeScript, Node.js, Express, MongoDB, Cloudinary; 3 staff manage content independently
- **POV.ET** (`povet.vercel.app`) — Next.js, TypeScript, PostgreSQL, Prisma, Cloudflare R2; 1,049 photos across 163 contributor categories synced automatically from Telegram
- **Unscripted Codes** (`unscriptedcodes.me`) — React, TypeScript, Express, PostgreSQL, Stripe
- **Brije** (`brije.vercel.app`) — React, TypeScript, Supabase, Tailwind CSS
