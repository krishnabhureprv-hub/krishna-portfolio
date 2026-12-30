export const PERSONAL_INFO = {
  name: 'Krishna Bhure',
  shortName: 'Krishna',
  role: 'Mobile & Web App Developer',
  intro: "Hi, I'm Krishna Bhure.",
  headline: 'I build software people use to work.',
  subtitle:
    'I design and build web and mobile products, from the first workflow to production—spanning billing, inventory, sales tools, and hardware-connected Android apps.',
  availability: 'Open for new projects',
  email: 'krishnabhure.prv@gmail.com',
  phone: '+91 9322749473',
  whatsapp: '919322749473',
  location: 'Pune / Navi Mumbai, India',
  languages: ['English', 'Hindi', 'Marathi'],
  resumeUrl: '/krishna_bhure_CV.pdf',
  githubUrl: 'https://github.com/krishnabhureprv-hub',
  linkedinUrl: 'https://www.linkedin.com/in/krishna-bhure-803a2323b/',
};

export const NAV_LINKS = [
  { id: 'work', label: 'Work' },
  { id: 'experience', label: 'Experience' },
  { id: 'about', label: 'About' },
  { id: 'contact', label: 'Contact' },
];

export const PROJECTS = [
  {
    id: 'ai-erp',
    slug: 'ai-erp',
    title: 'Architectural Intelligence',
    category: 'Web & Mobile Operations',
    year: '2026',
    ownership: 'Solo built — UI, state, Firebase backend & exports',
    oneLiner:
      'One workspace for tracking stock, product builds, repairs, and GST invoices with embedded UPI QR codes.',
    challenge:
      'Keeping inventory counts, assembly stages, repair tickets, and paise-accurate GST rounding aligned without a dedicated backend server.',
    outcome:
      'Shipped across desktop web and mobile with 57.5K LOC, 204 Dart files, 21 test suites, and $0/mo server cost on Firebase.',
    overview:
      'A business management application built to replace disconnected spreadsheets, separate invoicing tools, and paper repair logs across hardware operations.',
    problem:
      'Operations teams often juggle fragile spreadsheets, standalone billing software, and handwritten repair logs—causing stock mismatches, rounding errors on GST invoices, and slow serial lookups.',
    responsibility:
      'Designed and built the entire application independently across Flutter Web and mobile, including the data model, Riverpod state layer, Firebase Auth and Firestore security setup, PDF invoice generator, and Excel reporting.',
    decisions: [
      {
        title: 'Exact integer paise arithmetic',
        detail:
          'Calculated CGST/SGST and IGST totals in integer paise instead of floating-point rupees so printed invoices and exports never drift by a paisa.',
      },
      {
        title: 'Serverless Firebase architecture',
        detail:
          'Ran auth, data persistence, and queries directly on Firebase without dedicated application servers to keep recurring infrastructure cost at zero.',
      },
      {
        title: 'Keyboard-first Ctrl+K lookup',
        detail:
          'Added instant search across serial numbers, invoices, products, and tasks so office teams can jump straight to a record without digging through menus.',
      },
      {
        title: 'Client-side image handling',
        detail:
          'Cropped and deduplicated uploaded images on the client before storage to keep uploads fast and avoid redundant storage usage.',
      },
    ],
    challenges: [
      'Maintaining one cohesive interface that feels comfortable on wide desktop monitors for office work while staying quick to operate on phones during field checks.',
      'Tracking each item cleanly from incoming quality checks through assembly, dispatch, and warranty or repair desks.',
    ],
    outcomes: [
      '57.5K lines of production code across 204 Dart files.',
      '21 automated test suites covering core workflows.',
      'Yearly serial numbering, dynamic UPI payment QR codes on PDF invoices, and clean Excel exports.',
      '$0/mo server cost running directly on Firebase.',
    ],
    tech: ['Flutter Web & Mobile', 'Dart', 'Riverpod', 'Firebase Auth', 'Firestore', 'PDF & UPI QR', 'Excel Export'],
    demoType: 'erp',
  },
  {
    id: 'leadvora',
    slug: 'leadvora',
    title: 'Leadvora',
    category: 'B2B Sales & CRM',
    year: '2026',
    ownership: 'Solo built — web, mobile, Firestore rules & import pipeline',
    oneLiner:
      'A lead and sales tracking app built for healthcare teams managing hospital and clinic follow-ups across seven stages.',
    challenge:
      'Preserving accurate stage conversion history even when deals reopen or skip stages, while importing messy spreadsheets without blocking the UI.',
    outcome:
      'Delivered with 38.6K LOC, 157 Dart files, 47+ test suites, bulk Excel/CSV validation, and QR team onboarding.',
    overview:
      'A shared web and mobile CRM built for healthcare sales teams to organize hospital and clinic outreach, send WhatsApp follow-ups, import Excel lead lists, and monitor revenue.',
    problem:
      'Sales reps calling hospitals and clinics lose track of follow-ups across spreadsheets, duplicate phone numbers, and scattered WhatsApp threads, making pipeline visibility unreliable.',
    responsibility:
      'Built the full web and mobile experience solo, including multi-team Firestore access rules, pre-calculated analytics counters, drag-and-drop stage board, background Excel importer, WhatsApp template composer, and QR onboarding.',
    decisions: [
      {
        title: 'Append-friendly stage history',
        detail:
          'Recorded stage transitions rather than only storing the current stage, keeping conversion metrics accurate when leads are reopened or moved forward past intermediate steps.',
      },
      {
        title: 'Background spreadsheet parsing with preview',
        detail:
          'Parsed large Excel/CSV files off the main UI thread, repaired common formatting glitches, flagged duplicate phone numbers, and required a preview step before writing data.',
      },
      {
        title: 'Pre-calculated dashboard counters',
        detail:
          'Backed period comparisons, stage conversions, and team leaderboards with pre-calculated counters to keep dashboard loads fast.',
      },
      {
        title: 'Built-in WhatsApp workflow',
        detail:
          'Generated pre-filled messages with automatic contact and hospital tags and logged each outreach entry on the lead timeline.',
      },
    ],
    challenges: [
      'Enforcing strict team separation in Firestore rules while allowing smooth QR-based teammate onboarding.',
      'Handling inconsistent Excel exports from real sales teams without silently dropping valid rows or duplicating phone numbers.',
    ],
    outcomes: [
      '38.6K lines of code across 157 Dart files.',
      '47+ automated test suites.',
      '7-stage drag-and-drop board with full transition history and timeline logging.',
    ],
    tech: ['Flutter', 'Dart', 'Riverpod', 'Firestore Rules', 'Excel/CSV Import', 'WhatsApp Links', 'QR Onboarding'],
    demoType: 'leadvora',
  },
  {
    id: 'billdot',
    slug: 'bill-dot',
    title: 'Bill Dot',
    category: 'Offline Retail POS',
    year: '2026',
    ownership: 'Solo built — Android app, offline sync & thermal printing',
    oneLiner:
      'An offline-first Android billing app for retail counters with instant Bluetooth and Wi-Fi thermal receipt printing.',
    challenge:
      'Keeping counter billing responsive at 60fps on budget Android phones when mobile data drops or thermal printers disconnect.',
    outcome:
      'Built across 91 Dart files with offline daily numbering, 58mm/80mm ESC/POS printing, compressed product photos (≤100 KB), and QR staff login.',
    overview:
      'A retail counter billing application designed for busy shops that cannot afford checkout pauses when connectivity fluctuates.',
    problem:
      'Heavy billing apps slow down on budget Android phones, inflate storage costs with large product photos, and stall completely when internet or Bluetooth printers drop.',
    responsibility:
      'Engineered the complete Android application, local-first bill numbering and sync flow, Bluetooth and Wi-Fi/LAN thermal printer integration with network discovery, PDF fallback reprints, combo pricing, and QR staff onboarding.',
    decisions: [
      {
        title: 'Local-first bill creation',
        detail:
          'Saved bills locally with instant daily serial numbers so counters never wait on a network call, syncing summarized daily totals once connectivity returns.',
      },
      {
        title: 'Dual-transport thermal printing with PDF fallback',
        detail:
          'Supported 58mm and 80mm ESC/POS printers over both Bluetooth and Wi-Fi/LAN (including a built-in network scanner), with PDF output for reprints and fallback.',
      },
      {
        title: 'Void tracking instead of hard deletes',
        detail:
          'Preserved audit clarity by recording voided bills rather than deleting historical billing records.',
      },
      {
        title: 'Aggressive photo caching & compression',
        detail:
          'Kept cached product images at or under 100 KB so the billing grid stays smooth at 60fps on modest Android hardware.',
      },
    ],
    challenges: [
      'Recovering cleanly from intermittent Bluetooth and LAN printer drops during rush hours.',
      'Maintaining exact paise totals across combo offers and multi-shop daily sales summaries.',
    ],
    outcomes: [
      '91 Dart files running smoothly at 60fps on budget Android phones.',
      'Works completely offline with automatic daily summary sync.',
      'Supports 58mm and 80mm Bluetooth/Wi-Fi thermal printers plus PDF reprints.',
    ],
    tech: ['Flutter Android', 'Riverpod', 'ESC/POS Printing', 'Bluetooth', 'Wi-Fi / LAN', 'Offline Sync', 'PDF Reprint'],
    demoType: 'billdot',
  },
  {
    id: 'sindicolpo',
    slug: 'sindicolpo',
    title: 'sinDiColpo',
    category: 'Medical Imaging App & Hardware R&D',
    year: '2026',
    ownership: 'Lead developer — UI redesign, Camera2, native C++ & on-device AI (CareNX Innovations)',
    oneLiner:
      'Full UI redesign, native C++ speedups, custom Camera2 optics, USB hardware controls, and on-device AI for a clinical imaging app.',
    challenge:
      'Reducing 13.8-second capture latency and inconsistent macro focus across Android devices while operating reliably in low-connectivity clinics.',
    outcome:
      'Shipped 134+ updates, cut photo capture from 13.8s to 2.2s, report loading from ~13s to ~3s, and added 75+ automated test files.',
    overview:
      'Product UI redesign and core performance/hardware engineering for sinDiColpo at CareNX Innovations Pvt. Ltd. All visuals shown here are strictly conceptual and NDA-safe.',
    problem:
      'The previous version took roughly 13.8 seconds per photo, struggled with macro focus across Android phones, loaded reports in ~13 seconds, and needed steadier hardware control in clinics with weak internet.',
    responsibility:
      'Led the end-to-end UI redesign and shipped native Android, C++, hardware, and offline AI upgrades across 134+ production updates backed by 75+ automated test files.',
    decisions: [
      {
        title: 'Move heavy image processing into native C++',
        detail:
          'Bridged Flutter directly to native C++ frame processing and image saving, eliminating managed-runtime bottlenecks during capture and report assembly.',
      },
      {
        title: 'Lock focus on the wide macro lens via Camera2',
        detail:
          'Customized the Android Camera2 layer to keep the wide camera locked at close range (~8–10cm) with smooth digital zoom across inconsistent device sensors.',
      },
      {
        title: 'Run AI assistance directly on-device',
        detail:
          'Integrated PyTorch Mobile and TensorFlow Lite models locally so clinicians receive offline assistance without waiting for cloud round-trips.',
      },
      {
        title: 'Practical clinical hardware ergonomics',
        detail:
          'Added USB-Serial 4-channel light control, hands-free proximity capture, volume-button shutters, kiosk lock mode, and offline Wi-Fi casting with QR pairing.',
      },
    ],
    challenges: [
      'Maintaining deterministic macro focus and lighting behavior across varied Android camera stacks.',
      'Preserving offline reliability and test coverage (layout, accessibility, language, and unit tests) across a rapid release cadence.',
    ],
    outcomes: [
      'Photo capture accelerated 6x (13.8s → 2.2s).',
      'Report loading accelerated ~4x (~13s → ~3s).',
      '134+ production updates shipped with 75+ automated test files.',
    ],
    tech: ['Flutter', 'Kotlin', 'C/C++', 'Android Camera2', 'PyTorch Mobile', 'TensorFlow Lite', 'USB-Serial', 'Offline Sync'],
    demoType: 'architecture',
    isNdaSafe: true,
  },
];

export const EARLIER_BUILDS = [
  {
    id: 'clairskinn',
    title: 'CLAIRSKINN',
    subtitle: 'Online Storefront & Admin Dashboard',
    year: '2025',
    description:
      'Skincare storefront built with React, featuring smooth animations, a private order management dashboard, biometric login, and an AWS cloud backend.',
    tech: ['React', 'AWS Lambda', 'DynamoDB', 'Framer Motion'],
    liveUrl: 'https://clairskinn-gk.vercel.app/',
    liveLabel: 'Visit site',
  },
  {
    id: 'profitbox',
    title: 'ProfitBox / ProfitDex',
    subtitle: 'Inventory Mobile App with AWS Backend',
    year: '2025',
    description:
      'Cross-platform inventory tracking app with barcode scanning, offline saving, automated PDF reports, and AWS login and database sync.',
    tech: ['Flutter', 'AWS Cognito', 'Lambda', 'DynamoDB'],
    liveUrl: null,
    liveLabel: 'Demo on request',
  },
];

export const CAPABILITIES = [
  {
    id: 'mobile-apps',
    title: 'Mobile Apps (Android & iOS)',
    summary: 'Fast, offline-capable Flutter applications engineered to feel responsive on everyday devices.',
    whatIBuild: [
      'Cross-platform Android and iOS apps built from a single maintainable codebase',
      'Local-first workflows that save records without internet and sync cleanly later',
      'Smooth 60fps lists, image compression, and responsive touch interactions',
      'Automated layout, accessibility, localization, and unit test coverage',
    ],
    technologies: ['Flutter', 'Dart', 'Riverpod', 'Offline Sync', 'Kotlin'],
    relatedProjectSlugs: ['bill-dot', 'leadvora', 'sindicolpo'],
    schematic: 'mobile',
  },
  {
    id: 'web-dashboards',
    title: 'Web Apps & Dashboards',
    summary: 'Focused browser tools for internal teams—built around clear workflows, exports, and role access.',
    whatIBuild: [
      'Operational dashboards with clear charts and period comparisons',
      'Keyboard-friendly lookup tools (Ctrl+K) and bulk Excel/CSV import with validation',
      'Clean PDF and Excel export pipelines generated directly from verified state',
      'Role-based team access backed by Firestore rules or AWS IAM/Cognito',
    ],
    technologies: ['React', 'Flutter Web', 'Firebase', 'AWS Lambda', 'DynamoDB'],
    relatedProjectSlugs: ['ai-erp', 'leadvora'],
    schematic: 'dashboard',
  },
  {
    id: 'business-billing',
    title: 'Billing & Business Software',
    summary: 'Custom inventory, GST invoicing, CRM pipelines, and retail counter POS tailored to daily operations.',
    whatIBuild: [
      'Integer-paise GST invoicing (CGST/SGST/IGST) with dynamic UPI payment QR codes',
      'Inventory, product assembly, dispatch, and warranty/repair ticket tracking',
      'Multi-stage lead pipelines with transition history and WhatsApp follow-up templates',
      'Offline counter POS with combo pricing, void audit logs, and shop-wise reports',
    ],
    technologies: ['GST Math (Paise)', 'PDF & UPI QR', 'ESC/POS', 'Riverpod', 'Firestore'],
    relatedProjectSlugs: ['ai-erp', 'bill-dot', 'leadvora'],
    schematic: 'billing',
  },
  {
    id: 'hardware-ai',
    title: 'Hardware, Camera & On-Device AI',
    summary: 'Deep Android platform integration for printers, USB peripherals, optics, and offline inference.',
    whatIBuild: [
      '58mm and 80mm thermal printer discovery and printing over Bluetooth and Wi-Fi/LAN',
      'Native C/C++ image pipelines bridged from Flutter for significant capture speedups',
      'Custom Android Camera2 macro lens lock, zoom control, and volume-button shutters',
      'USB-Serial 4-channel lighting, local Wi-Fi casting, and PyTorch/TFLite on-device models',
    ],
    technologies: ['C/C++', 'Android Camera2', 'PyTorch Mobile', 'TensorFlow Lite', 'USB-Serial'],
    relatedProjectSlugs: ['sindicolpo', 'bill-dot'],
    schematic: 'hardware',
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
    type: 'Full time',
    summary:
      'Leading UI redesign, native C++ performance work, custom Camera2 controls, hardware integrations, and on-device AI on a clinical imaging product.',
    highlights: [
      'Shipped 134+ production updates redesigning the UI and adding 75+ automated layout, accessibility, language, and unit tests.',
      'Made photo capture 6x faster (13.8s → 2.2s) and report loading ~4x faster (~13s → ~3s) by moving heavy image work into native C++ code.',
      'Built custom Camera2 close-range focus lock, smooth zoom, 4-channel USB light control, and volume-button photo triggers.',
      'Added hands-free proximity capture, kiosk device lock, local Wi-Fi live casting with QR pairing, and on-device PyTorch & TensorFlow Lite AI models.',
    ],
    productsShipped: ['sinDiColpo (App & Web Portal)'],
    technologies: ['Flutter', 'Kotlin', 'C/C++', 'Camera2', 'PyTorch Mobile', 'TensorFlow Lite', 'USB Hardware', 'Firebase'],
  },
  {
    id: 'xteeract',
    company: 'XteerAct',
    position: 'Flutter Developer',
    location: 'Pune, India',
    startDate: '2025-07-01',
    endDate: '2026-06-30',
    type: 'Full time',
    summary:
      'Solo-built production mobile applications and serverless AWS backends directly with business owners.',
    highlights: [
      'Solo-built production mobile apps in Flutter with Riverpod, handling data design, UI screens, and app releases.',
      'Set up AWS cloud backends using Lambda, API Gateway, DynamoDB, and Cognito with role-based team access.',
      'Worked directly with business owners to turn daily workflow problems into fast, reliable mobile tools.',
    ],
    productsShipped: ['ProfitBox / ProfitDex', 'Client Flutter apps'],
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
    summary:
      'Built responsive mobile screens and API integrations inside a five-person Flutter development team.',
    highlights: [
      'Built responsive Flutter app screens as part of a 5-person development team.',
      'Connected REST APIs and Google Places APIs, testing requests with Postman and handling loading and error states.',
      'Collaborated daily through Git branches, pull requests, and team code reviews.',
    ],
    productsShipped: ['Collaborative mobile client features'],
    technologies: ['Flutter', 'Dart', 'REST APIs', 'Google Places API', 'Provider', 'Git'],
  },
];

export const EDUCATION = [
  {
    degree: 'B.Sc. Computer Science',
    institution: 'Fergusson College (Autonomous), Pune',
    period: '2022 – Present',
    status: 'Pursuing',
    detail: 'Core focus on Data Structures, Databases, Operating Systems, Networks & Cloud Computing.',
  },
  {
    degree: 'Higher Secondary (12th)',
    institution: 'MJPM, Mukhed',
    period: '2020 – 2022',
    status: 'Completed',
    detail: 'Percentage: 79.80%',
  },
];

export const CONTACT_TOPICS = [
  {
    id: 'product',
    label: 'Building a product',
    subject: 'Project Inquiry: Building a product',
    message:
      "Hi Krishna, I'm looking to build a web or mobile product. Here's a short outline of what we need:",
  },
  {
    id: 'improve',
    label: 'Improving an existing app',
    subject: 'Inquiry: Improving an existing app',
    message:
      "Hi Krishna, we have an existing app that needs performance, UI, or hardware improvements. Here's some context:",
  },
  {
    id: 'role',
    label: 'Engineering opportunities',
    subject: 'Engineering Role Opportunity',
    message:
      "Hi Krishna, I'd like to talk about an engineering role on our team. Here's a quick overview:",
  },
  {
    id: 'general',
    label: 'General conversation',
    subject: 'Hello from your portfolio',
    message: "Hi Krishna, I came across your portfolio and wanted to connect.",
  },
];
