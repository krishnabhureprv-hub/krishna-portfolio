export const PERSONAL_INFO = {
  name: 'Krishna Bhure',
  shortName: 'Krishna',
  role: 'Product & Systems Engineer',
  headline: 'Engineering End-to-End Web, Mobile & Hardware-Connected Products.',
  subtitle:
    'I architect and ship complete production systems—from zero-server multi-tenant ERPs and B2B CRMs to offline-first POS apps and on-device AI imaging platforms.',
  availability: 'Available for Select Product Builds',
  email: 'krishnabhure.prv@gmail.com',
  phone: '+91 9322749473',
  whatsapp: '919322749473',
  location: 'Pune / Navi Mumbai, India',
  birthDate: '2004-09-06',
  languages: ['English', 'Hindi', 'Marathi'],
  resumeUrl: '/krishna_bhure_CV.pdf',
  githubUrl: 'https://github.com/krishnabhureprv-hub',
  linkedinUrl: 'https://www.linkedin.com/in/krishna-bhure-803a2323b/',
};

export const NAV_LINKS = [
  { id: 'projects', label: 'Work' },
  { id: 'capabilities', label: 'Capabilities' },
  { id: 'experience', label: 'Experience' },
  { id: 'about', label: 'About' },
  { id: 'contact', label: 'Contact' },
];

export const HERO_PROOF_STATS = [
  {
    value: '4+',
    label: 'Full-Scale Products Shipped',
    detail: 'ERP, CRM, POS & Clinical AI',
  },
  {
    value: '150K+',
    label: 'Lines of Production Code',
    detail: 'Dart, Kotlin & C/C++ FFI',
  },
  {
    value: '120+',
    label: 'Automated Test Suites',
    detail: 'Unit, Widget & Security Rules',
  },
  {
    value: 'Zero-Server',
    label: 'Spark-Tier Architectures',
    detail: 'Multi-tenant with zero backend cost',
  },
];

export const HERO_FLOATING_BADGES = [
  {
    id: 'latency',
    label: '13.8s → 2.2s',
    sublabel: 'Capture Latency',
    accent: 'cyan',
  },
  {
    id: 'loc',
    label: '150K+ LOC',
    sublabel: 'Production Code',
    accent: 'blue',
  },
  {
    id: 'zero-server',
    label: 'Zero-Server',
    sublabel: 'Multi-Tenant',
    accent: 'emerald',
  },
];

export const FLAGSHIP_PROJECTS = [
  {
    id: 'ai-erp',
    title: 'Architectural Intelligence ERP',
    shortTitle: 'AI-ERP',
    badge: 'Web & Mobile ERP • Solo Built • 57.5K LOC',
    category: 'Enterprise ERP',
    year: '2026',
    span: 'full',
    accent: {
      primary: '#3B82F6',
      secondary: '#06B6D4',
      gradient: 'from-blue-500/20 via-cyan-500/10 to-transparent',
      pill: 'border-blue-500/30 bg-blue-500/10 text-blue-400',
    },
    pitch:
      'Multi-tenant hardware operations ERP running QC sampling, serialized inventory, BOM readiness, repair/warranty desk, and GST proforma invoicing—entirely on Firebase’s free Spark tier with zero backend servers.',
    metricPills: [
      '204 Dart Files',
      'Integer-Paise GST Engine',
      'Dynamic UPI QR',
      '21 Test Suites',
    ],
    summaryStats: [
      { label: 'Codebase', value: '57.5K LOC' },
      { label: 'Dart Files', value: '204' },
      { label: 'Test Suites', value: '21' },
      { label: 'Backend Cost', value: '$0 / mo' },
    ],
    problem:
      'Hardware operations teams typically stitch together fragile spreadsheets, separate billing software, and disconnected QC logs—causing serial-number drift, GST rounding errors, and high recurring SaaS bills.',
    solution:
      'Architected a unified web and mobile ERP with strict multi-tenant isolation, running every workflow from inward sampling to GST proforma PDF generation directly on Spark-tier Firestore with integer-paise precision.',
    highlights: [
      {
        title: 'Integer-Paise GST Proforma Engine',
        detail:
          'Zero floating-point drift with automatic CGST/SGST vs. IGST resolution, HSN aggregation, transactional FY serial numbering, and hardened multi-page PDF generation with custom watermarks & dynamic UPI QR codes.',
      },
      {
        title: 'End-to-End Hardware Lifecycle',
        detail:
          'Tracks units sequentially across Sampling/QC → Inward → Serialized Inventory → BOM Products → Outward dispatch & Repair/Warranty desk with full auditability.',
      },
      {
        title: 'Ctrl+K Command Palette & Analytics',
        detail:
          'Global keyboard-first navigation paired with synchronized Movement Analytics across Trend lines, Bar breakdowns, and tabular views.',
      },
      {
        title: 'Zero-Cost Content-Addressed Media',
        detail:
          'Custom client-side image cropper with SHA-256 content-addressed deduplication stored inside Firestore—completely eliminating Cloud Storage expenses.',
      },
    ],
    techStack: [
      'Flutter Web & Mobile',
      'Dart',
      'Riverpod',
      'Firebase Auth',
      'Firestore',
      'PDF Engine',
      'UPI QR',
      'SHA-256',
    ],
    media: [
      {
        src: '/showcase/ai-erp-dashboard.png',
        type: 'image',
        label: 'Operations Dashboard',
        caption: 'Unified multi-tenant KPI overview, inventory status, and live movement feed.',
      },
      {
        src: '/showcase/ai-erp-invoice.mp4',
        type: 'video',
        label: 'GST Invoice Engine',
        caption: 'Real-time integer-paise proforma invoice builder with dynamic UPI QR and PDF export.',
      },
      {
        src: '/showcase/ai-erp-mobile.png',
        type: 'image',
        label: 'Mobile Companion',
        caption: 'Field-ready Android shell for barcode serial scans, QC logging, and repair tickets.',
      },
      {
        src: '/showcase/ai-erp-search.png',
        type: 'image',
        label: 'Ctrl+K Command Palette',
        caption: 'Instant global jump across serial numbers, invoices, BOM kits, and workflows.',
      },
    ],
  },
  {
    id: 'leadvora',
    title: 'Leadvora — Multi-Tenant Healthcare B2B CRM',
    shortTitle: 'Leadvora',
    badge: 'Multi-Tenant SaaS • Web & Mobile • 38.6K LOC',
    category: 'B2B SaaS CRM',
    year: '2026',
    span: 'half',
    accent: {
      primary: '#06B6D4',
      secondary: '#10B981',
      gradient: 'from-cyan-500/20 via-emerald-500/10 to-transparent',
      pill: 'border-cyan-500/30 bg-cyan-500/10 text-cyan-400',
    },
    pitch:
      'Real-time CRM and sales pipeline engineered for Indian healthcare sales teams targeting hospitals, clinics, and doctors—with strict org isolation, duplicate phone prevention, and INR revenue tracking.',
    metricPills: [
      '157 Dart Files',
      'O(1) Batched Counters',
      '47+ Test Suites',
    ],
    summaryStats: [
      { label: 'Codebase', value: '38.6K LOC' },
      { label: 'Dart Files', value: '157' },
      { label: 'Test Suites', value: '47+' },
      { label: 'Pipeline Stages', value: '7 Stages' },
    ],
    problem:
      'Healthcare field teams selling to hospitals and doctors deal with duplicate phone outreach, stale Excel sheets, lost WhatsApp follow-ups, and zero visibility into rep-level stage conversions.',
    solution:
      'Built a multi-tenant CRM enforcing org isolation at the Firestore Security Rules layer, combining O(1) batched counter analytics, drag-and-drop Kanban tracking, and resilient isolate-based Excel imports.',
    highlights: [
      {
        title: 'Interactive Sales Analytics & Drill-Downs',
        detail:
          'Period-over-period deltas, funnel and donut visualizations, rep leaderboards, and instant LeadListSheet drill-downs powered by O(1) batched counter documents.',
      },
      {
        title: 'Drag-and-Drop 7-Stage Kanban Pipeline',
        detail:
          'Smooth stage transitions with immutable reachedStages history tracking so conversion funnels stay accurate even when leads jump or reopen.',
      },
      {
        title: 'Fault-Tolerant Isolate Excel/CSV Importer',
        detail:
          'Background Dart isolate parser with .xlsx ZIP-level corruption repair, duplicate phone normalization, and a pre-commit Import Plan preview.',
      },
      {
        title: 'WhatsApp Composer & Zero-Trust Rules',
        detail:
          'Split-pane click-to-chat composer with dynamic {name} and {hospital} chips and atomic timeline logging, backed by getAfter/existsAfter Firestore rules, QR org onboarding, and dual Admin/Sales views.',
      },
    ],
    techStack: [
      'Flutter',
      'Dart Isolates',
      'Riverpod',
      'Firestore Rules',
      'fl_chart',
      'Excel/CSV Repair',
      'WhatsApp Deep Links',
      'QR Onboarding',
    ],
    media: [
      {
        src: '/showcase/leadvora-analytics.png',
        type: 'image',
        label: 'Sales Analytics',
        caption: 'INR revenue tracking, conversion funnels, rep leaderboard, and period deltas.',
      },
      {
        src: '/showcase/leadvora-kanban.mp4',
        type: 'video',
        label: 'Kanban Pipeline',
        caption: '7-stage drag-and-drop pipeline with reachedStages history and atomic updates.',
      },
      {
        src: '/showcase/leadvora-whatsapp.png',
        type: 'image',
        label: 'WhatsApp Composer',
        caption: 'Split-pane outreach templates with {name}/{hospital} chips and timeline logging.',
      },
      {
        src: '/showcase/leadvora-import.png',
        type: 'image',
        label: 'Resilient Importer',
        caption: 'Isolate-based .xlsx repair engine with duplicate detection and import plan preview.',
      },
    ],
  },
  {
    id: 'billdot',
    title: 'Bill Dot — Offline-First Retail POS',
    shortTitle: 'Bill Dot',
    badge: 'Android POS • Thermal Printing • Offline-First',
    category: 'Retail POS',
    year: '2026',
    span: 'half',
    accent: {
      primary: '#10B981',
      secondary: '#3B82F6',
      gradient: 'from-emerald-500/20 via-blue-500/10 to-transparent',
      pill: 'border-emerald-500/30 bg-emerald-500/10 text-emerald-400',
    },
    pitch:
      'High-speed, offline-first multi-shop POS and billing system for Indian retail counters—featuring multi-protocol thermal printing and 3-tier cached product photos on Firebase’s free Spark tier.',
    metricPills: [
      '91 Dart Files',
      'BT + Wi-Fi 9100 ESC/POS',
      '60fps Billing Grid',
    ],
    summaryStats: [
      { label: 'Dart Files', value: '91' },
      { label: 'Frame Target', value: '60 fps' },
      { label: 'Print Protocols', value: 'BT / TCP / PDF' },
      { label: 'Photo Budget', value: '≤100 KB' },
    ],
    problem:
      'Busy retail counters lose sales whenever cellular data drops or thermal printers stall, while cloud image storage and bloated cart rebuilds make budget Android devices sluggish.',
    solution:
      'Engineered an offline-first WriteBatch POS using locally persisted daily bill numbering, a unified ESC/POS printing abstraction across Bluetooth and LAN, and 3-tier cached Firestore Blob thumbnails.',
    highlights: [
      {
        title: 'Zero-Transaction Offline WriteBatch Engine',
        detail:
          'Commits bills instantly even offline using locally persisted daily serial numbers and pre-aggregated dailyStats documents to prevent read/write spikes.',
      },
      {
        title: 'Unified BillPrinter Hardware Abstraction',
        detail:
          'Drives 58mm and 80mm thermal printers over Bluetooth Classic SPP, Wi-Fi/LAN TCP port 9100 (with custom subnet scanner), and PDF fallback/reprint seamlessly.',
      },
      {
        title: '3-Tier Spark-Plan Photo Caching',
        detail:
          '4:3 crop pipeline compresses product images to ≤100KB Firestore Blobs served through LRU RAM → Disk → Firestore fallback caching.',
      },
      {
        title: '60fps Billing Grid & Immutable Ledger',
        detail:
          'RepaintBoundary-isolated GridView.builder with granular Riverpod .select() subscriptions, QR employee onboarding, and integer-paise immutable ledger with void reversals.',
      },
    ],
    techStack: [
      'Flutter Android',
      'Riverpod',
      'ESC/POS',
      'Bluetooth SPP',
      'TCP Port 9100',
      'Firestore Offline',
      'PDF Reprint',
      'QR Auth',
    ],
    media: [
      {
        src: '/showcase/billdot-billing.mp4',
        type: 'video',
        label: 'Rapid Billing Grid',
        caption: '60fps counter billing workflow with instant cart math and offline WriteBatch commits.',
      },
      {
        src: '/showcase/billdot-dashboard.png',
        type: 'image',
        label: 'Counter Dashboard',
        caption: 'Pre-aggregated dailyStats overview with shop metrics and void-safe ledger.',
      },
      {
        src: '/showcase/billdot-printer.png',
        type: 'image',
        label: 'Thermal Printer Setup',
        caption: 'Bluetooth Classic SPP and Wi-Fi/LAN 9100 ESC/POS discovery with subnet scanner.',
      },
      {
        src: '/showcase/billdot-qr.png',
        type: 'image',
        label: 'QR Staff Onboarding',
        caption: 'Zero-friction employee pairing and multi-shop access control.',
      },
    ],
  },
  {
    id: 'sindicolpo',
    title: 'Diagnostic Imaging Platform — CareNX Innovations (sinDiColpo)',
    shortTitle: 'sinDiColpo',
    badge: 'Lead Mobile & Systems Engineer • Flutter + Kotlin + C/C++ FFI + On-Device AI • NDA-Safe Case Study',
    category: 'Medical Systems & AI',
    year: '2026',
    span: 'full',
    isNdaSafe: true,
    accent: {
      primary: '#06B6D4',
      secondary: '#3B82F6',
      gradient: 'from-cyan-500/20 via-blue-500/10 to-emerald-500/10',
      pill: 'border-cyan-500/30 bg-cyan-500/10 text-cyan-400',
    },
    pitch:
      'Owned the end-to-end transformation of a point-of-care diagnostic imaging app from prototype into a hardware-integrated, offline-resilient clinical platform with a companion web portal.',
    metricPills: [
      '134 Commits',
      '13.8s → 2.2s Capture',
      '~13s → ~3s Reports',
      '75+ Guard & Unit Tests',
    ],
    summaryStats: [
      { label: 'Commits Shipped', value: '134' },
      { label: 'Capture Time', value: '13.8s → 2.2s' },
      { label: 'Report Render', value: '~13s → ~3s' },
      { label: 'Test Coverage', value: '75+ Files' },
    ],
    problem:
      'A clinical prototype struggled with slow capture pipelines (~13.8s per shot), inconsistent macro focusing across Android devices, blocking report generation (~13s), and fragile hardware peripherals in low-bandwidth field clinics.',
    solution:
      'Re-architected the full vertical stack: a custom Camera2 fork, a native C/C++ Dart FFI video/image library, serialized USB-Serial LED control, hands-free capture gating, on-device PyTorch & TFLite inference, and automated design/accessibility/l10n guard tests.',
    highlights: [
      {
        title: 'Token-Based Design System & Automated Guards',
        detail:
          'Complete UI overhaul built on SindiColors, SindiType, and SindiSpace tokens—enforced by automated design, accessibility, and localization guard tests spanning 500+ strings.',
      },
      {
        title: 'Camera2 Fork & Macro Lens Locking',
        detail:
          'Maintained a local camera_android (Camera2) fork to lock the primary wide sensor at ~8–10cm macro distances with smooth hybrid digital crop-zoom.',
      },
      {
        title: 'Native C/C++ Library (libsindi_video) via Dart FFI',
        detail:
          'Compiled 16KB Android page-size ready C/C++ routines invoked through Dart FFI for high-speed frame operations, color-matrix filters, overlays, and native JPEG encoding.',
      },
      {
        title: 'Hardware Integration, Kiosk & Local MJPEG Cast',
        detail:
          'Engineered a serialized 4-channel USB-Serial LED controller, hands-free proximity + IMU stillness-gated capture state machine, volume-key triggers, Android Device Owner Kiosk mode, and zero-internet local hotspot MJPEG casting with QR pairing.',
      },
      {
        title: 'On-Device ML Pipelines',
        detail:
          'Deployed live YUV frame detection via native PyTorch Mobile (.ptl) alongside isolate-backed TFLite instance segmentation for offline clinical analysis.',
      },
    ],
    techStack: [
      'Flutter',
      'Kotlin',
      'C/C++ Dart FFI',
      'Camera2 Fork',
      'PyTorch Mobile (.ptl)',
      'TFLite',
      'USB-Serial',
      'MJPEG Cast',
      'Device Owner Kiosk',
      '16KB Page-Size',
    ],
    media: [], // Strictly NDA-safe: code-generated architecture graphic only
  },
];

export const EARLIER_BUILDS = [
  {
    id: 'clairskinn',
    title: 'CLAIRSKINN',
    subtitle: 'React E-Commerce Storefront + Admin Panel',
    year: '2025',
    description:
      'Luxury skincare storefront with Framer Motion, hidden admin order dashboard, biometric gating, and AWS Lambda + DynamoDB serverless backend.',
    tech: ['React', 'AWS Lambda', 'DynamoDB', 'Framer Motion'],
    liveUrl: 'https://clairskinn-gk.vercel.app/',
    liveLabel: 'Live Site',
  },
  {
    id: 'profitbox',
    title: 'ProfitBox / ProfitDex',
    subtitle: 'Flutter + AWS Serverless Inventory App',
    year: '2025',
    description:
      'Cross-platform inventory system powered by AWS Cognito, API Gateway, Lambda, and DynamoDB with offline sync, barcode scanning, and automated PDF reports.',
    tech: ['Flutter', 'AWS Cognito', 'Lambda', 'DynamoDB'],
    liveUrl: null,
    liveLabel: 'Walkthrough on Request',
  },
];

export const CAPABILITIES = [
  {
    id: 'product-eng',
    icon: 'Layers',
    eyebrow: '01 / PRODUCT LAYER',
    title: 'Cross-Platform Product Engineering',
    description:
      'Unified, token-driven interfaces crafted for desktop web, mobile, and kiosk form factors—engineered for 60fps clarity and long-term maintainability.',
    accent: 'blue',
    tags: [
      'Flutter (Web, Android, iOS, Desktop)',
      'React 19',
      'Riverpod',
      'BLoC / Cubit',
      'GoRouter',
      'Token-Driven Design Systems',
      'Adaptive Shells',
    ],
  },
  {
    id: 'architecture',
    icon: 'Database',
    eyebrow: '02 / CLOUD & DATA',
    title: 'Zero-Server Multi-Tenant Architecture',
    description:
      'High-integrity cloud architectures built to eliminate idle server costs while guaranteeing strict org isolation, offline resilience, and constant-time reads.',
    accent: 'cyan',
    tags: [
      'Firebase Auth & Firestore',
      'Zero-Trust Security Rules RBAC',
      'Offline-First Sync',
      'O(1) Batched Counters',
      'AWS Serverless (Lambda, Cognito, DynamoDB)',
    ],
  },
  {
    id: 'systems',
    icon: 'Cpu',
    eyebrow: '03 / NATIVE & HARDWARE',
    title: 'Native Systems & Hardware Integration',
    description:
      'Dropping beneath the UI layer into Kotlin, C/C++, and serial protocols when apps need direct sensor control, thermal printers, or locked-down kiosk fleets.',
    accent: 'emerald',
    tags: [
      'Kotlin Platform Channels',
      'C/C++ Dart FFI',
      'Camera2 Lens Locking',
      'USB-Serial Controllers',
      'Bluetooth / TCP ESC/POS Printers',
      'Android Device Owner Kiosk',
    ],
  },
  {
    id: 'ai-engines',
    icon: 'Zap',
    eyebrow: '04 / COMPUTE & AI',
    title: 'On-Device AI & High-Performance Engines',
    description:
      'Deterministic financial engines, isolate-backed document pipelines, local streaming, and edge ML inference running smoothly on commodity hardware.',
    accent: 'blue',
    tags: [
      'TFLite & PyTorch Mobile',
      'Dart Isolates',
      'Integer-Paise GST Engines',
      'PDF & Excel Pipelines',
      'Real-Time Analytics (fl_chart)',
      'MJPEG Local Casting',
    ],
  },
];

export const EXPERIENCE = [
  {
    id: 'carenx',
    company: 'CareNX Innovations Pvt. Ltd.',
    position: 'Flutter Developer & Product R&D Engineer',
    location: 'Mumbai, India',
    startDate: '2026-07-20',
    endDate: null,
    type: 'Product R&D',
    highlights: [
      'Led a 134-commit UI and architecture overhaul with a token-based design system (SindiColors, SindiType, SindiSpace) backed by 75+ automated design, accessibility, l10n, and unit guard tests.',
      'Slashed image capture latency from 13.8s → 2.2s and report rendering from ~13s → ~3s by moving hot paths into a 16KB page-size ready C/C++ Dart FFI video engine (libsindi_video).',
      'Maintained a local Camera2 fork for primary wide-lens macro locking (~8–10cm) with hybrid crop-zoom, alongside a serialized 4-channel USB-Serial LED controller and volume-key triggers.',
      'Built hands-free proximity + IMU stillness-gated capture, Android Device Owner Kiosk mode, zero-internet local hotspot MJPEG casting with QR pairing, and live PyTorch (.ptl) / TFLite ML pipelines.',
    ],
    technologies: [
      'Flutter',
      'Kotlin',
      'C/C++ Dart FFI',
      'Camera2',
      'PyTorch Mobile',
      'TFLite',
      'USB-Serial',
      'Firebase',
    ],
  },
  {
    id: 'xteeract',
    company: 'XteerAct',
    position: 'Flutter Developer',
    location: 'Pune, India',
    startDate: '2025-07-01',
    endDate: '2026-06-30',
    type: 'Full Time',
    highlights: [
      'Solo-engineered production mobile applications end to end in Flutter with Riverpod state management, owning core business workflows from schema design through release.',
      'Architected and deployed AWS serverless backends using Lambda, API Gateway, DynamoDB, and Cognito with role-based access control for real-time operations.',
      'Partnered directly with stakeholders to translate operational bottlenecks into fast, maintainable mobile modules built for daily production workloads.',
    ],
    technologies: ['Flutter', 'Riverpod', 'AWS Lambda', 'API Gateway', 'DynamoDB', 'Cognito'],
  },
  {
    id: 'thoughtsketch',
    company: 'Thoughtsketch',
    position: 'Flutter Developer Intern',
    location: 'Pune, India',
    startDate: '2025-01-01',
    endDate: '2025-06-30',
    type: 'Internship',
    highlights: [
      'Built responsive cross-platform Flutter UIs and production screens as part of a 5-member engineering team.',
      'Integrated REST APIs and Google Places APIs, validating endpoints in Postman and handling real-world client-server state flows.',
      'Established disciplined Git workflows, code reviews, and collaborative delivery across shared mobile repositories.',
    ],
    technologies: ['Flutter', 'Dart', 'REST APIs', 'Google Places API', 'Provider', 'Git'],
  },
];

export const EDUCATION = [
  {
    degree: 'B.Sc. Computer Science',
    institution: 'Fergusson College (Autonomous), Pune',
    period: '2022 – Present',
    status: 'Pursuing',
    detail: 'Core focus on Data Structures, DBMS, Operating Systems, Computer Networks & Cloud Computing.',
  },
  {
    degree: 'Higher Secondary (12th)',
    institution: 'MJPM, Mukhed',
    period: '2020 – 2022',
    status: 'Completed',
    detail: 'Percentage: 79.80%',
  },
];

export const PROJECT_SCOPES = [
  {
    id: 'web-saas',
    label: 'Web / SaaS Platform',
    subject: 'Product Inquiry: Web / SaaS Platform',
    message:
      "Hi Krishna, I'd like to discuss building a Web / SaaS Platform. Here's a quick overview of what we're planning:",
  },
  {
    id: 'mobile-app',
    label: 'Cross-Platform Mobile App',
    subject: 'Product Inquiry: Cross-Platform Mobile App',
    message:
      "Hi Krishna, I'd like to discuss building a Cross-Platform Mobile App. Here's a quick overview of what we're planning:",
  },
  {
    id: 'erp-crm-pos',
    label: 'ERP / CRM / POS System',
    subject: 'Product Inquiry: ERP / CRM / POS System',
    message:
      "Hi Krishna, I'd like to discuss building an ERP / CRM / POS System. Here's a quick overview of our operations:",
  },
  {
    id: 'hardware-ai',
    label: 'Hardware / On-Device AI',
    subject: 'Product Inquiry: Hardware / On-Device AI System',
    message:
      "Hi Krishna, I'd like to discuss building a Hardware-Connected / On-Device AI product. Here's what we're exploring:",
  },
];
