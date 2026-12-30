/* Deterministic synthetic datasets for interactive product demonstrations.
   No production records, patient data, or confidential names are included. */

export const LEADVORA_STAGES = [
  { id: 'new', label: 'New' },
  { id: 'contacted', label: 'Contacted' },
  { id: 'qualified', label: 'Qualified' },
];

export const HERO_INITIAL_LEADS = [
  {
    id: 'ld-1',
    name: 'Sahyadri Care Clinic',
    contact: 'Dr. Rohan Kulkarni',
    city: 'Pune',
    stage: 'new',
    valuePaise: 14500000,
    channel: 'Inbound',
    note: 'Requested pricing for 3 clinic desks.',
  },
  {
    id: 'ld-2',
    name: 'Meridian Diagnostics',
    contact: 'Ananya Deshmukh',
    city: 'Mumbai',
    stage: 'new',
    valuePaise: 22000000,
    channel: 'Referral',
    note: 'Interested in offline billing + reports.',
  },
  {
    id: 'ld-3',
    name: 'Oakwood Polyclinic',
    contact: 'Dr. Vikram Nair',
    city: 'Nashik',
    stage: 'contacted',
    valuePaise: 18000000,
    channel: 'WhatsApp',
    note: 'Follow-up call scheduled for Friday.',
  },
  {
    id: 'ld-4',
    name: 'Kalyani Health Center',
    contact: 'Meera Joshi',
    city: 'Pune',
    stage: 'qualified',
    valuePaise: 31000000,
    channel: 'Demo',
    note: 'Ready for rollout proposal.',
  },
];

export const FULL_CRM_INITIAL_LEADS = [
  ...HERO_INITIAL_LEADS,
  {
    id: 'ld-5',
    name: 'Westgate Women’s Clinic',
    contact: 'Dr. Neha Gokhale',
    city: 'Thane',
    stage: 'contacted',
    valuePaise: 16500000,
    channel: 'Excel import',
    note: 'Sent WhatsApp brochure after intro call.',
  },
  {
    id: 'ld-6',
    name: 'Harborview Medical Hub',
    contact: 'Siddharth Rao',
    city: 'Navi Mumbai',
    stage: 'qualified',
    valuePaise: 42000000,
    channel: 'Demo',
    note: 'Security rules review completed with team.',
  },
];

export const ERP_CATEGORIES = [
  { id: 'all', label: 'All lines' },
  { id: 'hardware', label: 'Hardware units' },
  { id: 'kits', label: 'Service kits' },
  { id: 'accessories', label: 'Accessories' },
];

export const ERP_RANGES = [
  { id: '3m', label: '3M', months: 3 },
  { id: '6m', label: '6M', months: 6 },
  { id: '12m', label: '12M', months: 12 },
];

export const ERP_METRICS = [
  { id: 'revenue', label: 'Revenue' },
  { id: 'orders', label: 'Orders' },
  { id: 'inventory', label: 'Inventory' },
];

// 12 months of deterministic synthetic operations data (revenue in integer paise)
export const ERP_SERIES = [
  { month: 'Jan', category: 'hardware', revenuePaise: 24500000, orders: 18, inventory: 64 },
  { month: 'Jan', category: 'kits', revenuePaise: 9200000, orders: 26, inventory: 112 },
  { month: 'Jan', category: 'accessories', revenuePaise: 4100000, orders: 42, inventory: 190 },

  { month: 'Feb', category: 'hardware', revenuePaise: 27800000, orders: 21, inventory: 59 },
  { month: 'Feb', category: 'kits', revenuePaise: 10500000, orders: 29, inventory: 104 },
  { month: 'Feb', category: 'accessories', revenuePaise: 4600000, orders: 48, inventory: 182 },

  { month: 'Mar', category: 'hardware', revenuePaise: 31200000, orders: 24, inventory: 72 },
  { month: 'Mar', category: 'kits', revenuePaise: 11800000, orders: 33, inventory: 118 },
  { month: 'Mar', category: 'accessories', revenuePaise: 5100000, orders: 53, inventory: 210 },

  { month: 'Apr', category: 'hardware', revenuePaise: 28900000, orders: 22, inventory: 68 },
  { month: 'Apr', category: 'kits', revenuePaise: 11200000, orders: 31, inventory: 109 },
  { month: 'Apr', category: 'accessories', revenuePaise: 4950000, orders: 50, inventory: 198 },

  { month: 'May', category: 'hardware', revenuePaise: 33400000, orders: 25, inventory: 75 },
  { month: 'May', category: 'kits', revenuePaise: 12900000, orders: 36, inventory: 124 },
  { month: 'May', category: 'accessories', revenuePaise: 5400000, orders: 56, inventory: 216 },

  { month: 'Jun', category: 'hardware', revenuePaise: 36200000, orders: 27, inventory: 71 },
  { month: 'Jun', category: 'kits', revenuePaise: 13800000, orders: 39, inventory: 119 },
  { month: 'Jun', category: 'accessories', revenuePaise: 5900000, orders: 61, inventory: 205 },

  { month: 'Jul', category: 'hardware', revenuePaise: 34800000, orders: 26, inventory: 78 },
  { month: 'Jul', category: 'kits', revenuePaise: 14100000, orders: 40, inventory: 128 },
  { month: 'Jul', category: 'accessories', revenuePaise: 6200000, orders: 64, inventory: 224 },

  { month: 'Aug', category: 'hardware', revenuePaise: 39500000, orders: 30, inventory: 74 },
  { month: 'Aug', category: 'kits', revenuePaise: 15600000, orders: 44, inventory: 132 },
  { month: 'Aug', category: 'accessories', revenuePaise: 6750000, orders: 69, inventory: 230 },

  { month: 'Sep', category: 'hardware', revenuePaise: 42100000, orders: 32, inventory: 80 },
  { month: 'Sep', category: 'kits', revenuePaise: 16400000, orders: 46, inventory: 126 },
  { month: 'Sep', category: 'accessories', revenuePaise: 7100000, orders: 72, inventory: 218 },

  { month: 'Oct', category: 'hardware', revenuePaise: 45800000, orders: 35, inventory: 77 },
  { month: 'Oct', category: 'kits', revenuePaise: 17900000, orders: 51, inventory: 138 },
  { month: 'Oct', category: 'accessories', revenuePaise: 7600000, orders: 78, inventory: 236 },

  { month: 'Nov', category: 'hardware', revenuePaise: 48200000, orders: 37, inventory: 84 },
  { month: 'Nov', category: 'kits', revenuePaise: 18800000, orders: 53, inventory: 144 },
  { month: 'Nov', category: 'accessories', revenuePaise: 8100000, orders: 83, inventory: 248 },

  { month: 'Dec', category: 'hardware', revenuePaise: 51600000, orders: 39, inventory: 88 },
  { month: 'Dec', category: 'kits', revenuePaise: 20100000, orders: 57, inventory: 152 },
  { month: 'Dec', category: 'accessories', revenuePaise: 8650000, orders: 89, inventory: 256 },
];

export const BILLDOT_PRODUCTS = [
  { id: 'tea', name: 'Filter Coffee', category: 'Beverage', pricePaise: 6000 },
  { id: 'masala', name: 'Masala Chai', category: 'Beverage', pricePaise: 3500 },
  { id: 'sandwich', name: 'Grilled Sandwich', category: 'Snack', pricePaise: 12500 },
  { id: 'bun', name: 'Bun Maska', category: 'Bakery', pricePaise: 5500 },
  { id: 'poha', name: 'Kanda Poha', category: 'Breakfast', pricePaise: 4500 },
  { id: 'combo', name: 'Morning Combo', category: 'Combo', pricePaise: 14900 },
];

export const BILLDOT_DISCOUNTS = [
  { id: 'none', label: 'None', percent: 0 },
  { id: 'five', label: '5% off', percent: 5 },
  { id: 'ten', label: '10% off', percent: 10 },
];

/* Conceptual, privacy-safe architecture map for sinDiColpo.
   No proprietary APIs, clinical records, or internal endpoints are represented. */
export const SINDI_NODES = [
  {
    id: 'camera',
    label: 'Camera2 Layer',
    shortLabel: 'Optics',
    x: 40,
    y: 44,
    w: 150,
    h: 64,
    purpose: 'Locks focus onto the wide macro camera lens (~8–10cm) with smooth digital zoom and physical volume-button shutter triggers.',
    flow: 'Sends raw image frames to the native C++ engine and responds to hardware shutter/proximity inputs.',
    challenge: 'Android devices expose inconsistent camera stacks; keeping macro focus repeatable across hardware required moving control into Camera2.',
    connections: ['usb', 'native'],
  },
  {
    id: 'usb',
    label: 'USB Light Control',
    shortLabel: 'Hardware',
    x: 40,
    y: 164,
    w: 150,
    h: 64,
    purpose: 'Coordinates 4-channel illumination over USB-Serial alongside hands-free proximity triggers.',
    flow: 'Synchronizes light state with the capture layer during framing and acquisition.',
    challenge: 'Recovering gracefully from cable disconnects and rapid channel toggles without interrupting clinic workflow.',
    connections: ['camera'],
  },
  {
    id: 'native',
    label: 'Native C++ Engine',
    shortLabel: 'Processing',
    x: 245,
    y: 104,
    w: 160,
    h: 64,
    purpose: 'Processes captured frames and writes optimized images natively, bridged directly from Flutter.',
    flow: 'Receives raw frames from Camera2, produces processed assets for local AI inference, storage, and display.',
    challenge: 'Eliminating managed-runtime overhead cut photo capture from 13.8s down to 2.2s and report loading from ~13s to ~3s.',
    connections: ['camera', 'ai', 'sync', 'cast'],
  },
  {
    id: 'ai',
    label: 'On-Device AI',
    shortLabel: 'Inference',
    x: 460,
    y: 44,
    w: 150,
    h: 64,
    purpose: 'Runs PyTorch Mobile and TensorFlow Lite models directly on the phone for offline assistance.',
    flow: 'Consumes processed images from the native engine and returns local assistive results without cloud latency.',
    challenge: 'Balancing inference responsiveness and memory footprint on field Android hardware.',
    connections: ['native', 'sync'],
  },
  {
    id: 'sync',
    label: 'Offline Storage & Sync',
    shortLabel: 'Local-first',
    x: 460,
    y: 164,
    w: 150,
    h: 64,
    purpose: 'Persists captured sessions locally in low-connectivity clinics and synchronizes cleanly when online.',
    flow: 'Collects outputs from the native engine and on-device AI, queuing updates for background sync.',
    challenge: 'Preventing data loss or blocked captures when network drops mid-session.',
    connections: ['native', 'ai'],
  },
  {
    id: 'cast',
    label: 'Local Wi-Fi Cast',
    shortLabel: 'Display',
    x: 245,
    y: 230,
    w: 160,
    h: 58,
    purpose: 'Streams live views over local Wi-Fi with quick QR pairing and optional kiosk device lock.',
    flow: 'Receives processed preview frames from the native engine with no internet required.',
    challenge: 'Keeping pairing effortless and display latency low inside offline clinical rooms.',
    connections: ['native'],
  },
];

export const SINDI_EDGES = [
  ['usb', 'camera'],
  ['camera', 'native'],
  ['native', 'ai'],
  ['native', 'sync'],
  ['ai', 'sync'],
  ['native', 'cast'],
];
