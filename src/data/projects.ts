type ProjectScreenshot = {
  src: string;
  alt: string;
  caption?: string;
  wide?: boolean;
};

export type ProjectMetric = {
  value: string;
  label: string;
};

export type ProjectGroup = 'edtech' | 'b2b-tools' | 'mobile' | 'web-media';

export type Project = {
  slug: string;
  name: string;
  category: string;
  serviceTag: string;
  groups: ProjectGroup[];
  featured?: boolean;
  marquee?: boolean;
  url: string;
  urlLabel?: string;
  heroImage: string;
  stack: string[];
  summary?: string;
  metrics?: ProjectMetric[];
  problem: string;
  built: string;
  outcome: string;
  highlights?: string[];
  screenshots: ProjectScreenshot[];
  mobileScreenshots?: ProjectScreenshot[];
};

export const projects: Project[] = [
  {
    slug: 'havanacademy',
    name: 'Havan Academy',
    category: 'Multi-Program LMS & Mobile App',
    serviceTag: 'Full-Stack Web, Mobile & Video Infra',
    groups: ['edtech', 'mobile'],
    featured: true,
    marquee: true,
    url: 'https://havanacademy.com',
    heroImage: '/projects/havanacademy/hero.png',
    stack: [
      'Laravel',
      'MySQL',
      'Flutter',
      'Cloudflare Workers',
      'R2',
      'D1',
      'FFmpeg',
      'Tailwind CSS',
    ],
    metrics: [
      { value: '15,686', label: 'Registered students' },
      { value: '6,080', label: 'Paid users' },
      { value: '39%', label: 'Purchase rate' },
      { value: '590+', label: 'Passing tests' },
    ],
    summary:
      'Scaled Havan Academy’s web LMS, Flutter Android app, encrypted HLS video pipeline, and Telegram referral growth engine across 12+ universities.',
    problem:
      'Thousands of Ethiopian university students needed courses, lecture notes, timed exams, and live competitions that hold up on low-bandwidth mobile networks without video piracy, stalled uploads, or manual approval bottlenecks.',
    built:
      'Led full-stack web, mobile API, and edge video infrastructure across Laravel, MySQL, and a Flutter Android app (com.havan.app). Built 5 MB chunked faststart uploads to bypass Cloudflare POST ceilings, a Cloudflare Worker/R2/D1 encrypted HLS pipeline, pre-computed entitlement tables, timed competitions with standard ranking, and a co-built Telegram referral bot.',
    outcome:
      'Scaled to 15,686 registered students and 6,080 paid users (39% purchase rate) across 12+ universities. The Telegram referral bot drove 17,000+ subscribers and 4,500+ invites in six months, backed by 590 passing automated tests (2,824 assertions).',
    highlights: [
      'Chunked 5 MB faststart upload pipeline bypassing PHP limits and Cloudflare 100 MB POST ceilings, paired with encrypted HLS edge streaming (151 MB MP4 compressed to 32 MB across 129 segments).',
      'Materialized package entitlement reconciliation (access:reconcile) so catalog updates propagate automatically while honoring explicit admin revocations.',
      'Server-authoritative competitions engine (MCQ, True/False, Matching, KaTeX/SVG) with zero pre-submit key leakage, offline bulk submit, and tie-broken rankings (154 domain tests).',
      'Frozen backward-compatible /api/* contract powering the live Flutter Android app with HMAC-signed partner webhooks and transaction-locked orders.',
    ],
    screenshots: [
      {
        src: '/projects/havanacademy/hero.png',
        alt: 'Havan Academy web dashboard and Android app poster',
        caption: 'Unified student experience across web LMS and live Android app.',
      },
      {
        src: '/projects/havanacademy/admin-dashboard.png',
        alt: 'Havan Academy admin dashboard showing live reach and conversion metrics',
        caption: 'Admin console tracking 15,686 registered students, 6,080 paid users (39% conversion), granted entitlements, and top campuses.',
        wide: true,
      },
      {
        src: '/projects/havanacademy/dashboard.png',
        alt: 'Havan Academy My Courses dashboard',
        caption: 'My Courses dashboard displaying two full rows of enrolled courses and live progress.',
      },
      {
        src: '/projects/havanacademy/course-detail.png',
        alt: 'Havan Academy course detail and payment rails',
        caption: 'Course overview with unlocked entitlement state and CBE / Telebirr payment rails.',
      },
      {
        src: '/projects/havanacademy/exam-center.png',
        alt: 'Havan Academy Exam Center catalog',
        caption: 'Filterable Exam Center spanning Freshman, EUEE, UAT, COC, GAT, SAT, and Exit tracks.',
      },
      {
        src: '/projects/havanacademy/admin-curriculum.png',
        alt: 'Havan Academy freshman curriculum mapper across 76 campuses',
        caption: 'Campus-level freshman curriculum mapper covering 76 universities with Social/Natural toggles and Excel import/export.',
      },
      {
        src: '/projects/havanacademy/admin-lessons.png',
        alt: 'Havan Academy course video lessons manager',
        caption: 'Video lesson pipeline showing encoded sizes, durations, and linked question and note counts per lecture.',
      },
      {
        src: '/projects/havanacademy/admin-competition.png',
        alt: 'Havan Academy competition builder and question bank',
        caption: 'Competition builder showing timed test configuration, 57 live attempts, and highlighted answer validation.',
      },
    ],
    mobileScreenshots: [
      {
        src: '/projects/havanacademy/app-home.png',
        alt: 'Havan Academy Android app home screen',
        caption: 'Home feed with quick access to packages, courses, and exams.',
      },
      {
        src: '/projects/havanacademy/app-learning.png',
        alt: 'Havan Academy Android app learning hub',
        caption: 'My Learning hub with unlocked packages and offline access.',
      },
      {
        src: '/projects/havanacademy/app-explore.png',
        alt: 'Havan Academy Android app explore screen',
        caption: 'Topic discovery across Freshman, Entrance, UAT, and GAT.',
      },
      {
        src: '/projects/havanacademy/app-competitions.png',
        alt: 'Havan Academy Android app competitions screen',
        caption: 'Live and completed competitions with scores and rankings.',
      },
    ],
  },
  {
    slug: 'freshmanexam',
    name: 'FreshmanExam',
    category: 'Multi-University Exam & Commerce Platform',
    serviceTag: 'Web Platform & Technical SEO',
    groups: ['edtech'],
    featured: true,
    marquee: true,
    url: 'https://freshmanexam.com',
    heroImage: '/projects/freshmanexam/hero.png',
    stack: ['Laravel', 'MySQL', 'Vite', 'Tailwind CSS', 'PHPUnit'],
    metrics: [
      { value: '14,172+', label: 'Exam questions' },
      { value: '8.35K', label: 'Google clicks (3 mo)' },
      { value: '32.1%', label: 'Organic CTR (#4.0 avg)' },
      { value: '436+', label: 'Automated tests' },
    ],
    problem:
      'University freshman past papers were scattered across group chats and inconsistent PDFs, with no structured way to filter by campus, course, or chapter, or to safely verify manual transfer payments without exposing receipts.',
    built:
      'Built an isolated, SEO-driven Laravel platform cataloging midterm and final exams across 43 Ethiopian universities. Engineered hierarchical 4-tier bundle entitlements, validated CSV question imports with SVG sanitization and math rendering, server-authoritative first-wins grading, and private payment proof storage outside the web root.',
    outcome:
      'Reached 8.35K organic Google Search clicks and 26K impressions in three months (32.1% CTR, #4.0 average position) via programmatic university/subject XML sitemaps and canonical hygiene. Live catalog holds 14,172+ questions across 43 universities.',
    highlights: [
      'Programmatic university and subject XML sitemaps, strict canonical hygiene, and noindex isolation for authenticated dashboards.',
      'Deterministic 4-tier entitlement resolution (global_bundle → subject_global → university_bundle → subject_university) with idempotent order grants.',
      'Private payment proof storage kept completely outside public/ with scheduled 365-day retention cleanup.',
      'Validated CSV import pipeline (headers → preview → batch → approve) with SVG sanitization and zero client-side answer keys pre-submit.',
    ],
    screenshots: [
      {
        src: '/projects/freshmanexam/hero.png',
        alt: 'FreshmanExam university grid and math logic runner poster',
        caption: 'University directory paired with the active propositional logic exam runner.',
      },
      {
        src: '/projects/freshmanexam/admin-dashboard.png',
        alt: 'FreshmanExam admin operations dashboard',
        caption: 'Operations dashboard unifying 8,373 students, 1,031 paid accounts, 7-day revenue trends, review queues, and campus distribution.',
        wide: true,
      },
      {
        src: '/projects/freshmanexam/universities.png',
        alt: 'FreshmanExam university directory',
        caption: 'Campus directory with verified course and chapter counts across Ethiopian universities.',
      },
      {
        src: '/projects/freshmanexam/exams.png',
        alt: 'FreshmanExam active math quiz runner',
        caption: 'Interactive quiz runner with symbolic math notation, question palette, and bookmarking.',
      },
      {
        src: '/projects/freshmanexam/leaderboard.png',
        alt: 'FreshmanExam live student leaderboard',
        caption: 'First-wins accuracy leaderboard driving daily student engagement.',
      },
      {
        src: '/projects/freshmanexam/admin-math-builder.png',
        alt: 'FreshmanExam exam builder with rendered KaTeX equation',
        caption: 'Hierarchical university-to-exam question builder with live KaTeX math rendering and structured parts.',
      },
      {
        src: '/projects/freshmanexam/admin-import-review.png',
        alt: 'FreshmanExam CSV import validation staging view',
        caption: 'CSV import review pipeline flagging chapter mismatches across 54 staged questions before publishing.',
      },
      {
        src: '/projects/freshmanexam/admin-universities.png',
        alt: 'FreshmanExam multi-university catalog directory',
        caption: 'Multi-university catalog tracking official crests, course totals, chapters, and question volume per campus.',
      },
    ],
  },
  {
    slug: 'uatmodel',
    name: 'UAT Model',
    category: 'CBT Exam Simulation Suite',
    serviceTag: 'Web Platform & Exam Engine',
    groups: ['edtech'],
    featured: true,
    marquee: true,
    url: 'https://uatmodel.com',
    heroImage: '/projects/uatmodel/hero.png',
    stack: ['Laravel', 'MySQL', 'TypeScript', 'Tailwind CSS'],
    metrics: [
      { value: '8,535+', label: 'Registered accounts' },
      { value: '6,094+', label: 'Completed sittings' },
      { value: '1,806+', label: 'Paid orders' },
      { value: '4.1K', label: 'Google clicks (#5.6)' },
    ],
    problem:
      'Students sitting Addis Ababa University’s Undergraduate Admission Test prepared from static paper packs and chat PDFs, none of which train them for a 150-minute computer-based exam hall.',
    built:
      'Built a full CBT simulation suite at uatmodel.com (plus multi-tenant scoping shared with sibling exam brands) featuring server-managed section timers, topic analytics, B2B school/NGO seat assignment, and SQL window-function leaderboards.',
    outcome:
      'Serves 8,535+ registered accounts (8,401 students, 52 schools, 11 NGOs), 6,094+ completed sittings across 2,529 questions, and 1,806+ approved orders. Organic SEO reached 4.1K Google clicks at #5.6 average rank.',
    highlights: [
      'Multi-tenant site-scoping layer letting uatmodel.com, gatmodel, and modelexam.et share a database safely with per-site pricing, publish states, and prefix-guarded uploads.',
      'Replaced in-PHP leaderboard grouping with SQL ROW_NUMBER() window functions and cursor-paginated infinite scroll.',
      'B2B cohort tools for 52 schools and 11 NGOs to assign seats and track student progress across exam tracks.',
    ],
    screenshots: [
      {
        src: '/projects/uatmodel/hero.png',
        alt: 'UAT Model CBT simulation runner and math review poster',
        caption: 'Live timed CBT simulation paired with rendered math answer review.',
      },
      {
        src: '/projects/uatmodel/packages.png',
        alt: 'UAT Model active CBT simulation runner',
        caption: 'Full-length timed CBT hall with sectioned navigation palette (questions 1 to 62).',
      },
      {
        src: '/projects/uatmodel/leaderboard.png',
        alt: 'UAT Model Hall of Fame leaderboard',
        caption: 'Window-function leaderboard highlighting top performers across national simulations.',
      },
    ],
  },
  {
    slug: 'entrancemodel',
    name: 'Entrance Model',
    category: 'ESSLCE Exam Prep Web, API & Android App',
    serviceTag: 'Full-Stack Web & Offline-First Mobile',
    groups: ['edtech', 'mobile'],
    featured: true,
    marquee: true,
    url: 'https://entrancemodel.com',
    heroImage: '/projects/entrancemodel/hero.png',
    stack: ['Laravel', 'MariaDB', 'Flutter', 'Dart', 'Drift (SQLite)', 'Riverpod', 'Firebase FCM'],
    metrics: [
      { value: '106', label: 'Flutter Dart files' },
      { value: '50', label: 'Synced API revs' },
      { value: '47 KB', label: 'Hero WebP (from 1 MB)' },
      { value: '80', label: 'Backend + mobile tests' },
    ],
    problem:
      'Ethiopian Grade 12 Natural and Social Science students often study on intermittent mobile connections and need realistic ESSLCE model exams, math-heavy notes, and progress tracking that work reliably offline.',
    built:
      'Architected the Laravel web platform, REST API (/api/v1), and offline-first Flutter Android app (com.entrancemodel.app). Modeled official EAES booklet structures (Exam → Part → Group → Question), shipped Drift/SQLite local persistence, native LaTeX math and PDF note viewers, and FCM topic push notifications, coordinated through a living cross-repo API contract.',
    outcome:
      'Delivered a fast, unified web and Android exam prep system with 15 Flutter feature modules, 34 mobile test files, 46 backend test files, and a disciplined performance pass that cut hero weight by 95% (1,052 KB PNG to 47 KB WebP).',
    highlights: [
      'Cross-repo bridge (EntranceModelContext) tracking 50 revisions of API contracts between backend and Flutter teams.',
      'Structured EAES exam schema supporting reading passages, shared diagrams, LaTeX math, and clean simulation vs. practice separation.',
      'Offline-first Drift (SQLite) storage in Flutter with bundled mock preview fixtures for zero-backend UI work and CI testing.',
      'Performance pass on shared hosting: event-invalidated SiteCache, --classmap-authoritative, pre-generated payment thumbnails, and link prefetching.',
    ],
    screenshots: [
      {
        src: '/projects/entrancemodel/hero.png',
        alt: 'Entrance Model full web hero and Android app poster',
        caption: 'Full ESSLCE web platform paired with the offline-first Flutter Android app.',
      },
      {
        src: '/projects/entrancemodel/web-hero.png',
        alt: 'Entrance Model full landing hero',
        caption: 'Unclipped landing hero with headline, stream actions, and custom ESSLCE illustration.',
      },
      {
        src: '/projects/entrancemodel/admin-exams.png',
        alt: 'Entrance Model admin exams catalog split by stream',
        caption: 'Admin exam catalog organized by Natural Science and Social Science with live exam and question counts.',
      },
      {
        src: '/projects/entrancemodel/admin-exam-builder.png',
        alt: 'Entrance Model Grade 12 entrance exam builder with KaTeX math',
        caption: 'Grade 12 exam editor mirroring official ESSLCE instruction blocks, parts, and rendered KaTeX equations.',
      },
      {
        src: '/projects/entrancemodel/admin-blogs.png',
        alt: 'Entrance Model admin editorial CMS with published study guides',
        caption: 'Editorial CMS for publishing illustrated ESSLCE study guides and platform announcements.',
      },
    ],
    mobileScreenshots: [
      {
        src: '/projects/entrancemodel/app-home.png',
        alt: 'Entrance Model Android app home screen',
        caption: 'Stream-aware home screen with quick shortcuts to exams, notes, and blogs.',
      },
      {
        src: '/projects/entrancemodel/app-learning.png',
        alt: 'Entrance Model Android app learning hub',
        caption: 'Subject grid showing available exams and free tiers per stream.',
      },
    ],
  },
  {
    slug: 'agaholding',
    name: 'AGA Holding',
    category: 'B2B Sales Network & Commission Ledger',
    serviceTag: 'Full-Stack Financial Ops Platform',
    groups: ['b2b-tools'],
    featured: true,
    marquee: true,
    url: 'https://agaholding.org',
    heroImage: '/projects/agaholding/hero.png',
    stack: ['Laravel 13', 'Inertia 3', 'React 19', 'TypeScript', 'PostgreSQL', 'Tailwind CSS 4', 'Pest'],
    metrics: [
      { value: '55', label: 'PHP test files' },
      { value: '3', label: 'Segregated partner roles' },
      { value: 'L7', label: 'Larastan static analysis' },
      { value: 'UTC+3', label: 'Server-derived periods' },
    ],
    problem:
      'A multi-hub B2B sales network relied on manual spreadsheets to track deliveries, hub price overrides, and partner commissions, exposing operations to double-payouts, overlapping assignments, and accidental cross-role data leaks.',
    built:
      'Engineered an invite-only commercial ledger using Laravel 13, Inertia 3, React 19, and PostgreSQL. Enforced role isolation across Owner, Networker, and Distributor accounts, built phone-first Ethiopian E.164 authentication, added immutable audit logging, and automated backup plus scratch-DB restore drills.',
    outcome:
      'Replaced fragile manual reconciliation with race-free database enforcement, SHA-256 verified backups, and an automated aga:reconcile financial integrity command run on every deploy.',
    highlights: [
      'PL/pgSQL BEFORE INSERT OR UPDATE trigger using pg_advisory_xact_lock + native daterange overlap checks, replacing btree_gist on constrained cPanel PostgreSQL 13.',
      'Double-payout prevention via FOR UPDATE row locks, snapshotted effective unit prices, round_half_up(..., 2) math, and append-only audit logs.',
      'Full delivery lifecycle state machine (submitted → confirmed → cancelled → needs settlement → settled) with company deactivation guards.',
      'Phone-first Ethiopian auth (+251, 09, 9... normalized to E.164) and single-use expiring partner invite links.',
    ],
    screenshots: [
      {
        src: '/projects/agaholding/hero.png',
        alt: 'AGA Holding commissions and sales reports ledger poster',
        caption: 'Partner commissions and hub sales ledger built on immutable PostgreSQL triggers.',
      },
      {
        src: '/projects/agaholding/commissions.png',
        alt: 'AGA Holding commissions due and payment history',
        caption: 'Double-payout-safe settlement queue with role tags and full payment history.',
      },
      {
        src: '/projects/agaholding/sales-ledger.png',
        alt: 'AGA Holding AAU hub sales reports ledger',
        caption: 'Hub sales report tracking approved, rejected (with audit reason), and cancelled entries.',
      },
      {
        src: '/projects/agaholding/company-catalog.png',
        alt: 'AGA Holding EKP company catalog and hubs',
        caption: 'Portfolio company catalog with base pricing, statuses, and associated operational hubs.',
      },
      {
        src: '/projects/agaholding/companies.png',
        alt: 'AGA Holding companies directory',
        caption: 'Multi-company portfolio directory across educational, FMCG, and development units.',
      },
    ],
  },
  {
    slug: 'pulltalk',
    name: 'PullTalk',
    category: 'Open-Source Video Code Review Extension',
    serviceTag: 'Chrome Extension & Media Engineering',
    groups: ['b2b-tools'],
    marquee: true,
    url: 'https://github.com/pulltalk/pulltalk-extension',
    urlLabel: 'View on GitHub',
    heroImage: '/projects/pulltalk/hero.png',
    stack: ['TypeScript', 'Chrome MV3', 'ffmpeg.wasm', 'MediaPipe', 'Firebase', 'Vitest'],
    metrics: [
      { value: '103', label: 'Automated tests' },
      { value: '91.2%', label: 'TypeScript codebase' },
      { value: 'MIT', label: 'Open-source license' },
      { value: '83', label: 'Typed source modules' },
    ],
    problem:
      'Explaining nuanced UI bugs or architecture trade-offs inside GitHub and GitLab pull request comments takes long text threads or external video tools that break review flow.',
    built:
      'Built an open-source Manifest V3 Chrome extension that injects a Record control directly inside GitHub/GitLab PR comment boxes. Features a real-time Canvas compositor (tab, window, screen crop, camera PiP, MediaPipe background segmentation), push-to-talk audio, live annotations in a Shadow DOM capsule, client-side ffmpeg.wasm trimming, and Firebase Cloud Functions transcoding.',
    outcome:
      'Shipped v1.0.0 Beta under MIT license with 83 TypeScript modules, 15 Vitest suites (103 tests), resilient MV3 worker recovery, and strict immutable Firebase Storage rules.',
    highlights: [
      'Real-time Canvas compositor with cursor ring, click pulses, zoom, spotlight, draw/arrow/text annotations, and MediaPipe AI virtual background.',
      'MV3-resilient session handoff surviving service worker sleep via chrome.storage.session and IndexedDB blob transfer.',
      'Dual-path video pipeline: client-side ffmpeg.wasm two-pass trim with VP9 → VP8 → VP8+scale OOM fallback retries plus optional Cloud Function transcoding.',
      'Zero-friction SPA injection via MutationObserver that formats PR blockquotes and enforces <100 MB video/* immutable storage rules.',
    ],
    screenshots: [
      {
        src: '/projects/pulltalk/hero.png',
        alt: 'PullTalk GitHub repository overview',
        caption: 'Open-source MIT repository at github.com/pulltalk/pulltalk-extension.',
      },
      {
        src: '/projects/pulltalk/readme.png',
        alt: 'PullTalk README documentation',
        caption: 'Architecture and feature documentation covering MV3 capture, annotations, and ffmpeg.wasm.',
      },
    ],
  },
  {
    slug: 'povet',
    name: 'POV.ET',
    category: 'Ethiopian Photography Archive',
    serviceTag: 'Web & Media Pipeline',
    groups: ['web-media'],
    marquee: true,
    url: 'https://povet.vercel.app',
    heroImage: '/projects/povet/hero.png',
    stack: ['Next.js', 'TypeScript', 'PostgreSQL', 'Prisma', 'Cloudflare R2', 'Vercel'],
    metrics: [
      { value: '1,049', label: 'Archived photos' },
      { value: '163', label: 'Contributor categories' },
    ],
    problem:
      'A photography community was sharing strong work in Telegram, but nothing stayed archived, searchable, or easy to share outside the group.',
    built:
      'POV.ET syncs Telegram submissions into a public gallery with contributor profiles, tags, Cloudflare R2 object storage, and pages built for search and social sharing.',
    outcome:
      '1,049 photos across 163 contributor categories, imported automatically. The community has a permanent home for the work instead of a disappearing chat feed.',
    screenshots: [
      {
        src: '/projects/povet/hero.png',
        alt: 'POV.ET archival masonry grid and mobile app poster',
        caption: 'Community photography archive synced automatically from Telegram to web and mobile.',
      },
      {
        src: '/projects/povet/masonry.png',
        alt: 'POV.ET community photography masonry feed',
        caption: 'Editorial masonry grid showcasing everyday Ethiopian photography with contributor handles.',
      },
      {
        src: '/projects/povet/explore.png',
        alt: 'POV.ET explore page',
        caption: 'Explore view for browsing the archive.',
      },
      {
        src: '/projects/povet/post.png',
        alt: 'POV.ET photo post page',
        caption: 'Multi-photo posts with captions and tags.',
      },
      {
        src: '/projects/povet/image-detail.png',
        alt: 'POV.ET single image detail view',
        caption: 'Full-screen view with location, hashtags, and related shots.',
      },
    ],
  },
  {
    slug: 'kiduspetros',
    name: 'Kidus Petros Gibi Gubae',
    category: 'Church Website & Custom CMS',
    serviceTag: 'Web Development & CMS',
    groups: ['web-media'],
    url: 'https://kiduspetros.com',
    heroImage: '/projects/kiduspetros/hero.png',
    stack: ['Next.js', 'TypeScript', 'Node.js', 'Express', 'MongoDB', 'Cloudinary'],
    metrics: [
      { value: '3', label: 'Independent staff admins' },
      { value: '0', label: 'Dev dependency for edits' },
    ],
    problem:
      'The organization needed a public site their team could keep current without hiring a developer for every event photo or schedule change.',
    built:
      'Built the public website, technical SEO/OG metadata, and a custom admin portal so staff can publish events, manage Cloudinary gallery media, and respond to contact submissions independently.',
    outcome:
      'Three administrators now handle day-to-day updates independently. The church owns the site and the content, with zero ongoing dev dependency.',
    screenshots: [
      {
        src: '/projects/kiduspetros/hero.png',
        alt: 'Kidus Petros public gallery and custom admin CMS poster',
        caption: 'Public community gallery paired with the custom staff admin portal.',
      },
      {
        src: '/projects/kiduspetros/home.png',
        alt: 'Kidus Petros Gibi Gubae homepage',
        caption: 'Bilingual public homepage and navigation.',
      },
      {
        src: '/projects/kiduspetros/about.png',
        alt: 'Kidus Petros about page',
        caption: 'About page detailing mission and organization history.',
      },
      {
        src: '/projects/kiduspetros/gallery.png',
        alt: 'Kidus Petros public photo gallery',
        caption: 'Public gallery with filters for holidays, services, and community events.',
      },
      {
        src: '/projects/kiduspetros/admin.png',
        alt: 'Kidus Petros admin CMS',
        caption: 'Admin portal where staff upload and manage gallery images independently.',
      },
    ],
  },
  {
    slug: 'brije',
    name: 'Brije',
    category: 'Brand–Creator Marketplace',
    serviceTag: 'Full-Stack Web Marketplace',
    groups: ['web-media', 'b2b-tools'],
    url: 'https://brije.vercel.app',
    heroImage: '/projects/brije/hero.png',
    stack: ['React', 'TypeScript', 'Supabase', 'Tailwind CSS'],
    problem:
      'Brands and creators were coordinating paid campaigns over DMs with no shared record of applications, approvals, or ongoing conversations.',
    built:
      'A two-sided marketplace with TikTok verification, synced creator profiles, campaign workflows, and in-app messaging for both sides.',
    outcome:
      'Discovery, applications, and campaign chat now live in one place instead of scattered threads and spreadsheets.',
    screenshots: [
      {
        src: '/projects/brije/hero.png',
        alt: 'Brije marketplace landing and creator dashboard poster',
        caption: 'Two-sided brand–creator discovery paired with the creator invitations dashboard.',
      },
      {
        src: '/projects/brije/brand-dashboard.png',
        alt: 'Brije brand dashboard',
        caption: 'Brand view for campaigns and creator recommendations.',
      },
      {
        src: '/projects/brije/creator-dashboard.png',
        alt: 'Brije creator dashboard',
        caption: 'Creator view with TikTok sync, engagement stats, and campaign invitations.',
      },
    ],
  },
];

export const getProjectBySlug = (slug: string) =>
  projects.find((project) => project.slug === slug);

export const featuredHomeProjects = projects.filter((project) => project.featured);
export const marqueeProjects = projects.filter((project) => project.marquee);
