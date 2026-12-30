export const PERSONAL_INFO = {
  name: 'Krishna Bhure',
  shortName: 'Krishna',
  role: 'Mobile & Web App Developer',
  headline: 'I build fast, reliable mobile apps and web apps.',
  subtitle:
    'From business billing and inventory tools to custom mobile apps with camera, printer, and AI features—I take products from idea to launch.',
  availability: 'Open for new projects',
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
    label: 'Live Products Built',
    detail: 'Web, mobile & retail billing apps',
  },
  {
    value: '150K+',
    label: 'Lines of Code Shipped',
    detail: 'Dart, Kotlin, React & C++',
  },
  {
    value: 'Web & Mobile',
    label: 'Single-Codebase Delivery',
    detail: 'Consistent on desktop & phone',
  },
  {
    value: 'End-to-End',
    label: 'UI, Backend & Hardware',
    detail: 'From first screen to launch',
  },
];

export const HERO_BADGES = [
  {
    id: 'latency',
    label: '13.8s → 2.2s',
    sublabel: 'Photo Capture Speed',
  },
  {
    id: 'loc',
    label: '150K+ LOC',
    sublabel: 'Production Code',
  },
  {
    id: 'platforms',
    label: 'Web & Mobile',
    sublabel: 'Offline Ready',
  },
];

export const PROJECTS = [
  {
    id: 'ai-erp',
    title: 'Architectural Intelligence',
    shortTitle: 'Architectural Intelligence',
    badge: 'Web & Mobile App • Solo Built',
    category: 'Web & Mobile App',
    year: '2026',
    span: 'full',
    pitch:
      'A complete business management app for tracking stock, product builds, customer repairs, and generating GST invoices with UPI payment QR codes.',
    metricPills: [
      'GST Invoices & UPI QR',
      'Stock & Repair Tracking',
      'Ctrl+K Instant Search',
      'Excel Export',
    ],
    summaryStats: [
      { label: 'Codebase', value: '57.5K LOC' },
      { label: 'Dart Files', value: '204' },
      { label: 'Test Suites', value: '21' },
      { label: 'Server Cost', value: '$0 / mo' },
    ],
    problem:
      'Hardware operations teams often juggle fragile spreadsheets, separate billing tools, and paper repair logs—leading to stock mismatches, rounding errors on GST invoices, and slow lookups.',
    solution:
      'Built one clean web and mobile app that handles everything from incoming stock and product assembly to customer repair desks and PDF GST invoices with embedded UPI QR codes—running directly on Firebase without dedicated servers.',
    highlights: [
      {
        title: 'GST Invoice & PDF Generator with UPI QR',
        detail:
          'Calculates taxes accurately with exact paise math (CGST/SGST and IGST), assigns yearly serial numbers, and generates ready-to-share PDF invoices with dynamic UPI payment QR codes.',
      },
      {
        title: 'Stock & Repair Tracking',
        detail:
          'Tracks every item from initial quality check and incoming stock to assembled products, dispatches, and customer warranty or repair tickets.',
      },
      {
        title: 'Instant Ctrl+K Search & Excel Export',
        detail:
          'Jump straight to any serial number, invoice, or order with Ctrl+K, view clear movement charts, and export clean Excel reports whenever needed.',
      },
      {
        title: 'Built for Desktop and Mobile',
        detail:
          'Runs smoothly on desktop browsers for office teams and on phones for quick field checks, with client-side image cropping and duplicate-free storage.',
      },
    ],
    techStack: [
      'Flutter Web & Mobile',
      'Dart',
      'Riverpod',
      'Firebase Auth',
      'Firestore',
      'PDF Generator',
      'UPI QR',
      'Excel Export',
    ],
    media: [
      {
        src: '/showcase/ai-erp-dashboard.png',
        type: 'image',
        label: 'Main Dashboard',
        caption: 'Overview of inventory, stock movement, active orders, and daily updates.',
      },
      {
        src: '/showcase/ai-erp-invoice.mp4',
        type: 'video',
        label: 'GST Invoice Builder',
        caption: 'Fast proforma invoice creation with accurate tax math, UPI QR code, and PDF export.',
      },
      {
        src: '/showcase/ai-erp-mobile.png',
        type: 'image',
        label: 'Mobile App',
        caption: 'Mobile companion for barcode lookups, quality checks, and customer repair tickets.',
      },
      {
        src: '/showcase/ai-erp-search.png',
        type: 'image',
        label: 'Ctrl+K Search',
        caption: 'Instant search across serial numbers, invoices, products, and tasks.',
      },
    ],
  },
  {
    id: 'leadvora',
    title: 'Leadvora',
    shortTitle: 'Leadvora',
    badge: 'Web & Mobile App • Solo Built',
    category: 'Web & Mobile App',
    year: '2026',
    span: 'half',
    pitch:
      'A lead and sales tracking app built for healthcare teams to manage hospitals and clinics, send WhatsApp follow-ups, import Excel sheets, and track revenue.',
    metricPills: [
      'Drag-and-Drop Board',
      'WhatsApp Follow-Ups',
      'Excel/CSV Import',
    ],
    summaryStats: [
      { label: 'Codebase', value: '38.6K LOC' },
      { label: 'Dart Files', value: '157' },
      { label: 'Test Suites', value: '47+' },
      { label: 'Sales Stages', value: '7 Stages' },
    ],
    problem:
      'Sales teams calling hospitals and clinics lose track of follow-ups across messy spreadsheets, duplicate phone numbers, and scattered WhatsApp chats, making revenue hard to forecast.',
    solution:
      'Created a shared web and mobile tracking app with strict team separation, instant dashboards, drag-and-drop lead boards, safe Excel imports, and built-in WhatsApp message templates.',
    highlights: [
      {
        title: 'Live Analytics Dashboard',
        detail:
          'Shows period-over-period comparisons, conversion charts, team leaderboards, and clickable lead lists backed by fast pre-calculated counters.',
      },
      {
        title: 'Drag-and-Drop Sales Board',
        detail:
          'Move leads smoothly through 7 stages while keeping a full history so conversion numbers stay accurate even when deals reopen or skip ahead.',
      },
      {
        title: 'Bulk Excel/CSV Import with Error Checks',
        detail:
          'Parses large spreadsheets in the background, repairs common Excel file glitches, catches duplicate phone numbers, and shows a preview before saving.',
      },
      {
        title: 'WhatsApp Composer & QR Team Onboarding',
        detail:
          'Send pre-filled WhatsApp messages with automatic name and hospital tags, log every chat on the timeline, and onboard teammates with a quick QR scan.',
      },
    ],
    techStack: [
      'Flutter',
      'Dart',
      'Riverpod',
      'Firestore Rules',
      'Charts',
      'Excel/CSV Import',
      'WhatsApp Links',
      'QR Onboarding',
    ],
    media: [
      {
        src: '/showcase/leadvora-analytics.png',
        type: 'image',
        label: 'Analytics Dashboard',
        caption: 'Revenue tracking, stage conversions, team leaderboard, and trend comparisons.',
      },
      {
        src: '/showcase/leadvora-kanban.mp4',
        type: 'video',
        label: 'Sales Board',
        caption: '7-stage drag-and-drop board with full stage history and live updates.',
      },
      {
        src: '/showcase/leadvora-whatsapp.png',
        type: 'image',
        label: 'WhatsApp Composer',
        caption: 'Built-in message templates with automatic contact tags and timeline logging.',
      },
      {
        src: '/showcase/leadvora-import.png',
        type: 'image',
        label: 'Excel Importer',
        caption: 'Background spreadsheet import with duplicate checks and a pre-save preview.',
      },
    ],
  },
  {
    id: 'billdot',
    title: 'Bill Dot',
    shortTitle: 'Bill Dot',
    badge: 'Android Billing App • Solo Built',
    category: 'Android Billing App',
    year: '2026',
    span: 'half',
    pitch:
      'A fast, offline billing app for retail counters with instant Bluetooth and Wi-Fi thermal receipt printing and multi-shop sales tracking.',
    metricPills: [
      'Works Offline',
      '58mm/80mm Printing',
      'Combo Offers & QR Login',
    ],
    summaryStats: [
      { label: 'Dart Files', value: '91' },
      { label: 'Frame Rate', value: '60 fps' },
      { label: 'Printers', value: 'BT / Wi-Fi / PDF' },
      { label: 'Photo Size', value: '≤100 KB' },
    ],
    problem:
      'Busy shop counters cannot stop billing when mobile data drops or printers disconnect. Heavy apps also slow down on budget Android phones and run up storage costs.',
    solution:
      'Built an offline-first billing app that saves bills locally with instant daily numbering, prints reliably to Bluetooth and Wi-Fi thermal printers, and caches product photos cleanly.',
    highlights: [
      {
        title: 'Works Completely Offline',
        detail:
          'Creates bills instantly with zero internet connection using local daily serial numbers and syncs summarized daily totals when back online.',
      },
      {
        title: '58mm & 80mm Thermal Printing',
        detail:
          'Prints receipts over Bluetooth, Wi-Fi/LAN thermal printers (with built-in network scanner), and PDF fallback or reprints.',
      },
      {
        title: 'Combo Offers & Shop-Wise Sales Charts',
        detail:
          'Supports combo pricing, accurate paise totals, clear shop-by-shop sales reports, and clean void tracking instead of deleting records.',
      },
      {
        title: 'Smooth Billing Grid & QR Staff Login',
        detail:
          'Stays responsive at 60fps on budget Android phones with cached compressed product photos and quick QR code staff onboarding.',
      },
    ],
    techStack: [
      'Flutter Android',
      'Riverpod',
      'Thermal Printing (ESC/POS)',
      'Bluetooth',
      'Wi-Fi / LAN',
      'Offline Sync',
      'PDF Reprint',
      'QR Login',
    ],
    media: [
      {
        src: '/showcase/billdot-billing.mp4',
        type: 'video',
        label: 'Fast Billing Grid',
        caption: 'Smooth counter billing with instant cart totals and offline bill saving.',
      },
      {
        src: '/showcase/billdot-dashboard.png',
        type: 'image',
        label: 'Sales Overview',
        caption: 'Daily shop totals, sales charts, and clean bill history.',
      },
      {
        src: '/showcase/billdot-printer.png',
        type: 'image',
        label: 'Printer Setup',
        caption: 'Bluetooth and Wi-Fi thermal printer discovery with quick test print.',
      },
      {
        src: '/showcase/billdot-qr.png',
        type: 'image',
        label: 'QR Staff Login',
        caption: 'Fast staff pairing and shop-level access control.',
      },
    ],
  },
  {
    id: 'sindicolpo',
    title: 'sinDiColpo (CareNX Innovations)',
    shortTitle: 'sinDiColpo',
    badge: 'Mobile App & Web Portal • Lead Developer',
    category: 'Mobile App & Web Portal',
    year: '2026',
    span: 'full',
    isNdaSafe: true,
    pitch:
      'Redesigned the entire UI and upgraded core performance, camera controls, external hardware support, and on-device AI for a medical imaging app.',
    metricPills: [
      '6x Faster Capture (13.8s → 2.2s)',
      'Custom Camera Lens Lock',
      'USB Light & Triggers',
      'On-Device AI',
    ],
    summaryStats: [
      { label: 'Updates Shipped', value: '134+' },
      { label: 'Capture Speed', value: '13.8s → 2.2s' },
      { label: 'Report Loading', value: '~13s → ~3s' },
      { label: 'Test Files', value: '75+' },
    ],
    problem:
      'The earlier version took ~13.8 seconds per photo, struggled with macro focus across Android phones, took ~13 seconds to load reports, and needed more reliable hardware controls in clinics with weak internet.',
    solution:
      'Redesigned the UI end to end, locked focus to the main macro camera lens, moved image processing into fast native C++ code, added USB light and volume-button controls, built offline sync and local TV casting, and integrated on-device AI detection.',
    highlights: [
      {
        title: 'Full UI Redesign',
        detail:
          'Overhauled every screen with a clean, consistent design system backed by 75+ automated layout, accessibility, language, and unit tests.',
      },
      {
        title: '6x Faster Photo Capture (13.8s → 2.2s)',
        detail:
          'Moved heavy frame processing and image saving into native C++ code called directly from Flutter, cutting wait times dramatically.',
      },
      {
        title: 'Custom Camera Lens Lock & Zoom',
        detail:
          'Customized the Android Camera2 layer to keep the wide camera locked at close range (~8–10cm) with smooth digital zoom.',
      },
      {
        title: 'USB Light, Volume Triggers & Live TV Cast',
        detail:
          'Added USB-Serial 4-channel light control, hands-free proximity capture, volume-button shutters, kiosk lock mode, and offline Wi-Fi casting with QR pairing.',
      },
      {
        title: 'Offline Sync & On-Device AI Detection',
        detail:
          'Runs PyTorch Mobile and TensorFlow Lite models directly on the device for instant offline assistance with reliable background syncing.',
      },
    ],
    techStack: [
      'Flutter',
      'Kotlin',
      'C/C++',
      'Android Camera2',
      'PyTorch Mobile',
      'TensorFlow Lite',
      'USB Hardware',
      'Offline Sync',
    ],
    media: [], // NDA-safe: minimal summary graphic only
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
    liveLabel: 'Visit Site',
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
    liveLabel: 'Demo on Request',
  },
];

export const CAPABILITIES = [
  {
    id: 'mobile-apps',
    icon: 'Smartphone',
    eyebrow: '01',
    title: 'Mobile Apps (Android & iOS)',
    description:
      'Fast, smooth Flutter apps that work offline and feel native.',
    tags: ['Flutter', 'Android & iOS', 'Offline Support', 'Smooth 60fps UI'],
  },
  {
    id: 'web-dashboards',
    icon: 'LayoutDashboard',
    eyebrow: '02',
    title: 'Web Apps & Admin Dashboards',
    description:
      'Clean dashboards, charts, PDF/Excel exports, and role-based team access.',
    tags: ['React & Flutter Web', 'Sales Charts', 'PDF & Excel Export', 'Team Roles'],
  },
  {
    id: 'business-billing',
    icon: 'Receipt',
    eyebrow: '03',
    title: 'Business & Billing Software',
    description:
      'Custom inventory, sales tracking, GST invoicing, and retail POS systems.',
    tags: ['Inventory Tracking', 'GST Invoicing & UPI QR', 'Lead Boards', 'Retail POS'],
  },
  {
    id: 'hardware-ai',
    icon: 'Cpu',
    eyebrow: '04',
    title: 'Hardware, Camera & AI Features',
    description:
      'Thermal printers, USB devices, custom camera controls, and on-device AI.',
    tags: ['Thermal Printers', 'USB Hardware', 'Custom Camera', 'On-Device AI'],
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
    type: 'Full Time',
    highlights: [
      'Shipped 134+ production updates redesigning the UI and adding 75+ automated layout, accessibility, language, and unit tests.',
      'Made photo capture 6x faster (13.8s → 2.2s) and report loading ~4x faster (~13s → ~3s) by moving heavy image work into native C++ code.',
      'Built custom Camera2 close-range focus lock, smooth zoom, 4-channel USB light control, and volume-button photo triggers.',
      'Added hands-free proximity capture, kiosk device lock, local Wi-Fi live casting with QR pairing, and on-device PyTorch & TensorFlow Lite AI models.',
    ],
    technologies: [
      'Flutter',
      'Kotlin',
      'C/C++',
      'Camera2',
      'PyTorch Mobile',
      'TensorFlow Lite',
      'USB Hardware',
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
      'Solo-built production mobile apps in Flutter with Riverpod, handling data design, UI screens, and app releases.',
      'Set up AWS cloud backends using Lambda, API Gateway, DynamoDB, and Cognito with role-based team access.',
      'Worked directly with business owners to turn daily workflow problems into fast, reliable mobile tools.',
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
      'Built responsive Flutter app screens as part of a 5-person development team.',
      'Connected REST APIs and Google Places APIs, testing requests with Postman and handling loading and error states.',
      'Collaborated daily through Git branches, pull requests, and team code reviews.',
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

export const PROJECT_SCOPES = [
  {
    id: 'mobile-app',
    label: 'Mobile App',
    subject: 'Project Inquiry: Mobile App',
    message:
      "Hi Krishna, I need help building a Mobile App. Here's a quick summary of what I have in mind:",
  },
  {
    id: 'web-dashboard',
    label: 'Web App / Dashboard',
    subject: 'Project Inquiry: Web App / Dashboard',
    message:
      "Hi Krishna, I need help building a Web App / Dashboard. Here's a quick summary of what I have in mind:",
  },
  {
    id: 'billing-business',
    label: 'Billing or Business Tool',
    subject: 'Project Inquiry: Billing or Business Tool',
    message:
      "Hi Krishna, I need help building a Billing or Business Tool. Here's a quick summary of our workflow:",
  },
  {
    id: 'custom-ai',
    label: 'Custom Feature / AI',
    subject: 'Project Inquiry: Custom Feature / AI',
    message:
      "Hi Krishna, I need help building a Custom Feature or on-device AI setup. Here's what we're looking to do:",
  },
];
