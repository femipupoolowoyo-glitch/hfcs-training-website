// ============================================================
// SITE DATA
// Everything in this file represents content that should come
// from a backend/admin panel in the real build. For now it's
// hardcoded so the coder can see exactly what fields each
// content type needs.
// ============================================================

export const HOTLINES = ['08023183481', '07046474707', '07080031682'];

export const CONTACT_EMAIL = 'contact@hfcstraining.com.ng';

export const BANK_DETAILS = {
  accountName: 'Mr Gboyega Olowoyo (CEO & Founder)',
  bank: 'First Bank of Nigeria Limited',
  accountNumber: '3048088090',
};

// --- FREE SHORT COURSES (WhatsApp / Telegram) ---
// status: 'completed' | 'upcoming'  -> toggled from backend
export const SHORT_COURSES = [
  {
    id: 'sc1',
    title: 'Digital Marketing Fundamentals',
    month: 'July 2026',
    duration: '5 Days',
    platform: 'WhatsApp',
    link: '#',
    status: 'upcoming',
  },
  {
    id: 'sc2',
    title: 'Customer Service Excellence',
    month: 'July 2026',
    duration: '3 Days',
    platform: 'Telegram',
    link: '#',
    status: 'upcoming',
  },
  {
    id: 'sc3',
    title: 'Workplace Communication Skills',
    month: 'June 2026',
    duration: '4 Days',
    platform: 'WhatsApp',
    link: '#',
    status: 'completed',
  },
  {
    id: 'sc4',
    title: 'Basic Financial Literacy',
    month: 'June 2026',
    duration: '3 Days',
    platform: 'Telegram',
    link: '#',
    status: 'completed',
  },
  {
    id: 'sc5',
    title: 'CV Writing & Interview Prep',
    month: 'August 2026',
    duration: '2 Days',
    platform: 'WhatsApp',
    link: '#',
    status: 'upcoming',
  },
  {
    id: 'sc6',
    title: 'Intro to Project Management',
    month: 'August 2026',
    duration: '4 Days',
    platform: 'Telegram',
    link: '#',
    status: 'upcoming',
  },
];

// --- SECTORS FOR FACILITATIVE / CORPORATE TRAINING ---
export const SECTORS = [
  'Administration', 'Finance & Audit', 'Human Resources', 'ICT',
  'Security', 'Engineering', 'Warehouse & Logistics', 'Hospitality',
];

export const DELIVERY_MODES = [
  { title: 'Online', desc: 'Live virtual sessions delivered to your team wherever they are.' },
  { title: 'On-site', desc: 'Our facilitators come to your company premises.' },
  { title: 'Off-site', desc: 'Training at a neutral, agreed-upon venue away from the workplace.' },
];

// --- SELF-PACED PROFESSIONAL COURSES (paid) ---
export const PAID_COURSES = [
  {
    id: 'pc1',
    title: 'General HSE (Level 1 & 2)',
    category: 'Health & Safety',
    brief: 'Learn workplace safety fundamentals with interactive videos and exams, at your own pace.',
    fee: 50000,
    image: 'hse',
  },
  {
    id: 'pc2',
    title: 'Food Handling & Hygiene Management',
    category: 'Hospitality',
    brief: 'Designed in line with global food safety standards, with full video and exam access.',
    fee: 50000,
    image: 'food',
  },
  {
    id: 'pc3',
    title: 'Project Management Essentials',
    category: 'Management',
    brief: 'Core project management practice used across industries, self-paced with certification.',
    fee: 45000,
    image: 'pm',
  },
  {
    id: 'pc4',
    title: 'Human Resource Management',
    category: 'HR',
    brief: 'Recruitment, performance management, and HR compliance for modern organisations.',
    fee: 48000,
    image: 'hr',
  },
  {
    id: 'pc5',
    title: 'Financial Accounting Basics',
    category: 'Finance',
    brief: 'Bookkeeping, reporting, and financial statements explained for non-accountants.',
    fee: 45000,
    image: 'finance',
  },
  {
    id: 'pc6',
    title: 'Warehouse & Inventory Management',
    category: 'Logistics',
    brief: 'Stock control, supply chain basics, and warehouse safety best practices.',
    fee: 42000,
    image: 'warehouse',
  },
];

// --- FACILITATORS / PARTNERS ---
export const FACILITATORS = [
  {
    id: 'f1',
    name: 'Prof. Babajide Afolabi',
    title: 'Director, University Computer Centre — Obafemi Awolowo University',
    credentials: 'Ph.D. (Information & Communication Sciences), Université de Lorraine',
    bio: 'An experienced academic and technology leader with a strong background in analytical systems, data, and higher education administration. Brings deep technical rigor to HFCS\u2019 ICT and analytical skills training tracks.',
  },
  {
    id: 'f2',
    name: 'Olisa Vincent',
    title: 'Project Manager, AgriForwards Centre',
    credentials: 'Energy Management & Business Intelligence Specialist',
    bio: 'A collaborative management professional experienced in business intelligence, project management, and real-time reporting. Specialises in energy management, alternative energy development, and operational excellence — leading HFCS\u2019 engineering and project management modules.',
  },
  {
    id: 'f3',
    name: 'Amb. Olufemi O. Olowoyo',
    title: 'Hospitality Consultant, Brand Strategist & Author',
    credentials: 'MIH · FIMC · CMC · ACIPM',
    bio: 'Principal Consultant at Edvans Consult Ltd, a Lagos-based hospitality consulting firm. Widely recognised for transforming hospitality businesses into profitable, sustainable brands through hotel setup, staff training, and brand development. Author of "ABC of Creating a Great Hospitality Brand" and Convener of the Hotel Owners\u2019 Dinner Outreach (HODO). Leads HFCS\u2019 hospitality and brand strategy training.',
  },
];

// --- TESTIMONIALS (placeholder, per request) ---
export const TESTIMONIALS = [
  {
    quote: 'The facilitative training HFCS delivered for our customer service team changed how we handle client complaints. Bookings for the next round are already in.',
    name: 'Adaeze N.',
    role: 'HR Manager, Lagos',
  },
  {
    quote: 'I did the General HSE course on my own schedule and still got proper support whenever I had questions. Certificate came through exactly as promised.',
    name: 'Tunde B.',
    role: 'Self-paced learner, Port Harcourt',
  },
  {
    quote: 'Professional from first contact to delivery. Our warehouse staff retraining was handled on-site with zero disruption to operations.',
    name: 'Chinedu O.',
    role: 'Operations Lead, Abuja',
  },
  {
    quote: 'The free WhatsApp courses are a brilliant entry point — I joined out of curiosity and ended up enrolling in a paid course after.',
    name: 'Funmilayo A.',
    role: 'Short course participant, Lagos',
  },
];
