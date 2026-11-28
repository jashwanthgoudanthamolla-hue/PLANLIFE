/**
 * PLANLIFE — Executive Notion Planning Dashboard
 * Comprehensive client-side state management, 24h circular clock engine,
 * finance manager, goals system, habit streaks, checklist, and focus engine.
 */

// Initial Default State (Pre-populated with user's exact screenshot data)
const DEFAULT_STATE = {
  theme: 'light',
  selectedDate: '2026-09-16',
  
  // 1. DAY PLANNER SCHEDULE BLOCKS (Matching Reference Image 1)
  schedule: {
    '2026-09-16': [
      { id: 'b-0', title: 'Sleep', start: '00:00', end: '05:00', category: 'SLEEP', color: '#3b82f6', completed: true },
      { id: 'b-1', title: 'WORK', start: '05:00', end: '08:00', category: 'WORK', color: '#8b5cf6', completed: true },
      { id: 'b-2', title: 'Get ready', start: '08:00', end: '09:15', category: 'PERSONAL', color: '#06b6d4', completed: true },
      { id: 'b-3', title: 'OFFICE', start: '09:15', end: '09:30', category: 'TRAVEL', color: '#a855f7', completed: true },
      { id: 'b-4', title: 'WORK @ FINX', start: '09:30', end: '21:00', category: 'OFFICE', color: '#ef4444', completed: false },
      { id: 'b-5', title: 'WORK', start: '21:00', end: '23:00', category: 'WORK', color: '#8b5cf6', completed: false },
      { id: 'b-6', title: 'SLEEP', start: '23:00', end: '24:00', category: 'SLEEP', color: '#3b82f6', completed: false }
    ],
    '2026-09-17': []
  },

  // 2. FINANCE MANAGER DATA (INR ₹)
  finance: {
    // i. Available Bank Balances
    banks: [
      { id: 'bk-1', name: 'Primary Salary Account', type: 'Operating Cash', institution: 'HDFC Bank', balance: 84500.00, updated: 'Today' },
      { id: 'bk-2', name: 'High Yield Savings', type: 'Emergency Reserve', institution: 'SBI Bank (7.1%)', balance: 182000.00, updated: 'Yesterday' },
      { id: 'bk-3', name: 'Brokerage Liquid Fund', type: 'Investment Cash', institution: 'Zerodha Cash', balance: 48500.00, updated: 'Sep 14' }
    ],
    // ii. Loans Due
    loans: [
      { id: 'ln-1', name: 'Car Loan EMI', lender: 'HDFC Bank', emi: 18500.00, dueDate: '2026-09-25', remaining: 450000.00, status: 'Active' },
      { id: 'ln-2', name: 'Education Loan', lender: 'SBI Education', emi: 12000.00, dueDate: '2026-10-02', remaining: 280000.00, status: 'Active' }
    ],
    // iii. Credit Cards Due
    cards: [
      { id: 'cc-1', name: 'HDFC Regalia Gold', balance: 21500.00, minDue: 2150.00, dueDate: '2026-09-28', limit: 300000, status: 'Pending' },
      { id: 'cc-2', name: 'ICICI Sapphiro Card', balance: 14200.00, minDue: 1500.00, dueDate: '2026-10-05', limit: 250000, status: 'Pending' },
      { id: 'cc-3', name: 'SBI Cashback Card', balance: 3400.00, minDue: 350.00, dueDate: '2026-09-30', limit: 150000, status: 'Pending' }
    ],
    // iv. Expected Inflows
    inflows: [
      { id: 'inf-1', source: 'Corporate Salary Deposit', category: 'Salary', amount: 165000.00, expectedDate: '2026-09-30', probability: '100%', status: 'Confirmed' },
      { id: 'inf-2', source: 'Consulting Retainer', category: 'Freelance', amount: 45000.00, expectedDate: '2026-10-01', probability: '95%', status: 'Invoiced' },
      { id: 'inf-3', source: 'Quarterly Mutual Fund Returns', category: 'Investment', amount: 8500.00, expectedDate: '2026-10-15', probability: '90%', status: 'Projected' }
    ],
    // v. Future Expenses
    expenses: [
      { id: 'exp-1', title: 'Apartment Rent & Maintenance', category: 'Housing', amount: 35000.00, dueDate: '2026-10-01', recurrence: 'Monthly', status: 'Upcoming' },
      { id: 'exp-2', title: 'Health & Term Insurance', category: 'Health', amount: 4200.00, dueDate: '2026-10-05', recurrence: 'Monthly', status: 'Upcoming' },
      { id: 'exp-3', title: 'SaaS Software & AI Stack', category: 'Business', amount: 3500.00, dueDate: '2026-09-24', recurrence: 'Monthly', status: 'Upcoming' },
      { id: 'exp-4', title: 'Electricity & Fiber Broadband', category: 'Utilities', amount: 2800.00, dueDate: '2026-09-27', recurrence: 'Monthly', status: 'Upcoming' }
    ],
    // vii. Things to Buy / Wishlist
    wishlist: [
      { id: 'wb-1', item: 'Herman Miller Ergonomic Chair', priority: 'High', cost: 95000.00, category: 'Need / Ergonomics', targetDate: '2026-10-15' },
      { id: 'wb-2', item: 'Studio 4K Monitor Setup', priority: 'Medium', cost: 42000.00, category: 'Want / Setup', targetDate: '2026-11-01' },
      { id: 'wb-3', item: 'Sony WH-1000XM5 ANC Headphones', priority: 'Low', cost: 26990.00, category: 'Productivity', targetDate: '2026-12-01' }
    ]
  },

  // 3. GOALS TRACKER (Matching Reference Image 3: BUILD A NOTION TEMPLATE)
  goals: [
    {
      id: 'g-1',
      title: 'BUILD A NOTION TEMPLATE',
      currentSteps: 3,
      totalSteps: 4,
      deadline: '2026-09-30',
      notes: [
        'Define relational database schema for daily sprints & habit trackers',
        'Design executive dark/light typography & high-contrast aesthetics',
        'Integrate 24-hour circular day planner clock & real-time time tracker',
        'Prepare launch documentation, user walkthrough & interactive demo'
      ],
      attachments: [
        { id: 'att-1', title: 'Notion Workspace Blueprint (Notion)', type: 'Notion', url: 'https://www.notion.so' },
        { id: 'att-2', title: 'Product Launch Checklist (PDF)', type: 'PDF', url: '#' }
      ],
      milestones: [
        { id: 'm-1', text: 'Database architecture & relational formulas', done: true },
        { id: 'm-2', text: '24-hour clock SVG widget integration', done: true },
        { id: 'm-3', text: 'Financial net surplus / deficit engine', done: true },
        { id: 'm-4', text: 'Gumroad & Product Hunt public launch', done: false }
      ]
    },
    {
      id: 'g-2',
      title: 'FINANCIAL FREEDOM & SURPLUS ACCUMULATION',
      currentSteps: 4,
      totalSteps: 6,
      deadline: '2026-12-31',
      notes: [
        'Maintain 6-month liquid emergency runway in high-yield savings (SBI/HDFC)',
        'Automate monthly mutual fund SIPs & equity index investments',
        'Eliminate credit card rolling balance to ensure 0% interest penalty',
        'Target ₹5,00,000 net liquid reserve by end of year'
      ],
      attachments: [
        { id: 'att-3', title: 'Annual Wealth & Asset Allocation Model', type: 'Sheet', url: 'https://docs.google.com/spreadsheets' },
        { id: 'att-4', title: 'Term & Health Insurance Policy Details', type: 'PDF', url: '#' }
      ],
      milestones: [
        { id: 'm-5', text: 'Emergency fund target of ₹3,00,000 reached', done: true },
        { id: 'm-6', text: 'SaaS expense audit & recurring cost trimming', done: true },
        { id: 'm-7', text: 'SIP investments automated for Q3 & Q4', done: true },
        { id: 'm-8', text: 'Car loan EMI paydown ahead of schedule', done: true },
        { id: 'm-9', text: 'Achieve ₹4,50,000 net portfolio milestone', done: false },
        { id: 'm-10', text: 'Year-end financial tax & advisory audit', done: false }
      ]
    },
    {
      id: 'g-3',
      title: 'EXECUTIVE HEALTH & PEAK FOCUS',
      currentSteps: 2,
      totalSteps: 5,
      deadline: '2026-11-15',
      notes: [
        'Complete 90-minute uninterrupted deep work sprint every morning before 10 AM',
        'Maintain 5-day weekly strength training & cardio conditioning',
        'Zero phone screen time 45 minutes before sleep to optimize circadian rhythm'
      ],
      attachments: [
        { id: 'att-5', title: 'Deep Work & Circadian Protocol Guidelines', type: 'Doc', url: '#' }
      ],
      milestones: [
        { id: 'm-11', text: 'Establish 14-day morning meditation streak', done: true },
        { id: 'm-12', text: 'Ergonomic workspace setup completed', done: true },
        { id: 'm-13', text: 'Hit 21-day consecutive deep work sprint streak', done: false },
        { id: 'm-14', text: 'Consistent 7.5h sleep score on wearable', done: false },
        { id: 'm-15', text: 'Quarterly biomarker & physical health review', done: false }
      ]
    }
  ],

  // 4. HABIT STREAK TRACKER
  habits: [
    {
      id: 'h-1',
      name: 'Morning Meditation & Breathing (15m)',
      category: 'Mind',
      frequency: 'daily',
      currentStreak: 14,
      bestStreak: 28,
      history: { 'Mon': true, 'Tue': true, 'Wed': true, 'Thu': true, 'Fri': false, 'Sat': false, 'Sun': false }
    },
    {
      id: 'h-2',
      name: 'Deep Work Sprint (90m uninterrupted)',
      category: 'Craft',
      frequency: 'daily',
      currentStreak: 8,
      bestStreak: 21,
      history: { 'Mon': true, 'Tue': true, 'Wed': true, 'Thu': false, 'Fri': false, 'Sat': false, 'Sun': false }
    },
    {
      id: 'h-3',
      name: 'Physical Workout / Strength Training',
      category: 'Body',
      frequency: 'daily',
      currentStreak: 5,
      bestStreak: 19,
      history: { 'Mon': true, 'Tue': true, 'Wed': false, 'Thu': false, 'Fri': false, 'Sat': false, 'Sun': false }
    },
    {
      id: 'h-4',
      name: 'Evening Finance & Schedule Audit',
      category: 'Discipline',
      frequency: 'daily',
      currentStreak: 22,
      bestStreak: 30,
      history: { 'Mon': true, 'Tue': true, 'Wed': true, 'Thu': true, 'Fri': false, 'Sat': false, 'Sun': false }
    }
  ],

  // 5. CHECKLIST & TASKS
  tasks: [
    { id: 't-1', title: 'Review August bank statements & reconcile cash surplus', priority: 'high', tag: 'Finance', dueDate: '2026-09-16', completed: true },
    { id: 't-2', title: 'Draft schema for Notion habit streak formulas 2.0', priority: 'high', tag: 'Work', dueDate: '2026-09-16', completed: false },
    { id: 't-3', title: 'Schedule sync with engineering lead regarding Q4 roadmap', priority: 'medium', tag: 'Work', dueDate: '2026-09-17', completed: false },
    { id: 't-4', title: 'Research ergonomic monitor arm for dual display setup', priority: 'low', tag: 'Personal', dueDate: '2026-09-20', completed: false },
    { id: 't-5', title: 'Refill multivitamins & recovery supplements', priority: 'low', tag: 'Health', dueDate: '2026-09-18', completed: false }
  ],

  // 6. FOCUS & BRAIN DUMP
  focus: {
    top3: [
      { id: 'p1', text: 'Finalize Notion template database architecture', done: false },
      { id: 'p2', text: 'Reconcile loans due and verify credit card autopay', done: true },
      { id: 'p3', text: 'Complete 24-hour circular day planner schedule blocks', done: true }
    ],
    brainDump: 'Remember to verify tax deduction documents for the home office upgrade.\nSend invoice #104 to consulting client.\nBackup Notion workspace before migrating formulas.'
  },

  // 7. DATE-WISE MOOD & VIBE TRACKER
  moods: {
    '2026-09-16': {
      mood: 'energetic',
      score: 8,
      factors: ['work', 'focus'],
      note: 'Crushed the day planner release and kept deep focus for 4+ hours.'
    },
    '2026-09-17': {
      mood: 'ecstatic',
      score: 9,
      factors: ['work', 'creative'],
      note: 'Launched Notion templates and closed pending tasks ahead of schedule.'
    },
    '2026-09-18': {
      mood: 'calm',
      score: 7,
      factors: ['fitness', 'sleep'],
      note: 'Peaceful morning walk and steady progress on financial goals.'
    },
    '2026-09-19': {
      mood: 'happy',
      score: 8,
      factors: ['social', 'mind'],
      note: 'Great discussions and clarity on roadmap execution.'
    },
    '2026-09-20': {
      mood: 'energetic',
      score: 8,
      factors: ['work', 'fitness'],
      note: 'High energy sprint, completed non-negotiable top 3.'
    },
    '2026-09-21': {
      mood: 'ecstatic',
      score: 9,
      factors: ['work', 'finance'],
      note: 'Zero distractions, full financial audit and planning aligned.'
    },
    '2026-09-22': {
      mood: 'energetic',
      score: 8,
      factors: ['work', 'focus'],
      note: 'Ready for peak execution and template optimization.'
    }
  }
};

// =============================================================================
// PIXEL ART ICON PRIMITIVES & INDEXEDDB FILE VAULT
// =============================================================================

const PIXEL_ICONS = {
  sun: '<svg width="18" height="18" viewBox="0 0 16 16" shape-rendering="crispEdges"><rect x="7" y="1" width="2" height="2" fill="#f59e0b"/><rect x="7" y="13" width="2" height="2" fill="#f59e0b"/><rect x="1" y="7" width="2" height="2" fill="#f59e0b"/><rect x="13" y="7" width="2" height="2" fill="#f59e0b"/><rect x="3" y="3" width="2" height="2" fill="#fbbf24"/><rect x="11" y="3" width="2" height="2" fill="#fbbf24"/><rect x="3" y="11" width="2" height="2" fill="#fbbf24"/><rect x="11" y="11" width="2" height="2" fill="#fbbf24"/><path fill="#f59e0b" d="M6 4h4v1H6zM4 6h1v4H4zM11 6h1v4h-1zM6 11h4v1H6z"/><rect x="5" y="5" width="6" height="6" fill="#fbbf24"/><rect x="6" y="6" width="3" height="2" fill="#fef08a"/><rect x="6" y="6" width="1" height="1" fill="#ffffff"/></svg>',
  moon: '<svg width="18" height="18" viewBox="0 0 16 16" shape-rendering="crispEdges"><path fill="#6366f1" d="M6 2h4v1H6zM4 3h2v1H4zM3 4h1v2H3zM2 6h1v4H2zM3 10h1v2H3zM4 12h2v1H4zM6 13h5v1H6z"/><path fill="#818cf8" d="M6 3h3v1H7v2H5v4h2v2h4v1H6v-1H4v-2H3V6h1V4h2z"/><path fill="#38bdf8" d="M5 4h2v1H5zM4 5h1v5H4zM5 11h3v1H5z"/><rect x="11" y="3" width="1" height="3" fill="#fbbf24"/><rect x="10" y="4" width="3" height="1" fill="#fbbf24"/><rect x="11" y="4" width="1" height="1" fill="#fef08a"/><rect x="12" y="8" width="2" height="2" fill="#38bdf8"/></svg>',
  edit: '<svg width="14" height="14" viewBox="0 0 16 16" shape-rendering="crispEdges"><path fill="#f43f5e" d="M12 1h2v1h1v2h-2V3h-1z"/><path fill="#f59e0b" d="M10 3h2v1h1v2h-2V5h-1zM8 5h2v2H8zM6 7h2v2H6zM4 9h2v2H4z"/><path fill="#fde047" d="M9 4h1v1H9zM7 6h1v1H7zM5 8h1v1H5z"/><path fill="currentColor" d="M3 10h1v2H3zM2 12h3v2H2z"/><rect x="2" y="13" width="1" height="1" fill="#181c24"/></svg>',
  trash: '<svg width="14" height="14" viewBox="0 0 16 16" shape-rendering="crispEdges"><path fill="currentColor" d="M6 1h4v1H6zM2 2h12v2H2z"/><path fill="currentColor" d="M3 4h10v10H3z"/><rect x="5" y="5" width="6" height="8" fill="var(--bg-surface)"/><rect x="6" y="6" width="1" height="6" fill="currentColor"/><rect x="9" y="6" width="1" height="6" fill="currentColor"/></svg>',
  flame: '<svg width="15" height="15" viewBox="0 0 16 16" shape-rendering="crispEdges"><path fill="#ea580c" d="M8 1h1v2H8zM7 2h2v2H7zM5 4h5v2H5zM4 6h8v2H4zM3 8h10v4H3zM4 12h8v2H4zM6 14h4v1H6z"/><path fill="#f97316" d="M7 4h2v3H7zM5 7h6v5H5zM6 12h4v1H6z"/><path fill="#fde047" d="M7 8h2v4H7zM6 10h4v3H6z"/><rect x="7" y="11" width="2" height="2" fill="#ffffff"/></svg>',
  trophy: '<svg width="15" height="15" viewBox="0 0 16 16" shape-rendering="crispEdges"><path fill="#d97706" d="M4 2h8v6H4zM2 3h2v3H2zM12 3h2v3h-2zM6 8h4v2H6zM7 10h2v2H7zM4 12h8v2H4z"/><rect x="5" y="3" width="6" height="4" fill="#fbbf24"/><rect x="6" y="3" width="2" height="3" fill="#fef08a"/><rect x="5" y="13" width="6" height="1" fill="#fbbf24"/></svg>',
  bolt: '<svg width="14" height="14" viewBox="0 0 16 16" shape-rendering="crispEdges"><path fill="#0284c7" d="M9 1h3v2H9zM7 3h4v2H7zM5 5h4v2H5zM3 7h10v2H3zM7 9h4v2H7zM6 11h3v2H6zM5 13h2v2H5z"/><path fill="#38bdf8" d="M9 2h2v2H9zM7 4h3v2H7zM5 6h6v2H5zM7 8h3v2H7zM6 10h2v2H6z"/><rect x="8" y="6" width="2" height="1" fill="#ffffff"/></svg>',
  sparkles: '<svg width="15" height="15" viewBox="0 0 16 16" shape-rendering="crispEdges"><path fill="#38bdf8" d="M6 1h1v3H6zM6 9h1v3H6zM2 5h3v1H2zM8 5h3v1H8zM5 4h3v3H5z"/><rect x="6" y="5" width="1" height="1" fill="#ffffff"/><path fill="#fde047" d="M12 8h1v2h-1zM12 12h1v2h-1zM10 10h2v1h-2zM13 10h2v1h-2zM12 10h1v1h-1z"/><rect x="2" y="11" width="2" height="2" fill="#a855f7"/></svg>',
  calendar: '<svg width="24" height="24" viewBox="0 0 16 16" shape-rendering="crispEdges"><path fill="#ef4444" d="M2 3h12v3H2z"/><rect x="4" y="1" width="2" height="3" fill="currentColor"/><rect x="10" y="1" width="2" height="3" fill="currentColor"/><path fill="currentColor" d="M2 6h12v8H2z"/><rect x="3" y="7" width="10" height="6" fill="var(--bg-surface)"/><rect x="4" y="8" width="2" height="2" fill="currentColor"/><rect x="7" y="8" width="2" height="2" fill="#10b981"/><rect x="10" y="8" width="2" height="2" fill="currentColor"/><rect x="4" y="11" width="2" height="1" fill="currentColor"/><rect x="7" y="11" width="2" height="1" fill="currentColor"/></svg>',
  upload: '<svg width="14" height="14" viewBox="0 0 16 16" shape-rendering="crispEdges"><path fill="#38bdf8" d="M7 2h2v7H7zM5 4h2v2H5zM9 4h2v2H9zM6 3h4v1H6z"/><path fill="currentColor" d="M2 10h2v4H2zM12 10h2v4h-2zM2 12h12v2H2z"/></svg>',
  open: '<svg width="14" height="14" viewBox="0 0 16 16" shape-rendering="crispEdges"><path fill="#38bdf8" d="M8 2h6v6h-2V5h-2V3H8zM7 7h2v2H7zM9 5h2v2H9z"/><path fill="currentColor" d="M2 4h5v2H4v6h6V9h2v5H2z"/></svg>',
  download: '<svg width="14" height="14" viewBox="0 0 16 16" shape-rendering="crispEdges"><path fill="#10b981" d="M7 2h2v7H7zM5 7h2v2H5zM9 7h2v2H9zM6 9h4v1H6z"/><path fill="currentColor" d="M2 10h2v4H2zM12 10h2v4h-2zM2 12h12v2H2z"/></svg>'
};

const FileVault = {
  dbName: 'pandalife_vault_v1',
  storeName: 'files',
  cache: new Map(),
  _dbPromise: null,

  openDB() {
    if (this._dbPromise) return this._dbPromise;
    this._dbPromise = new Promise((resolve) => {
      try {
        if (typeof indexedDB === 'undefined') {
          resolve(null);
          return;
        }
        const req = indexedDB.open(this.dbName, 1);
        req.onupgradeneeded = (e) => {
          const db = e.target.result;
          if (!db.objectStoreNames.contains(this.storeName)) {
            db.createObjectStore(this.storeName, { keyPath: 'id' });
          }
        };
        req.onsuccess = (e) => resolve(e.target.result);
        req.onerror = () => resolve(null);
      } catch (err) {
        resolve(null);
      }
    });
    return this._dbPromise;
  },

  async put(id, dataUrl, fileName = '', mimeType = '') {
    if (!id || !dataUrl) return false;
    const record = { id, dataUrl, fileName, mimeType, savedAt: Date.now() };
    this.cache.set(id, record);
    try {
      const db = await this.openDB();
      if (!db) return true;
      return await new Promise((resolve) => {
        const tx = db.transaction(this.storeName, 'readwrite');
        tx.objectStore(this.storeName).put(record);
        tx.oncomplete = () => resolve(true);
        tx.onerror = () => resolve(false);
      });
    } catch (e) {
      return false;
    }
  },

  async get(id) {
    if (!id) return null;
    if (this.cache.has(id)) return this.cache.get(id);
    try {
      const db = await this.openDB();
      if (!db) return null;
      return await new Promise((resolve) => {
        const tx = db.transaction(this.storeName, 'readonly');
        const req = tx.objectStore(this.storeName).get(id);
        req.onsuccess = () => {
          const res = req.result || null;
          if (res) this.cache.set(id, res);
          resolve(res);
        };
        req.onerror = () => resolve(null);
      });
    } catch (e) {
      return null;
    }
  },

  async remove(id) {
    if (!id) return;
    this.cache.delete(id);
    try {
      const db = await this.openDB();
      if (!db) return;
      const tx = db.transaction(this.storeName, 'readwrite');
      tx.objectStore(this.storeName).delete(id);
    } catch (e) {}
  }
};

// =============================================================================
// MAIN APPLICATION CORE
// =============================================================================

class PlanLifeApp {
  constructor() {
    window.app = this;
    if (typeof app !== 'undefined') {
      try { app = this; } catch (e) {}
    }
    this.STORAGE_KEY = 'planlife_state_v3';
    this.instanceId = 'widget-' + Math.random().toString(36).substring(2, 9);
    // Detect storage availability; fall back to sessionStorage if localStorage is blocked
    this._storage = this._getStorage();
    // One-time cleanup: strip any base64 data: blobs from stored state to free quota
    this._cleanStoredBlobs();
    this.state = this.loadState();
    
    // Parse URL Query Parameters & Hash for Widget Mode & Notion Embeds
    const params = new URLSearchParams(window.location.search);
    let widgetParam = (params.get('widget') || '').toLowerCase();
    
    // Also check location hash if ?widget= was omitted
    if (!widgetParam && window.location.hash) {
      const h = window.location.hash.replace('#', '').toLowerCase();
      if (['kpi', 'kpis', 'clock', 'clockdial', 'schedule', 'planner', 'habits', 'finance', 'goals', 'checklist', 'tasks', 'focus', 'dashboard'].includes(h)) {
        widgetParam = h;
      }
    }

    let inIframe = false;
    try {
      inIframe = window.self !== window.top;
    } catch (e) {
      inIframe = true;
    }

    // When running inside an iframe (Notion embed) and no widget mode was explicitly specified,
    // default to 'kpi' so the full desktop navbar/header is NEVER shown inside Notion
    if (inIframe && !widgetParam) {
      widgetParam = 'kpi';
    }

    this.inIframe = inIframe;
    this.widgetMode = widgetParam;
    this.themeOverride = (params.get('theme') || '').toLowerCase();
    this.noBg = params.get('nobg') === 'true' || params.get('transparent') === 'true';
    this.noBrk = params.get('nobrk') === 'true' || params.get('hidebreakdown') === 'true';
    const urlDate = params.get('date');
    if (urlDate && /^\d{4}-\d{2}-\d{2}$/.test(urlDate)) {
      this.state.selectedDate = urlDate;
    }

    // Active drag selection state for circular clock
    this.clockDrag = {
      isDragging: false,
      startAngle: null,
      currentAngle: null
    };

    // Active goal ID being edited/attached to
    this.activeGoalId = null;
    this.activeFinanceType = null;
    this.activeBlockId = null;
    this.activeTaskFilter = 'all';

    // Sub-controllers
    this.planner = new DayPlannerController(this);
    this.finance = new FinanceController(this);
    this.goals = new GoalsController(this);
    this.habits = new HabitsController(this);
    this.checklist = new ChecklistController(this);
    this.focusCtrl = new FocusController(this);

    // Cross-widget real-time sync channel
    this.setupCrossWidgetSync();

    this.init();
  }

  // Centralized local-date helpers (prevents UTC/timezone date-shifting bugs)
  formatDateKey(dateObj) {
    const d = dateObj || new Date();
    const y = d.getFullYear();
    const m = String(d.getMonth() + 1).padStart(2, '0');
    const day = String(d.getDate()).padStart(2, '0');
    return `${y}-${m}-${day}`;
  }

  parseDateKey(dateStr) {
    if (!dateStr || typeof dateStr !== 'string') return new Date();
    const parts = dateStr.slice(0, 10).split('-').map(Number);
    if (parts.length === 3 && !isNaN(parts[0]) && !isNaN(parts[1]) && !isNaN(parts[2])) {
      return new Date(parts[0], parts[1] - 1, parts[2]);
    }
    return new Date(dateStr);
  }

  getTodayDateKey() {
    return this.formatDateKey(new Date());
  }

  // Returns the best available storage: localStorage → sessionStorage → memory object
  _getStorage() {
    try {
      const test = '__planlife_test__';
      localStorage.setItem(test, '1');
      localStorage.removeItem(test);
      return localStorage;
    } catch (e) {}
    try {
      const test = '__planlife_test__';
      sessionStorage.setItem(test, '1');
      sessionStorage.removeItem(test);
      console.warn('PlanLife: localStorage blocked, using sessionStorage (data lost on tab close)');
      return sessionStorage;
    } catch (e) {}
    // Ultimate fallback: in-memory store (data lost on page reload, but goals work in-session)
    console.warn('PlanLife: all storage blocked, using memory (data will not persist)');
    const mem = {};
    return {
      getItem: k => mem[k] || null,
      setItem: (k, v) => { mem[k] = v; },
      removeItem: k => { delete mem[k]; }
    };
  }

  // Safely migrates any legacy base64 data: blobs out of localStorage into FileVault (IndexedDB)
  // so files persist cleanly without exceeding 5MB localStorage limits.
  _cleanStoredBlobs() {
    try {
      const raw = this._storage.getItem(this.STORAGE_KEY);
      if (!raw) return;
      const parsed = JSON.parse(raw);
      let changed = false;
      if (parsed.goals) {
        parsed.goals.forEach(g => {
          if (g.attachments) {
            g.attachments = g.attachments.map(att => {
              if (att.url && att.url.startsWith('data:')) {
                changed = true;
                FileVault.put(att.id, att.url, att.fileName || att.title, '');
                return { ...att, url: `vault://${att.id}`, storedInVault: true };
              }
              return att;
            });
          }
        });
      }
      if (changed) {
        this._storage.setItem(this.STORAGE_KEY, JSON.stringify(parsed));
      }
    } catch (e) {}
  }

  loadState() {
    try {
      const stored = this._storage.getItem(this.STORAGE_KEY);
      if (stored) {
        const parsed = JSON.parse(stored);
        const defaults = JSON.parse(JSON.stringify(DEFAULT_STATE));
        const merged = Object.assign({}, defaults, parsed, {
          finance: Object.assign({}, defaults.finance, parsed.finance || {}),
          focus: Object.assign({}, defaults.focus, parsed.focus || {}),
          moods: Object.assign({}, defaults.moods, parsed.moods || {})
        });
        // Auto-heal empty goals from previous empty commit
        if (!merged.goals || !Array.isArray(merged.goals) || (!merged._goalsExplicitlyCleared && merged.goals.length === 0)) {
          merged.goals = JSON.parse(JSON.stringify(DEFAULT_STATE.goals));
        }
        // Auto-heal moods if missing or empty
        if (!merged.moods || typeof merged.moods !== 'object' || Object.keys(merged.moods).length === 0) {
          merged.moods = JSON.parse(JSON.stringify(DEFAULT_STATE.moods));
        }
        return merged;
      }
    } catch (e) {
      console.warn('Could not load saved state, using defaults', e);
    }
    return JSON.parse(JSON.stringify(DEFAULT_STATE));
  }

  saveState() {
    try {
      const stateToSave = JSON.parse(JSON.stringify(this.state));
      if (stateToSave.goals) {
        stateToSave.goals.forEach(g => {
          if (g.attachments) {
            g.attachments = g.attachments.map(att => {
              if (att.url && att.url.startsWith('data:')) {
                FileVault.put(att.id, att.url, att.fileName || att.title, '');
                return { ...att, url: `vault://${att.id}`, storedInVault: true };
              }
              return att;
            });
          }
        });
      }
      this._storage.setItem(this.STORAGE_KEY, JSON.stringify(stateToSave));
    } catch (e) {
      console.error('Error saving state', e);
      if (e.name === 'QuotaExceededError' || e.code === 22) {
        this.showToast('Storage full — delete some attachments to free space', 'warning');
      }
    }
    
    // Broadcast state update to all other embedded Notion widgets in real time
    if (this.syncChannel) {
      try {
        this.syncChannel.postMessage({
          type: 'STATE_UPDATED',
          sender: this.instanceId,
          timestamp: Date.now()
        });
      } catch (err) {
        console.warn('BroadcastChannel error', err);
      }
    }

    this.refreshActiveViews();
  }

  setupCrossWidgetSync() {
    // 1. BroadcastChannel API for instant iframe-to-iframe communication
    if (typeof BroadcastChannel !== 'undefined') {
      try {
        this.syncChannel = new BroadcastChannel('planlife_notion_sync');
        this.syncChannel.onmessage = (event) => {
          if (event.data && event.data.type === 'STATE_UPDATED' && event.data.sender !== this.instanceId) {
            this.handleExternalStateUpdate();
          }
        };
      } catch (e) {
        console.warn('BroadcastChannel not supported', e);
      }
    }

    // 2. Storage event fallback for cross-tab or cross-window sync
    window.addEventListener('storage', (e) => {
      if (e.key === this.STORAGE_KEY) {
        this.handleExternalStateUpdate();
      }
    });
  }

  handleExternalStateUpdate() {
    const newState = this.loadState();
    this.state = newState;
    this.refreshActiveViews();
  }

  refreshActiveViews() {
    if (this.widgetMode) {
      this.renderWidgetView(this.widgetMode);
    } else {
      this.renderDashboard();
      try { this.planner?.render(); } catch (e) {}
      try { this.finance?.render(); } catch (e) {}
      try { this.goals?.render(); } catch (e) {}
      try { this.habits?.render(); } catch (e) {}
      try { this.checklist?.render(); } catch (e) {}
      try { this.focusCtrl?.render(); } catch (e) {}
    }
  }

  init() {
    // Determine active theme (URL override takes precedence, then saved state)
    let activeTheme = this.themeOverride || this.state.theme || 'light';
    this.applyTheme(activeTheme);
    if (this.noBg) {
      document.body.classList.add('theme-transparent');
    }

    this.bindGlobalEvents();

    // Set today's date picker to state date
    const dateInput = document.getElementById('plannerDateInput');
    if (dateInput) {
      dateInput.value = this.state.selectedDate;
    }

    // Initialize all tabs safely so an issue in one module never breaks widget loading
    try { this.planner.init(); } catch (e) { console.error('Planner init error', e); }
    try { this.finance.init(); } catch (e) { console.error('Finance init error', e); }
    try { this.goals.init(); } catch (e) { console.error('Goals init error', e); }
    try { this.habits.init(); } catch (e) { console.error('Habits init error', e); }
    try { this.checklist.init(); } catch (e) { console.error('Checklist init error', e); }
    try { this.focusCtrl.init(); } catch (e) { console.error('Focus init error', e); }

    // If Widget Mode active, initialize dedicated widget layout
    if (this.widgetMode) {
      this.setupWidgetMode(this.widgetMode);
    } else {
      // Default opening tab: Time Planner (Home removed per user preference)
      this.switchTab('dayplanner');
    }

    // Support dynamic hash navigation
    window.addEventListener('hashchange', () => {
      const h = window.location.hash.replace('#', '').toLowerCase();
      if (['kpi', 'kpis', 'clock', 'clockdial', 'schedule', 'planner', 'habits', 'finance', 'goals', 'checklist', 'tasks', 'focus', 'dashboard'].includes(h)) {
        this.widgetMode = h;
        this.setupWidgetMode(h);
      }
    });

    // Intercept back navigation to close open modals gracefully
    window.addEventListener('popstate', () => {
      const activeModal = document.querySelector('.modal-backdrop.active');
      if (activeModal) {
        if (activeModal.id === 'attachmentViewerModal') {
          this.goals?.closeViewer(true);
        } else {
          activeModal.classList.remove('active');
        }
      }
    });

    // Live clock ticker every 30 seconds
    setInterval(() => {
      this.planner.updateLiveTime();
    }, 30000);
  }

  showToast(message, type = 'info') {
    let toast = document.getElementById('planlifeToast');
    if (!toast) {
      toast = document.createElement('div');
      toast.id = 'planlifeToast';
      toast.className = 'planlife-toast';
      document.body.appendChild(toast);
    }
    toast.className = `planlife-toast toast-${type} visible`;
    const icon = type === 'danger' ? '!' : type === 'success' ? '✓' : type === 'warning' ? '!' : 'i';
    toast.innerHTML = `<span style="font-weight:700;">[${icon}]</span><span>${message}</span>`;
    clearTimeout(this._toastTimeout);
    this._toastTimeout = setTimeout(() => {
      toast.classList.remove('visible');
    }, 2800);
  }

  applyTheme(theme) {
    this.state.theme = theme;
    const targets = [document.body, document.documentElement];
    targets.forEach(el => {
      if (el) el.classList.remove('theme-light', 'theme-dark', 'theme-transparent');
    });

    const metaTheme = document.getElementById('themeColorMeta');
    const desktopIcon = document.querySelector('.theme-icon');
    const mobileIcon = document.querySelector('.mobile-theme-icon');

    if (theme === 'dark') {
      targets.forEach(el => {
        if (el) {
          el.classList.add('theme-dark');
          el.style.backgroundColor = '#0b0c10';
        }
      });
      if (metaTheme) metaTheme.setAttribute('content', '#0b0c10');
      if (desktopIcon) desktopIcon.innerHTML = PIXEL_ICONS.sun;
      if (mobileIcon) mobileIcon.innerHTML = PIXEL_ICONS.sun;
    } else if (theme === 'transparent') {
      targets.forEach(el => {
        if (el) {
          el.classList.add('theme-transparent');
          el.style.backgroundColor = 'transparent';
        }
      });
      if (window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches) {
        targets.forEach(el => el && el.classList.add('theme-dark'));
      }
    } else {
      targets.forEach(el => {
        if (el) {
          el.classList.add('theme-light');
          el.style.backgroundColor = '#f4f1ea';
        }
      });
      if (metaTheme) metaTheme.setAttribute('content', '#f4f1ea');
      if (desktopIcon) desktopIcon.innerHTML = PIXEL_ICONS.moon;
      if (mobileIcon) mobileIcon.innerHTML = PIXEL_ICONS.moon;
    }

    try { this.planner?.renderClockDial(); } catch (e) {}
  }

  setupWidgetMode(widgetName) {
    const knownWidgets = ['widget-clock', 'widget-clockdial', 'widget-schedule', 'widget-planner', 'widget-kpi', 'widget-kpis', 'widget-habits', 'widget-finance', 'widget-goals', 'widget-checklist', 'widget-tasks', 'widget-focus', 'widget-dashboard'];
    document.body.classList.remove(...knownWidgets);
    document.documentElement.classList.remove(...knownWidgets);

    document.body.classList.add('is-widget', `widget-${widgetName}`);
    document.documentElement.classList.add('is-widget', `widget-${widgetName}`);

    if (this.inIframe) {
      document.body.classList.add('is-iframe');
      document.documentElement.classList.add('is-iframe');
    }

    if (this.noBg || this.themeOverride === 'transparent') {
      document.body.classList.add('theme-transparent');
      document.documentElement.classList.add('theme-transparent');
    }

    if (this.noBrk) {
      document.body.classList.add('hide-breakdown');
    }

    // Strictly deactivate all tabs before activating the widget's dedicated tab
    document.querySelectorAll('.tab-view').forEach(v => v.classList.remove('active'));

    // Route to appropriate tab and trigger view render
    this.renderWidgetView(widgetName);
  }

  renderWidgetView(widgetName) {
    switch (widgetName) {
      case 'clock':
      case 'clockdial':
      case 'schedule':
      case 'planner':
      case 'kpis':
      case 'kpi':
      case 'dashboard':
        this.switchTab('dayplanner');
        try { this.planner.render(); } catch (e) {}
        break;
      case 'habits':
        this.switchTab('habits');
        try { this.habits.render(); } catch (e) {}
        break;
      case 'finance':
        this.switchTab('finance');
        try { this.finance.render(); } catch (e) {}
        break;
      case 'goals':
        this.switchTab('goals');
        try { this.goals.render(); } catch (e) {}
        break;
      case 'tasks':
      case 'checklist':
        this.switchTab('checklist');
        try { this.checklist.render(); } catch (e) {}
        break;
      case 'focus':
      case 'mood':
      case 'vibe':
        this.switchTab('focus');
        try { this.focusCtrl.render(); } catch (e) {}
        break;
      default:
        this.switchTab('dayplanner');
        try { this.planner.render(); } catch (e) {}
    }
  }

  bindGlobalEvents() {
    // Top Tabs Navigation
    document.querySelectorAll('.nav-tab').forEach(tab => {
      tab.addEventListener('click', (e) => {
        const targetTab = tab.getAttribute('data-tab');
        this.switchTab(targetTab);
      });
    });

    // Mobile Bottom Navigation Bar (Samsung Galaxy A15 5G)
    document.querySelectorAll('.mobile-nav-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        const targetTab = btn.getAttribute('data-tab');
        if (targetTab) {
          this.switchTab(targetTab);
          window.scrollTo({ top: 0, behavior: 'smooth' });
        }
      });
    });

    // Mobile Header Theme Toggle (Save/Backup button removed per user request)
    document.getElementById('mobileThemeToggleBtn')?.addEventListener('click', () => {
      const nextTheme = this.state.theme === 'light' ? 'dark' : 'light';
      this.applyTheme(nextTheme);
      this.saveState();
    });

    // Mobile Header Date Tag
    const headerDateEl = document.getElementById('mobileHeaderDate');
    if (headerDateEl) {
      const now = new Date();
      headerDateEl.textContent = now.toLocaleDateString('en-US', { weekday: 'short', month: 'short', day: 'numeric' }).toUpperCase();
    }

    // Dark/Light Theme Toggle (Desktop)
    document.getElementById('themeToggleBtn')?.addEventListener('click', () => {
      const nextTheme = this.state.theme === 'light' ? 'dark' : 'light';
      this.applyTheme(nextTheme);
      this.saveState();
    });

    // Backup Export (Desktop)
    document.getElementById('exportDataBtn')?.addEventListener('click', () => {
      const dataStr = "data:text/json;charset=utf-8," + encodeURIComponent(JSON.stringify(this.state, null, 2));
      const downloadAnchor = document.createElement('a');
      downloadAnchor.setAttribute("href", dataStr);
      downloadAnchor.setAttribute("download", `pandalife_backup_${this.getTodayDateKey()}.json`);
      document.body.appendChild(downloadAnchor);
      downloadAnchor.click();
      downloadAnchor.remove();
    });

    // Restore Import
    const fileInput = document.getElementById('importFileInput');
    document.getElementById('importDataBtn')?.addEventListener('click', () => {
      fileInput?.click();
    });

    fileInput?.addEventListener('change', (e) => {
      const file = e.target.files[0];
      if (!file) return;
      const reader = new FileReader();
      reader.onload = (event) => {
        try {
          const parsed = JSON.parse(event.target.result);
          this.state = parsed;
          this.saveState();
          location.reload();
        } catch (err) {
          this.showToast('Invalid JSON backup file', 'danger');
        }
      };
      reader.readAsText(file);
    });

    // Reset Demo Data (Iframe-safe double-click confirmation)
    document.getElementById('resetDataBtn')?.addEventListener('click', (e) => {
      const btn = e.currentTarget;
      if (btn.dataset.confirming === 'true') {
        this.state = JSON.parse(JSON.stringify(DEFAULT_STATE));
        this.saveState();
        this.showToast('Workspace reset to default demo data', 'info');
        setTimeout(() => location.reload(), 250);
      } else {
        btn.dataset.confirming = 'true';
        const origHtml = btn.innerHTML;
        btn.innerHTML = '<span>CONFIRM?</span>';
        this.showToast('Click Reset again to confirm resetting all workspace data', 'warning');
        setTimeout(() => {
          btn.innerHTML = origHtml;
          delete btn.dataset.confirming;
        }, 4000);
      }
    });
  }

  switchTab(tabId) {
    // Home tab removed: map legacy 'dashboard' calls safely to 'dayplanner'
    const target = (!tabId || tabId === 'dashboard') ? 'dayplanner' : tabId;
    document.querySelectorAll('.nav-tab').forEach(t => {
      t.classList.toggle('active', t.getAttribute('data-tab') === target);
    });
    document.querySelectorAll('.mobile-nav-btn').forEach(t => {
      t.classList.toggle('active', t.getAttribute('data-tab') === target);
    });
    document.querySelectorAll('.tab-view').forEach(view => {
      view.classList.toggle('active', view.id === `tab-${target}`);
    });

    if (target === 'dayplanner') {
      try { this.planner.render(); } catch (e) {}
    } else if (target === 'finance') {
      try { this.finance.render(); } catch (e) {}
    } else if (target === 'goals') {
      try { this.goals.render(); } catch (e) {}
    } else if (target === 'habits') {
      try { this.habits.render(); } catch (e) {}
    } else if (target === 'checklist') {
      try { this.checklist.render(); } catch (e) {}
    } else if (target === 'focus') {
      try { this.focusCtrl.render(); } catch (e) {}
    }
  }

  // =========================================================================
  // LEGACY DASHBOARD NO-OP (Home tab removed per user request)
  // =========================================================================
  renderDashboard() {
    if (!document.getElementById('tab-dashboard')) return;
    // 1. Finance KPIs
    const finSummary = this.finance.calculateNetSurplus();
    const kpiSurplus = document.getElementById('kpiNetSurplus');
    const kpiStatus = document.getElementById('kpiSurplusStatus');
    const kpiRunway = document.getElementById('kpiRunwayText');

    if (kpiSurplus) {
      kpiSurplus.textContent = (finSummary.netSurplus >= 0 ? '+₹' : '-₹') + Math.abs(finSummary.netSurplus).toLocaleString('en-IN', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
      if (finSummary.netSurplus >= 0) {
        kpiSurplus.classList.remove('text-danger');
        kpiSurplus.classList.add('text-success');
        kpiStatus.className = 'kpi-badge badge-success';
        kpiStatus.textContent = 'Healthy Surplus';
      } else {
        kpiSurplus.classList.remove('text-success');
        kpiSurplus.classList.add('text-danger');
        kpiStatus.className = 'kpi-badge badge-danger';
        kpiStatus.textContent = 'Deficit Warning';
      }
      kpiRunway.textContent = `${finSummary.runwayMonths.toFixed(1)} mos runway`;
    }

    // 2. Schedule KPIs
    const date = this.state.selectedDate;
    const blocks = this.state.schedule[date] || [];
    let totalMinutes = 0;
    blocks.forEach(b => {
      const [sh, sm] = b.start.split(':').map(Number);
      const [eh, em] = b.end.split(':').map(Number);
      const startMin = sh * 60 + sm;
      const endMin = (eh === 24 ? 24 * 60 : eh * 60 + em);
      totalMinutes += Math.max(0, endMin - startMin);
    });
    const hours = (totalMinutes / 60).toFixed(1);
    const kpiHours = document.getElementById('kpiScheduledHours');
    const kpiBlocks = document.getElementById('kpiBlocksCount');
    const kpiActive = document.getElementById('kpiActiveBlock');

    if (kpiHours) kpiHours.innerHTML = `${hours}h <span class="kpi-unit">/ 24h</span>`;
    if (kpiBlocks) kpiBlocks.textContent = `${blocks.length} Blocks`;

    // Active block determination
    const now = new Date();
    const curMin = now.getHours() * 60 + now.getMinutes();
    let currentBlock = null;
    blocks.forEach(b => {
      const [sh, sm] = b.start.split(':').map(Number);
      const [eh, em] = b.end.split(':').map(Number);
      const startMin = sh * 60 + sm;
      const endMin = (eh === 24 ? 24 * 60 : eh * 60 + em);
      if (curMin >= startMin && curMin < endMin) {
        currentBlock = b;
      }
    });
    if (kpiActive) {
      kpiActive.textContent = currentBlock ? `Now: ${currentBlock.title}` : 'Now: Free Time';
    }

    // 3. Habits KPIs
    const totalHabits = this.state.habits.length;
    let doneTodayCount = 0;
    let topStreak = 0;
    this.state.habits.forEach(h => {
      if (h.history['Wed']) doneTodayCount++; // using Wednesday for current snapshot
      if (h.currentStreak > topStreak) topStreak = h.currentStreak;
    });
    const habitRate = totalHabits > 0 ? Math.round((doneTodayCount / totalHabits) * 100) : 0;
    const kpiHabits = document.getElementById('kpiHabitsCompleted');
    const kpiHabitRate = document.getElementById('kpiHabitRate');
    const kpiTopStreak = document.getElementById('kpiTopStreak');
    if (kpiHabits) kpiHabits.textContent = `${doneTodayCount} / ${totalHabits}`;
    if (kpiHabitRate) kpiHabitRate.textContent = `${habitRate}% Done`;
    if (kpiTopStreak) kpiTopStreak.textContent = `Top Streak: ${topStreak}d`;

    // 4. Tasks KPIs
    const totalTasks = this.state.tasks.length;
    const pendingTasks = this.state.tasks.filter(t => !t.completed).length;
    const dueToday = this.state.tasks.filter(t => t.dueDate === this.state.selectedDate && !t.completed).length;
    const doneTasks = totalTasks - pendingTasks;
    const kpiTasksPending = document.getElementById('kpiTasksPending');
    const kpiDueToday = document.getElementById('kpiTasksDueToday');
    const kpiTasksCompleted = document.getElementById('kpiTasksCompletedToday');
    if (kpiTasksPending) kpiTasksPending.innerHTML = `${pendingTasks} <span class="kpi-unit">pending</span>`;
    if (kpiDueToday) kpiDueToday.textContent = `${dueToday} Due Today`;
    if (kpiTasksCompleted) kpiTasksCompleted.textContent = `${doneTasks} completed`;

    // 5. Dashboard Timeline List
    const timelineContainer = document.getElementById('dashScheduleTimeline');
    if (timelineContainer) {
      if (blocks.length === 0) {
        timelineContainer.innerHTML = `<div class="text-muted" style="padding: 16px 0;">No schedule blocks for today. Open Day Planner to add.</div>`;
      } else {
        timelineContainer.innerHTML = blocks.map(b => {
          const [sh, sm] = b.start.split(':').map(Number);
          const [eh, em] = b.end.split(':').map(Number);
          const startMin = sh * 60 + sm;
          const endMin = (eh === 24 ? 24 * 60 : eh * 60 + em);
          const isActive = (curMin >= startMin && curMin < endMin);
          return `
            <div class="dash-time-slot ${isActive ? 'is-active' : ''}" style="border-left-color: ${b.color};">
              <span class="slot-time">${b.start} → ${b.end}</span>
              <span class="slot-title">${b.title}</span>
              <span class="slot-category" style="background-color: ${b.color}22; color: ${b.color};">${b.category}</span>
            </div>
          `;
        }).join('');
      }
    }

    // 6. Dashboard Goals Mini List
    const dashGoalsList = document.getElementById('dashGoalsList');
    if (dashGoalsList) {
      if (!this.state.goals || this.state.goals.length === 0) {
        dashGoalsList.innerHTML = `
          <div class="dash-goal-empty">
            <span>No strategic goals tracked yet.</span>
            <button type="button" class="btn btn-xs btn-pill" onclick="app.switchTab('goals')">+ Set Goals</button>
          </div>
        `;
      } else {
        const isDark = document.body.classList.contains('theme-dark') || document.documentElement.classList.contains('theme-dark');
        const trackBg = isDark ? '#334155' : '#e2e8f0';
        const trackFill = isDark ? '#38bdf8' : '#3b82f6';

        dashGoalsList.innerHTML = this.state.goals.map(g => {
          const currentSteps = Number(g.currentSteps) || 0;
          const totalSteps = Math.max(1, Number(g.totalSteps) || 1);
          const pct = Math.min(100, Math.max(0, Math.round((currentSteps / totalSteps) * 100)));
          return `
            <div class="dash-goal-row" onclick="app.switchTab('goals')" style="cursor: pointer;" title="Open in Goals tab">
              <div class="dash-goal-ring">
                <svg viewBox="0 0 36 36" style="width:100%; height:100%; transform: rotate(-90deg);">
                  <path d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831" fill="none" stroke="${trackBg}" stroke-width="3.8"/>
                  <path d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831" fill="none" stroke="${trackFill}" stroke-width="3.8" stroke-dasharray="${pct}, 100" stroke-linecap="round"/>
                </svg>
              </div>
              <div class="dash-goal-info">
                <div class="dash-goal-title">${g.title}</div>
                <div class="dash-goal-steps">${currentSteps}/${totalSteps} steps completed (${pct}%)</div>
              </div>
            </div>
          `;
        }).join('');
      }
    }

    // 7. Dashboard Finance Mini
    const dashFinMini = document.getElementById('dashFinanceMini');
    if (dashFinMini) {
      dashFinMini.innerHTML = `
        <div class="fin-mini-row">
          <span class="fin-mini-lbl">Liquid Bank Balance</span>
          <span class="fin-mini-val">₹${finSummary.totalBanks.toLocaleString('en-IN', { minimumFractionDigits: 2 })}</span>
        </div>
        <div class="fin-mini-row">
          <span class="fin-mini-lbl">Scheduled Loans & Credit Cards</span>
          <span class="fin-mini-val text-danger">−₹${(finSummary.totalLoans + finSummary.totalCards).toLocaleString('en-IN', { minimumFractionDigits: 2 })}</span>
        </div>
        <div class="fin-mini-row">
          <span class="fin-mini-lbl">Expected Income</span>
          <span class="fin-mini-val text-success">+₹${finSummary.totalInflows.toLocaleString('en-IN', { minimumFractionDigits: 2 })}</span>
        </div>
      `;
    }

    // 8. Top 3 Priorities & Today's Mood
    const moodBadge = document.getElementById('dashTodayMoodBadge');
    if (moodBadge) {
      const todayDate = this.state.selectedDate || this.getTodayDateKey();
      const todayMood = (this.state.moods && this.state.moods[todayDate]) ? this.state.moods[todayDate] : null;
      if (todayMood && todayMood.mood) {
        const moodObj = this.focusCtrl?.getMoodOption(todayMood.mood) || { emoji: PIXEL_ICONS.bolt, label: todayMood.mood };
        moodBadge.innerHTML = `<span style="display:inline-flex;align-items:center;">${moodObj.emoji}</span> <span>${moodObj.label}</span> <span style="font-family:var(--font-mono); font-size:11px; opacity:0.8;">(${todayMood.score || 8}/10)</span>`;
        moodBadge.style.display = 'inline-flex';
      } else {
        moodBadge.innerHTML = `<span style="display:inline-flex;align-items:center;">${PIXEL_ICONS.bolt}</span> <span>Log Mood</span>`;
        moodBadge.style.display = 'inline-flex';
      }
    }

    const top3Cont = document.getElementById('dashTop3Container');
    if (top3Cont) {
      top3Cont.innerHTML = this.state.focus.top3.map((item, idx) => `
        <div class="dash-top3-card ${item.done ? 'is-done' : ''}">
          <span class="top3-num-pill">${idx + 1}</span>
          <span style="font-size: 13px; font-weight: 500;">${item.text || 'Not configured'}</span>
        </div>
      `).join('');
    }
  }
}


// =============================================================================
// MODULE 1: 24-HOUR CIRCULAR DAY PLANNER ENGINE (Images 1 & 2)
// =============================================================================

class DayPlannerController {
  constructor(app) {
    this.app = app;
    this.svg = null;
    this.center = 250;
    this.outerRadius = 196;
    this.innerRadius = 112;
  }

  init() {
    this.svg = document.getElementById('clockSvg');
    this.bindEvents();
    this.render();
  }

  bindEvents() {
    // Date navigation
    document.getElementById('prevDayBtn')?.addEventListener('click', () => this.shiftDate(-1));
    document.getElementById('nextDayBtn')?.addEventListener('click', () => this.shiftDate(1));
    document.getElementById('todayBtn')?.addEventListener('click', () => {
      this.setDate(this.app.getTodayDateKey());
    });
    document.getElementById('plannerDateInput')?.addEventListener('change', (e) => {
      this.setDate(e.target.value);
    });

    // Replicate Yesterday Button
    document.getElementById('replicateYesterdayBtn')?.addEventListener('click', () => {
      this.replicateYesterday();
    });

    // Quick Add Button (fallback if present)
    document.getElementById('quickAddBlockBtn')?.addEventListener('click', () => {
      this.openModal();
    });

    // Rollover Button (fallback if present)
    document.getElementById('rolloverBtn')?.addEventListener('click', () => {
      this.rolloverIncomplete();
    });

    // Save Block Modal Button
    document.getElementById('saveBlockBtn')?.addEventListener('click', () => {
      this.saveBlockFromModal();
    });

    // SVG Clock Click & Drag Interaction (Unified Pointer Events for Smooth Mobile Touch & Desktop Mouse)
    if (this.svg) {
      if (window.PointerEvent) {
        this.svg.addEventListener('pointerdown', (e) => this.onClockPointerDown(e));
        this.svg.addEventListener('pointermove', (e) => this.onClockPointerMove(e));
        this.svg.addEventListener('pointerup', (e) => this.onClockPointerUp(e));
        this.svg.addEventListener('pointercancel', (e) => this.onClockPointerUp(e));
      } else {
        this.svg.addEventListener('mousedown', (e) => this.onClockPointerDown(e));
        window.addEventListener('mousemove', (e) => this.onClockPointerMove(e));
        window.addEventListener('mouseup', (e) => this.onClockPointerUp(e));
        this.svg.addEventListener('touchstart', (e) => this.onClockPointerDown(e), { passive: false });
        window.addEventListener('touchmove', (e) => this.onClockPointerMove(e), { passive: false });
        window.addEventListener('touchend', (e) => this.onClockPointerUp(e));
      }
    }
  }

  setDate(newDate) {
    if (!newDate) return;
    this.app.state.selectedDate = newDate;
    const input = document.getElementById('plannerDateInput');
    if (input) input.value = newDate;
    if (this.app.focusCtrl) {
      this.app.focusCtrl.activeDate = newDate;
      const moodInput = document.getElementById('moodDateInput');
      if (moodInput) moodInput.value = newDate;
      try { this.app.focusCtrl.renderMoodTracker(); } catch (e) {}
    }
    this.app.saveState();
    this.render();
  }

  shiftDate(days) {
    const current = this.app.parseDateKey(this.app.state.selectedDate);
    current.setDate(current.getDate() + days);
    const dateStr = this.app.formatDateKey(current);
    this.setDate(dateStr);
  }

  getBlocksForDate() {
    return this.app.state.schedule[this.app.state.selectedDate] || [];
  }

  // Convert time "HH:MM" to angle in degrees (00:00 = 0deg at top)
  timeToAngle(timeStr) {
    const [h, m] = timeStr.split(':').map(Number);
    const totalHours = (h === 24 ? 24 : h) + (m / 60);
    return (totalHours / 24) * 360;
  }

  // Convert angle in degrees to time "HH:MM" snapped to 15-minute increments
  angleToTime(angleDeg) {
    let normalized = (angleDeg % 360 + 360) % 360;
    // 24 hours = 360 deg => 1 hour = 15 deg, 15 mins = 3.75 deg
    const snapUnit = 3.75;
    normalized = Math.round(normalized / snapUnit) * snapUnit;
    const totalMinutes = Math.round((normalized / 360) * 24 * 60);
    const hours = Math.floor(totalMinutes / 60) % 24;
    const minutes = totalMinutes % 60;
    return `${String(hours).padStart(2, '0')}:${String(minutes).padStart(2, '0')}`;
  }

  // Polar to Cartesian conversion where 0 deg is at top (12 o'clock)
  polarToCartesian(radius, angleInDegrees) {
    const angleInRadians = (angleInDegrees - 90) * Math.PI / 180.0;
    return {
      x: this.center + (radius * Math.cos(angleInRadians)),
      y: this.center + (radius * Math.sin(angleInRadians))
    };
  }

  // Construct SVG donut sector path
  describeDonutArc(startAngle, endAngle, innerR, outerR) {
    let angleSpan = endAngle - startAngle;
    if (angleSpan <= 0) angleSpan += 360;
    if (angleSpan > 359.99) angleSpan = 359.99; // prevent full-circle path degenerate

    const endAngleAdjusted = startAngle + angleSpan;
    const startOuter = this.polarToCartesian(outerR, startAngle);
    const endOuter = this.polarToCartesian(outerR, endAngleAdjusted);
    const endInner = this.polarToCartesian(innerR, endAngleAdjusted);
    const startInner = this.polarToCartesian(innerR, startAngle);

    const largeArcFlag = angleSpan > 180 ? 1 : 0;

    return [
      `M ${startOuter.x} ${startOuter.y}`,
      `A ${outerR} ${outerR} 0 ${largeArcFlag} 1 ${endOuter.x} ${endOuter.y}`,
      `L ${endInner.x} ${endInner.y}`,
      `A ${innerR} ${innerR} 0 ${largeArcFlag} 0 ${startInner.x} ${startInner.y}`,
      'Z'
    ].join(' ');
  }

  render() {
    this.renderClockDial();
    this.renderScheduleList();
    this.renderCategoryBreakdown();
    this.updateLiveTime();
  }

  renderClockDial() {
    if (!this.svg) return;
    const blocks = this.getBlocksForDate();
    const isDark = document.documentElement.classList.contains('theme-dark') || 
                   document.body.classList.contains('theme-dark') ||
                   (!document.documentElement.classList.contains('theme-light') && this.app.state.theme !== 'light');

    // Base background layers with luxury gradients & SVG filters
    let svgHtml = `
      <defs>
        <!-- Dial Face Gradient -->
        <radialGradient id="clockDialGrad" cx="50%" cy="50%" r="50%">
          ${isDark 
            ? '<stop offset="0%" stop-color="#182235"/><stop offset="68%" stop-color="#0f1624"/><stop offset="100%" stop-color="#090d16"/>' 
            : '<stop offset="0%" stop-color="#ffffff"/><stop offset="70%" stop-color="#f8fafc"/><stop offset="100%" stop-color="#edf2f7"/>'}
        </radialGradient>
        <!-- Needle Glow -->
        <filter id="needleGlow" x="-20%" y="-20%" width="140%" height="140%">
          <feDropShadow dx="0" dy="0" stdDeviation="3" flood-color="#f59e0b" flood-opacity="0.8"/>
        </filter>
        <!-- Text Glow for readability over colored sectors -->
        <filter id="textGlow" x="-10%" y="-10%" width="120%" height="120%">
          <feDropShadow dx="0" dy="1" stdDeviation="1.5" flood-color="#000000" flood-opacity="0.8"/>
        </filter>
      </defs>

      <!-- Outer Bezel Ring -->
      <circle cx="250" cy="250" r="238" fill="url(#clockDialGrad)" stroke="${isDark ? '#26344d' : '#cbd5e1'}" stroke-width="2.5" />
      <!-- Subtle Decorative Rim Inset -->
      <circle cx="250" cy="250" r="231" fill="none" stroke="${isDark ? 'rgba(56, 189, 248, 0.12)' : 'rgba(0, 0, 0, 0.05)'}" stroke-width="1" />

      <!-- Donut Track Bed -->
      <circle cx="250" cy="250" r="${this.outerRadius}" fill="${isDark ? '#0b101c' : '#f1f5f9'}" stroke="${isDark ? '#1e293b' : '#e2e8f0'}" stroke-width="1.5" />
      <circle cx="250" cy="250" r="${this.innerRadius}" fill="${isDark ? '#070b13' : '#ffffff'}" stroke="${isDark ? '#1e293b' : '#cbd5e1'}" stroke-width="1.5" />
    `;

    // Render 96 15-min sub-ticks & 24 major hour ticks
    for (let i = 0; i < 96; i++) {
      const angle = (i / 96) * 360;
      const isQuarter = (i % 24 === 0); // 0, 6, 12, 18
      const isHour = (i % 4 === 0);
      let tickLength = 4;
      let strokeColor = isDark ? '#1e293b' : '#cbd5e1';
      let strokeWidth = 1;

      if (isQuarter) {
        tickLength = 12;
        strokeColor = '#fbbf24';
        strokeWidth = 2.5;
      } else if (isHour) {
        tickLength = 8;
        strokeColor = isDark ? '#64748b' : '#94a3b8';
        strokeWidth = 1.5;
      }

      const p1 = this.polarToCartesian(this.outerRadius, angle);
      const p2 = this.polarToCartesian(this.outerRadius - tickLength, angle);
      svgHtml += `<line x1="${p1.x}" y1="${p1.y}" x2="${p2.x}" y2="${p2.y}" stroke="${strokeColor}" stroke-width="${strokeWidth}" stroke-linecap="round" />`;
    }

    // Outer Hour Number Labels (Even hours: 00, 02, 04, 06, 08, 10, 12, 14, 16, 18, 20, 22)
    const hoursToLabel = [
      { h: 0, label: '00', cardinal: true },
      { h: 2, label: '02', cardinal: false },
      { h: 4, label: '04', cardinal: false },
      { h: 6, label: '06', cardinal: true },
      { h: 8, label: '08', cardinal: false },
      { h: 10, label: '10', cardinal: false },
      { h: 12, label: '12', cardinal: true },
      { h: 14, label: '14', cardinal: false },
      { h: 16, label: '16', cardinal: false },
      { h: 18, label: '18', cardinal: true },
      { h: 20, label: '20', cardinal: false },
      { h: 22, label: '22', cardinal: false }
    ];

    hoursToLabel.forEach(item => {
      const angle = (item.h / 24) * 360;
      const pos = this.polarToCartesian(217, angle);
      const fillColor = item.cardinal 
        ? '#fbbf24' 
        : (isDark ? '#94a3b8' : '#64748b');
      const fontSize = item.cardinal ? '12.5' : '11';
      const fontWeight = item.cardinal ? '800' : '600';
      svgHtml += `
        <text x="${pos.x}" y="${pos.y + 4}" text-anchor="middle" font-family="'JetBrains Mono', monospace" font-size="${fontSize}" font-weight="${fontWeight}" fill="${fillColor}">
          ${item.label}
        </text>
      `;
    });

    // Render Blocks as Arcs
    blocks.forEach(b => {
      const startAngle = this.timeToAngle(b.start);
      const endAngle = this.timeToAngle(b.end);
      const pathData = this.describeDonutArc(startAngle, endAngle, this.innerRadius, this.outerRadius - 2);
      
      // Calculate midpoint angle for slice label
      let span = endAngle - startAngle;
      if (span <= 0) span += 360;
      const midAngle = (startAngle + span / 2) % 360;
      const midPos = this.polarToCartesian((this.innerRadius + this.outerRadius) / 2, midAngle);

      svgHtml += `
        <g class="clock-sector-group" data-id="${b.id}" style="cursor: pointer;">
          <path d="${pathData}" fill="${b.color}" fill-opacity="${b.completed ? '0.5' : '0.92'}" stroke="${isDark ? '#0b101c' : '#ffffff'}" stroke-width="2" />
          ${span >= 14 ? `
            <text x="${midPos.x}" y="${midPos.y + 3.5}" text-anchor="middle" font-family="'Chakra Petch', sans-serif" font-size="11" font-weight="700" fill="#ffffff" filter="url(#textGlow)" style="pointer-events:none;">
              ${b.title.length > 13 ? b.title.slice(0, 11) + '…' : b.title}
            </text>
          ` : ''}
        </g>
      `;
    });

    // Persistent Drag Preview Layer (never destroyed during pointer/touch drag)
    svgHtml += `<path id="clockDragPreviewArc" d="" fill="#38bdf8" fill-opacity="0.48" stroke="#38bdf8" stroke-width="2.5" stroke-dasharray="6,4" style="display:none; pointer-events:none;" />`;

    // Render Live Current Time Hand (Needle)
    const now = new Date();
    const curTimeStr = `${String(now.getHours()).padStart(2, '0')}:${String(now.getMinutes()).padStart(2, '0')}`;
    const liveAngle = this.timeToAngle(curTimeStr);
    const needleEnd = this.polarToCartesian(this.outerRadius + 8, liveAngle);
    const needleHub = this.polarToCartesian(this.innerRadius - 16, liveAngle);

    svgHtml += `
      <!-- Live Needle Hand -->
      <line x1="${needleHub.x}" y1="${needleHub.y}" x2="${needleEnd.x}" y2="${needleEnd.y}" stroke="#fbbf24" stroke-width="2.5" stroke-linecap="square" filter="url(#needleGlow)" style="pointer-events:none;" />
      <rect x="${needleEnd.x - 4}" y="${needleEnd.y - 4}" width="8" height="8" fill="#fbbf24" stroke="#ffffff" stroke-width="1.5" style="pointer-events:none;" />
      <circle cx="250" cy="250" r="5" fill="#fbbf24" style="pointer-events:none;" />
    `;

    this.svg.innerHTML = svgHtml;
  }

  updateLiveTime() {
    const now = new Date();
    const timeStr = `${String(now.getHours()).padStart(2, '0')}:${String(now.getMinutes()).padStart(2, '0')}`;
    const liveTimeEl = document.getElementById('clockLiveTime');
    if (liveTimeEl) {
      liveTimeEl.textContent = timeStr;
    }
  }

  // Extract coordinates, angle & radial distance in SVG 500x500 coordinate space
  getClockPointerMetrics(e) {
    const rect = this.svg.getBoundingClientRect();
    if (!rect || rect.width === 0 || rect.height === 0) {
      return { angle: 0, radius: 0, clientX: 0, clientY: 0 };
    }
    const touch = (e.touches && e.touches[0]) || (e.changedTouches && e.changedTouches[0]);
    const clientX = touch ? touch.clientX : e.clientX;
    const clientY = touch ? touch.clientY : e.clientY;
    const mouseX = clientX - rect.left;
    const mouseY = clientY - rect.top;
    const svgX = (mouseX / rect.width) * 500;
    const svgY = (mouseY / rect.height) * 500;
    const dx = svgX - this.center;
    const dy = svgY - this.center;
    const radius = Math.hypot(dx, dy);

    let theta = Math.atan2(dy, dx) * 180 / Math.PI;
    let clockAngle = theta + 90;
    if (clockAngle < 0) clockAngle += 360;
    return { angle: clockAngle, radius, clientX, clientY };
  }

  _updateDragPreviewVisual() {
    const drag = this.app.clockDrag;
    const arcEl = document.getElementById('clockDragPreviewArc');
    const labelEl = document.getElementById('clockCenterLabel');
    const previewPill = document.getElementById('clockDragTimePreview');

    if (!drag.isDragging || !drag.hasMoved || Math.abs(drag.cumulativeSweep) < 2) {
      if (arcEl) arcEl.style.display = 'none';
      if (labelEl) labelEl.style.display = 'block';
      if (previewPill) previewPill.style.display = 'none';
      return;
    }

    const sweep = Math.max(-358, Math.min(358, drag.cumulativeSweep));
    let arcStart = drag.startAngle;
    let arcEnd = (drag.startAngle + sweep + 360) % 360;
    if (sweep < 0) {
      arcStart = (drag.startAngle + sweep + 360) % 360;
      arcEnd = drag.startAngle;
    }

    if (arcEl) {
      arcEl.setAttribute('d', this.describeDonutArc(arcStart, arcEnd, this.innerRadius, this.outerRadius - 2));
      arcEl.style.display = 'block';
    }
    if (labelEl) labelEl.style.display = 'none';
    if (previewPill) {
      previewPill.textContent = `${this.angleToTime(arcStart)} → ${this.angleToTime(arcEnd)}`;
      previewPill.style.display = 'block';
    }
  }

  onClockPointerDown(e) {
    if (e.button !== undefined && e.button !== 0 && e.pointerType === 'mouse') return;
    const m = this.getClockPointerMetrics(e);
    // Ignore touches dead-center inside clock hub or outside bezel
    if (m.radius < 72 || m.radius > 248) return;

    if (e.cancelable) e.preventDefault();
    if (e.pointerId !== undefined && this.svg.setPointerCapture) {
      try { this.svg.setPointerCapture(e.pointerId); } catch (_) {}
    }

    const sectorEl = e.target?.closest ? e.target.closest('.clock-sector-group') : null;
    const tappedSectorId = sectorEl ? sectorEl.getAttribute('data-id') : null;

    this.app.clockDrag = {
      isDragging: true,
      pointerId: e.pointerId,
      startAngle: m.angle,
      lastAngle: m.angle,
      currentAngle: m.angle,
      cumulativeSweep: 0,
      startX: m.clientX,
      startY: m.clientY,
      hasMoved: false,
      tappedSectorId
    };
  }

  onClockPointerMove(e) {
    const drag = this.app.clockDrag;
    if (!drag || !drag.isDragging) return;
    if (drag.pointerId !== undefined && e.pointerId !== undefined && drag.pointerId !== e.pointerId) return;
    if (e.cancelable) e.preventDefault();

    const m = this.getClockPointerMetrics(e);
    const moveDist = Math.hypot(m.clientX - drag.startX, m.clientY - drag.startY);
    if (moveDist >= 8) {
      drag.hasMoved = true;
    }

    let delta = m.angle - drag.lastAngle;
    if (delta > 180) delta -= 360;
    if (delta < -180) delta += 360;
    drag.cumulativeSweep += delta;
    drag.lastAngle = m.angle;
    drag.currentAngle = m.angle;

    this._updateDragPreviewVisual();
  }

  onClockPointerUp(e) {
    const drag = this.app.clockDrag;
    if (!drag || !drag.isDragging) return;
    if (drag.pointerId !== undefined && e.pointerId !== undefined && drag.pointerId !== e.pointerId) return;

    if (drag.pointerId !== undefined && this.svg.releasePointerCapture) {
      try { this.svg.releasePointerCapture(drag.pointerId); } catch (_) {}
    }

    drag.isDragging = false;
    const hasMoved = drag.hasMoved;
    const sweep = Math.max(-358, Math.min(358, drag.cumulativeSweep));
    const tappedId = drag.tappedSectorId;
    const startAngle = drag.startAngle;

    this._updateDragPreviewVisual();

    if (hasMoved && Math.abs(sweep) >= 3.75) {
      let arcStart = startAngle;
      let arcEnd = (startAngle + sweep + 360) % 360;
      if (sweep < 0) {
        arcStart = (startAngle + sweep + 360) % 360;
        arcEnd = startAngle;
      }
      const startTime = this.angleToTime(arcStart);
      const endTime = this.angleToTime(arcEnd);
      this.openModal(null, startTime, endTime);
    } else if (!hasMoved && tappedId) {
      this.openModal(tappedId);
    }
  }

  renderScheduleList() {
    const listContainer = document.getElementById('scheduleListContainer');
    const badge = document.getElementById('scheduleBlocksBadge');
    const blocks = this.getBlocksForDate();

    if (badge) {
      badge.textContent = `${blocks.length} BLOCKS`;
    }

    if (!listContainer) return;

    if (blocks.length === 0) {
      listContainer.innerHTML = `
        <div class="schedule-empty-state">
          <div class="empty-icon">${PIXEL_ICONS.calendar}</div>
          <div class="empty-text" style="margin-bottom: 12px;">No blocks scheduled for this date.</div>
          <div style="display: inline-flex; gap: 8px; flex-wrap: wrap; justify-content: center;">
            <button type="button" class="btn btn-sm btn-dark" onclick="app.planner.openModal()">+ ADD BLOCK</button>
            <button type="button" class="btn btn-sm btn-pill" onclick="app.planner.replicateYesterday()">${PIXEL_ICONS.bolt} CLONE PREV</button>
          </div>
        </div>
      `;
      return;
    }

    listContainer.innerHTML = blocks.map(b => `
      <div class="schedule-block-card ${b.completed ? 'is-completed' : ''}" style="border-left-color: ${b.color};">
        <div class="block-left">
          <input type="checkbox" class="block-checkbox" ${b.completed ? 'checked' : ''} onchange="app.planner.toggleBlockCompleted('${b.id}')">
          <div class="block-details">
            <span class="block-title">${b.title}</span>
            <span class="block-time">${b.start} → ${b.end}</span>
          </div>
        </div>
        <div class="block-right">
          <span class="block-cat-pill" style="background-color: ${b.color}20; color: ${b.color}; border: 1px solid ${b.color};">${b.category}</span>
          <button type="button" class="block-action-icon" title="Edit Block" onclick="event.stopPropagation(); app.planner.openModal('${b.id}')">${PIXEL_ICONS.edit}</button>
          <button type="button" class="block-action-icon text-danger" title="Delete Block" onclick="event.stopPropagation(); app.planner.deleteBlock('${b.id}')">${PIXEL_ICONS.trash}</button>
        </div>
      </div>
    `).join('');
  }

  renderCategoryBreakdown() {
    const container = document.getElementById('categoryBarsList');
    if (!container) return;
    const blocks = this.getBlocksForDate();

    const catTotals = {};
    let totalDayMinutes = 0;

    blocks.forEach(b => {
      const [sh, sm] = b.start.split(':').map(Number);
      const [eh, em] = b.end.split(':').map(Number);
      const startMin = sh * 60 + sm;
      const endMin = (eh === 24 ? 24 * 60 : eh * 60 + em);
      const duration = Math.max(0, endMin - startMin);

      if (!catTotals[b.category]) {
        catTotals[b.category] = { minutes: 0, color: b.color };
      }
      catTotals[b.category].minutes += duration;
      totalDayMinutes += duration;
    });

    if (totalDayMinutes === 0) {
      container.innerHTML = `<div class="text-muted" style="font-size: 12px; padding: 6px 0;">No hours scheduled for this date.</div>`;
      return;
    }

    container.innerHTML = Object.entries(catTotals).map(([catName, data]) => {
      const hours = (data.minutes / 60).toFixed(1);
      const pct = Math.round((data.minutes / (24 * 60)) * 100);
      return `
        <div class="cat-bar-item">
          <div class="cat-bar-info">
            <span class="cat-bar-name">
              <span class="cat-dot" style="background-color: ${data.color};"></span>
              ${catName}
            </span>
            <span class="cat-bar-time">${hours}h (${pct}%)</span>
          </div>
          <div class="cat-progress-track">
            <div class="cat-progress-fill" style="width: ${pct}%; background-color: ${data.color};"></div>
          </div>
        </div>
      `;
    }).join('');
  }

  toggleBlockCompleted(id) {
    const blocks = this.getBlocksForDate();
    const block = blocks.find(b => b.id === id);
    if (block) {
      block.completed = !block.completed;
      this.app.saveState();
      this.render();
    }
  }

  openModal(blockId = null, defaultStart = '09:00', defaultEnd = '10:30') {
    this.app.activeBlockId = blockId;
    const modal = document.getElementById('blockModal');
    const titleEl = document.getElementById('blockModalTitle');
    const titleInput = document.getElementById('modalBlockTitle');
    const startInput = document.getElementById('modalBlockStart');
    const endInput = document.getElementById('modalBlockEnd');
    const catInput = document.getElementById('modalBlockCategory');
    const colorInput = document.getElementById('modalBlockColor');

    if (blockId) {
      titleEl.textContent = 'Edit Schedule Block';
      const b = this.getBlocksForDate().find(item => item.id === blockId);
      if (b) {
        titleInput.value = b.title;
        startInput.value = b.start;
        endInput.value = b.end;
        catInput.value = b.category;
        colorInput.value = b.color;
      }
    } else {
      titleEl.textContent = 'Add Schedule Block';
      titleInput.value = '';
      startInput.value = defaultStart;
      endInput.value = defaultEnd;
      catInput.value = 'WORK';
      colorInput.value = '#8b5cf6';
    }

    modal.classList.add('active');
  }

  closeModal() {
    document.getElementById('blockModal')?.classList.remove('active');
    this.app.activeBlockId = null;
  }

  saveBlockFromModal() {
    const title = document.getElementById('modalBlockTitle').value.trim();
    const start = document.getElementById('modalBlockStart').value;
    const end = document.getElementById('modalBlockEnd').value;
    const category = document.getElementById('modalBlockCategory').value;
    const color = document.getElementById('modalBlockColor').value;

    if (!title) {
      this.app.showToast('Please enter a title for the block.', 'warning');
      return;
    }

    const date = this.app.state.selectedDate;
    if (!this.app.state.schedule[date]) {
      this.app.state.schedule[date] = [];
    }

    if (this.app.activeBlockId) {
      // Edit existing
      const b = this.app.state.schedule[date].find(x => x.id === this.app.activeBlockId);
      if (b) {
        b.title = title;
        b.start = start;
        b.end = end;
        b.category = category;
        b.color = color;
      }
    } else {
      // Add new block
      this.app.state.schedule[date].push({
        id: 'b-' + Date.now(),
        title,
        start,
        end,
        category,
        color,
        completed: false
      });
    }

    // Sort blocks chronologically
    this.app.state.schedule[date].sort((a, b) => a.start.localeCompare(b.start));

    this.closeModal();
    this.app.saveState();
    this.render();
    this.app.showToast(this.app.activeBlockId ? 'Schedule block updated' : 'Schedule block added', 'success');
  }

  deleteBlock(id) {
    const date = this.app.state.selectedDate;
    if (this.app.state.schedule[date]) {
      this.app.state.schedule[date] = this.app.state.schedule[date].filter(b => b.id !== id);
      this.app.saveState();
      this.render();
      this.app.showToast('Schedule block deleted', 'danger');
    }
  }

  rolloverIncomplete() {
    const date = this.app.state.selectedDate;
    const blocks = this.app.state.schedule[date] || [];
    const incomplete = blocks.filter(b => !b.completed);

    if (incomplete.length === 0) {
      this.app.showToast('No incomplete blocks to roll over for this day.', 'warning');
      return;
    }

    // Determine next day date
    const d = this.app.parseDateKey(date);
    d.setDate(d.getDate() + 1);
    const nextDate = this.app.formatDateKey(d);

    if (!this.app.state.schedule[nextDate]) {
      this.app.state.schedule[nextDate] = [];
    }

    // Copy incomplete blocks to next day
    incomplete.forEach(b => {
      this.app.state.schedule[nextDate].push({
        ...b,
        id: 'b-' + Date.now() + Math.random().toString(36).substr(2, 4),
        completed: false
      });
    });

    this.app.saveState();
    this.app.showToast(`Successfully rolled over ${incomplete.length} block(s) to ${nextDate}!`, 'success');
    this.setDate(nextDate);
  }

  replicateYesterday() {
    const today = this.app.state.selectedDate;
    const d = this.app.parseDateKey(today);
    d.setDate(d.getDate() - 1);
    const yesterday = this.app.formatDateKey(d);

    let sourceDate = yesterday;
    let sourceBlocks = this.app.state.schedule[yesterday] || [];

    // If yesterday has 0 blocks, intelligently search past days for the most recent day with schedule blocks
    if (sourceBlocks.length === 0) {
      const pastDates = Object.keys(this.app.state.schedule)
        .filter(dt => dt < today && Array.isArray(this.app.state.schedule[dt]) && this.app.state.schedule[dt].length > 0)
        .sort()
        .reverse();
      if (pastDates.length > 0) {
        sourceDate = pastDates[0];
        sourceBlocks = this.app.state.schedule[sourceDate];
      }
    }

    if (!sourceBlocks || sourceBlocks.length === 0) {
      this.app.showToast(`No previous schedule blocks found to replicate.`, 'warning');
      return;
    }

    if (!this.app.state.schedule[today]) {
      this.app.state.schedule[today] = [];
    }

    let addedCount = 0;
    sourceBlocks.forEach(b => {
      const exists = this.app.state.schedule[today].some(existing =>
        existing.start === b.start && existing.end === b.end && existing.title === b.title
      );
      if (!exists) {
        this.app.state.schedule[today].push({
          id: 'b-' + Date.now() + '-' + Math.random().toString(36).substring(2, 6),
          title: b.title,
          start: b.start,
          end: b.end,
          category: b.category,
          color: b.color,
          completed: false
        });
        addedCount++;
      }
    });

    if (addedCount === 0) {
      this.app.showToast(`Schedule blocks from ${sourceDate} are already present today.`, 'info');
      return;
    }

    this.app.state.schedule[today].sort((a, b) => a.start.localeCompare(b.start));
    this.app.saveState();
    this.render();
    this.app.showToast(`${PIXEL_ICONS.bolt} Replicated ${addedCount} block(s) from ${sourceDate}!`, 'success');
  }
}


// =============================================================================
// MODULE 2: FINANCE MANAGER ENGINE
// =============================================================================

class FinanceController {
  constructor(app) {
    this.app = app;
  }

  init() {
    this.bindEvents();
    this.render();
  }

  bindEvents() {
    // Finance Subtabs Switching
    document.querySelectorAll('.finance-subtab').forEach(tab => {
      tab.addEventListener('click', () => {
        const target = tab.getAttribute('data-fintab');
        document.querySelectorAll('.finance-subtab').forEach(t => t.classList.remove('active'));
        document.querySelectorAll('.fin-panel').forEach(p => p.classList.remove('active'));
        tab.classList.add('active');
        document.getElementById(`fpanel-${target}`)?.classList.add('active');
      });
    });

    // Save Finance Item Modal
    document.getElementById('saveFinanceItemBtn')?.addEventListener('click', () => {
      this.saveItemFromModal();
    });

    // Copy AI Financial Advisory Prompt Button
    document.getElementById('copyAiFinancePromptBtn')?.addEventListener('click', () => {
      this.copyAiFinancialPrompt();
    });

    // Preview AI Financial Prompt Button
    document.getElementById('previewAiPromptBtn')?.addEventListener('click', () => {
      this.openPromptModal();
    });
  }

  calculateNetSurplus() {
    const totalBanks = this.app.state.finance.banks.reduce((sum, item) => sum + Number(item.balance || 0), 0);
    const totalLoans = this.app.state.finance.loans.reduce((sum, item) => sum + Number(item.emi || 0), 0);
    const totalCards = this.app.state.finance.cards.reduce((sum, item) => sum + Number(item.balance || 0), 0);
    const totalInflows = this.app.state.finance.inflows.reduce((sum, item) => sum + Number(item.amount || 0), 0);
    const totalExpenses = this.app.state.finance.expenses.reduce((sum, item) => sum + Number(item.amount || 0), 0);
    const totalWishlist = this.app.state.finance.wishlist.reduce((sum, item) => sum + Number(item.cost || 0), 0);

    const totalOutflows = totalLoans + totalCards + totalExpenses;
    const netSurplus = (totalBanks + totalInflows) - totalOutflows;

    // Monthly burn rate (loans + expenses + avg min due)
    const monthlyBurn = totalLoans + totalExpenses;
    const runwayMonths = monthlyBurn > 0 ? (totalBanks / monthlyBurn) : 99;

    return {
      totalBanks,
      totalLoans,
      totalCards,
      totalInflows,
      totalExpenses,
      totalWishlist,
      totalOutflows,
      netSurplus,
      runwayMonths
    };
  }

  render() {
    const summary = this.calculateNetSurplus();

    // Banner Figure
    const bannerFig = document.getElementById('bannerSurplusFigure');
    const bannerExp = document.getElementById('bannerSurplusExplanation');
    if (bannerFig) {
      bannerFig.textContent = (summary.netSurplus >= 0 ? '+₹' : '-₹') + Math.abs(summary.netSurplus).toLocaleString('en-IN', { minimumFractionDigits: 2 });
      bannerFig.className = 'surplus-large-figure' + (summary.netSurplus < 0 ? ' deficit' : '');
    }
    if (bannerExp) {
      bannerExp.textContent = `Total Bank Cash (₹${summary.totalBanks.toLocaleString('en-IN')}) + Inflows (₹${summary.totalInflows.toLocaleString('en-IN')}) − Liabilities & Future Outflows (₹${summary.totalOutflows.toLocaleString('en-IN')})`;
    }

    // Hero Stat Pills
    document.getElementById('statBankTotal').textContent = `₹${summary.totalBanks.toLocaleString('en-IN', { minimumFractionDigits: 2 })}`;
    document.getElementById('statInflowsTotal').textContent = `+₹${summary.totalInflows.toLocaleString('en-IN', { minimumFractionDigits: 2 })}`;
    document.getElementById('statOutflowsTotal').textContent = `−₹${summary.totalOutflows.toLocaleString('en-IN', { minimumFractionDigits: 2 })}`;
    document.getElementById('statWishlistTotal').textContent = `₹${summary.totalWishlist.toLocaleString('en-IN', { minimumFractionDigits: 2 })}`;

    // Subtab Count Badges
    document.getElementById('countBanks').textContent = this.app.state.finance.banks.length;
    document.getElementById('countLoans').textContent = this.app.state.finance.loans.length;
    document.getElementById('countCards').textContent = this.app.state.finance.cards.length;
    document.getElementById('countInflows').textContent = this.app.state.finance.inflows.length;
    document.getElementById('countExpenses').textContent = this.app.state.finance.expenses.length;
    document.getElementById('countWishlist').textContent = this.app.state.finance.wishlist.length;

    // Render Tables
    this.renderBankAccounts();
    this.renderLoans();
    this.renderCards();
    this.renderInflows();
    this.renderExpenses();
    this.renderWishlist(summary.netSurplus);
  }

  renderBankAccounts() {
    const tbody = document.getElementById('bankAccountsTbody');
    if (!tbody) return;
    tbody.innerHTML = this.app.state.finance.banks.map(b => `
      <tr>
        <td data-label="Account"><strong>${b.name}</strong></td>
        <td data-label="Type"><span class="kpi-badge badge-neutral">${b.type}</span></td>
        <td data-label="Institution">${b.institution}</td>
        <td data-label="Balance" class="font-mono"><strong>₹${Number(b.balance).toLocaleString('en-IN', { minimumFractionDigits: 2 })}</strong></td>
        <td data-label="Updated">${b.updated}</td>
        <td data-label="Actions" class="text-right">
          <button type="button" class="block-action-icon" title="Edit Account" onclick="event.stopPropagation(); app.finance.openModal('bank', '${b.id}')">${PIXEL_ICONS.edit}</button>
          <button type="button" class="block-action-icon text-danger" title="Delete Account" onclick="event.stopPropagation(); app.finance.deleteItem('banks', '${b.id}')">${PIXEL_ICONS.trash}</button>
        </td>
      </tr>
    `).join('');
  }

  renderLoans() {
    const tbody = document.getElementById('loansDueTbody');
    if (!tbody) return;
    tbody.innerHTML = this.app.state.finance.loans.map(l => `
      <tr>
        <td data-label="Loan"><strong>${l.name}</strong></td>
        <td data-label="Lender">${l.lender}</td>
        <td data-label="Monthly EMI" class="font-mono text-danger"><strong>₹${Number(l.emi).toLocaleString('en-IN', { minimumFractionDigits: 2 })}</strong> / mo</td>
        <td data-label="Due Date" class="font-mono">${l.dueDate}</td>
        <td data-label="Remaining" class="font-mono">₹${Number(l.remaining).toLocaleString('en-IN', { minimumFractionDigits: 2 })}</td>
        <td data-label="Status"><span class="kpi-badge badge-warning">${l.status}</span></td>
        <td data-label="Actions" class="text-right">
          <button type="button" class="block-action-icon" title="Edit Loan" onclick="event.stopPropagation(); app.finance.openModal('loan', '${l.id}')">${PIXEL_ICONS.edit}</button>
          <button type="button" class="block-action-icon text-danger" title="Delete Loan" onclick="event.stopPropagation(); app.finance.deleteItem('loans', '${l.id}')">${PIXEL_ICONS.trash}</button>
        </td>
      </tr>
    `).join('');
  }

  renderCards() {
    const tbody = document.getElementById('creditCardsTbody');
    if (!tbody) return;
    tbody.innerHTML = this.app.state.finance.cards.map(c => {
      const utilPct = Math.round((c.balance / c.limit) * 100);
      return `
        <tr>
          <td data-label="Card"><strong>${c.name}</strong></td>
          <td data-label="Statement Bal" class="font-mono text-danger"><strong>₹${Number(c.balance).toLocaleString('en-IN', { minimumFractionDigits: 2 })}</strong></td>
          <td data-label="Min Due" class="font-mono">₹${Number(c.minDue).toLocaleString('en-IN', { minimumFractionDigits: 2 })}</td>
          <td data-label="Due Date" class="font-mono">${c.dueDate}</td>
          <td data-label="Utilization">
            <div style="width: 100%; max-width: 170px;">
              <div style="font-size: 11px; margin-bottom: 3px;">${utilPct}% (₹${c.limit.toLocaleString('en-IN')})</div>
              <div class="mini-progress-track">
                <div class="mini-progress-fill" style="width: ${utilPct}%; background-color: ${utilPct > 30 ? '#ef4444' : '#10b981'};"></div>
              </div>
            </div>
          </td>
          <td data-label="Status"><span class="kpi-badge badge-neutral">${c.status}</span></td>
          <td data-label="Actions" class="text-right">
            <button type="button" class="block-action-icon" title="Edit Card" onclick="event.stopPropagation(); app.finance.openModal('card', '${c.id}')">${PIXEL_ICONS.edit}</button>
            <button type="button" class="block-action-icon text-danger" title="Delete Card" onclick="event.stopPropagation(); app.finance.deleteItem('cards', '${c.id}')">${PIXEL_ICONS.trash}</button>
          </td>
        </tr>
      `;
    }).join('');
  }

  renderInflows() {
    const tbody = document.getElementById('expectedInflowsTbody');
    if (!tbody) return;
    tbody.innerHTML = this.app.state.finance.inflows.map(inf => `
      <tr>
        <td data-label="Source"><strong>${inf.source}</strong></td>
        <td data-label="Category"><span class="kpi-badge badge-info">${inf.category}</span></td>
        <td data-label="Amount" class="font-mono text-success"><strong>+₹${Number(inf.amount).toLocaleString('en-IN', { minimumFractionDigits: 2 })}</strong></td>
        <td data-label="Expected Date" class="font-mono">${inf.expectedDate}</td>
        <td data-label="Probability"><span class="kpi-badge badge-success">${inf.probability}</span></td>
        <td data-label="Status">${inf.status}</td>
        <td data-label="Actions" class="text-right">
          <button type="button" class="block-action-icon" title="Edit Inflow" onclick="event.stopPropagation(); app.finance.openModal('inflow', '${inf.id}')">${PIXEL_ICONS.edit}</button>
          <button type="button" class="block-action-icon text-danger" title="Delete Inflow" onclick="event.stopPropagation(); app.finance.deleteItem('inflows', '${inf.id}')">${PIXEL_ICONS.trash}</button>
        </td>
      </tr>
    `).join('');
  }

  renderExpenses() {
    const tbody = document.getElementById('futureExpensesTbody');
    if (!tbody) return;
    tbody.innerHTML = this.app.state.finance.expenses.map(exp => `
      <tr>
        <td data-label="Expense"><strong>${exp.title}</strong></td>
        <td data-label="Category"><span class="kpi-badge badge-neutral">${exp.category}</span></td>
        <td data-label="Amount Due" class="font-mono text-danger"><strong>₹${Number(exp.amount).toLocaleString('en-IN', { minimumFractionDigits: 2 })}</strong></td>
        <td data-label="Due Date" class="font-mono">${exp.dueDate}</td>
        <td data-label="Recurrence">${exp.recurrence}</td>
        <td data-label="Status"><span class="kpi-badge badge-warning">${exp.status}</span></td>
        <td data-label="Actions" class="text-right">
          <button type="button" class="block-action-icon" title="Edit Expense" onclick="event.stopPropagation(); app.finance.openModal('expense', '${exp.id}')">${PIXEL_ICONS.edit}</button>
          <button type="button" class="block-action-icon text-danger" title="Delete Expense" onclick="event.stopPropagation(); app.finance.deleteItem('expenses', '${exp.id}')">${PIXEL_ICONS.trash}</button>
        </td>
      </tr>
    `).join('');
  }

  renderWishlist(currentNetSurplus) {
    const tbody = document.getElementById('thingsToBuyTbody');
    if (!tbody) return;
    tbody.innerHTML = this.app.state.finance.wishlist.map(w => {
      const isAffordable = currentNetSurplus >= w.cost;
      return `
        <tr>
          <td data-label="Item"><strong>${w.item}</strong></td>
          <td data-label="Priority"><span class="priority-tag ${w.priority === 'High' ? 'priority-high' : 'priority-medium'}">${w.priority}</span></td>
          <td data-label="Cost" class="font-mono"><strong>₹${Number(w.cost).toLocaleString('en-IN', { minimumFractionDigits: 2 })}</strong></td>
          <td data-label="Category">${w.category}</td>
          <td data-label="Target Date" class="font-mono">${w.targetDate}</td>
          <td data-label="Affordability">
            <span class="kpi-badge ${isAffordable ? 'badge-success' : 'badge-danger'}">
              ${isAffordable ? '✓ COVERED' : '! ABOVE BUFFER'}
            </span>
          </td>
          <td data-label="Actions" class="text-right">
            <button type="button" class="block-action-icon" title="Edit" onclick="event.stopPropagation(); app.finance.openModal('wishlist', '${w.id}')">${PIXEL_ICONS.edit}</button>
            <button type="button" class="block-action-icon text-danger" title="Delete Item" onclick="event.stopPropagation(); app.finance.deleteItem('wishlist', '${w.id}')">${PIXEL_ICONS.trash}</button>
          </td>
        </tr>
      `;
    }).join('');
  }

  openModal(type, editId = null) {
    this.app.activeFinanceType = type;
    this.app.activeFinanceEditId = editId || null;
    const modal = document.getElementById('financeModal');
    const body = document.getElementById('financeModalBody');
    const titleEl = document.getElementById('financeModalTitle');
    const isEdit = !!editId;

    // Helper to get existing item for pre-population
    const getItem = (arr) => arr.find(x => x.id === editId) || {};
    const f = this.app.state.finance;

    if (type === 'bank') {
      const item = getItem(f.banks);
      titleEl.textContent = isEdit ? 'Edit Bank Account' : 'Add Bank Account';
      body.innerHTML = `
        <div class="form-group">
          <label class="form-label">Account Name</label>
          <input type="text" id="fin_bank_name" class="form-input" placeholder="e.g. Chase Main Checking" value="${item.name || ''}">
        </div>
        <div class="form-group">
          <label class="form-label">Type / Purpose</label>
          <input type="text" id="fin_bank_type" class="form-input" placeholder="e.g. Operating Cash, Emergency Fund" value="${item.type || ''}">
        </div>
        <div class="form-group">
          <label class="form-label">Bank Institution</label>
          <input type="text" id="fin_bank_inst" class="form-input" placeholder="e.g. HDFC Bank, SBI" value="${item.institution || ''}">
        </div>
        <div class="form-group">
          <label class="form-label">Available Balance (₹)</label>
          <input type="number" id="fin_bank_balance" class="form-input" step="1" placeholder="50000" value="${item.balance || ''}">
        </div>
      `;
    } else if (type === 'loan') {
      const item = getItem(f.loans);
      titleEl.textContent = isEdit ? 'Edit Loan / EMI' : 'Add Loan / EMI';
      body.innerHTML = `
        <div class="form-group">
          <label class="form-label">Loan Name</label>
          <input type="text" id="fin_loan_name" class="form-input" placeholder="e.g. Car Loan, Education Loan" value="${item.name || ''}">
        </div>
        <div class="form-group">
          <label class="form-label">Lender</label>
          <input type="text" id="fin_loan_lender" class="form-input" placeholder="e.g. HDFC Bank, SBI" value="${item.lender || ''}">
        </div>
        <div class="form-row-2">
          <div class="form-group">
            <label class="form-label">Monthly EMI (₹)</label>
            <input type="number" id="fin_loan_emi" class="form-input" step="1" placeholder="15000" value="${item.emi || ''}">
          </div>
          <div class="form-group">
            <label class="form-label">Next Due Date</label>
            <input type="date" id="fin_loan_date" class="form-input" value="${item.dueDate || ''}">
          </div>
        </div>
        <div class="form-group">
          <label class="form-label">Total Principal Remaining (₹)</label>
          <input type="number" id="fin_loan_rem" class="form-input" step="1" placeholder="350000" value="${item.remaining || ''}">
        </div>
      `;
    } else if (type === 'card') {
      const item = getItem(f.cards);
      titleEl.textContent = isEdit ? 'Edit Credit Card' : 'Add Credit Card';
      body.innerHTML = `
        <div class="form-group">
          <label class="form-label">Card Name</label>
          <input type="text" id="fin_card_name" class="form-input" placeholder="e.g. HDFC Regalia, ICICI Sapphiro" value="${item.name || ''}">
        </div>
        <div class="form-row-2">
          <div class="form-group">
            <label class="form-label">Statement Balance (₹)</label>
            <input type="number" id="fin_card_bal" class="form-input" step="1" placeholder="15000" value="${item.balance || ''}">
          </div>
          <div class="form-group">
            <label class="form-label">Minimum Due (₹)</label>
            <input type="number" id="fin_card_min" class="form-input" step="1" placeholder="1500" value="${item.minDue || ''}">
          </div>
        </div>
        <div class="form-row-2">
          <div class="form-group">
            <label class="form-label">Payment Due Date</label>
            <input type="date" id="fin_card_date" class="form-input" value="${item.dueDate || ''}">
          </div>
          <div class="form-group">
            <label class="form-label">Credit Limit (₹)</label>
            <input type="number" id="fin_card_limit" class="form-input" step="1000" placeholder="200000" value="${item.limit || ''}">
          </div>
        </div>
      `;
    } else if (type === 'inflow') {
      const item = getItem(f.inflows);
      titleEl.textContent = isEdit ? 'Edit Expected Inflow' : 'Add Expected Inflow';
      body.innerHTML = `
        <div class="form-group">
          <label class="form-label">Source / Description</label>
          <input type="text" id="fin_inflow_desc" class="form-input" placeholder="e.g. Salary, Consulting Retainer" value="${item.source || ''}">
        </div>
        <div class="form-row-2">
          <div class="form-group">
            <label class="form-label">Category</label>
            <input type="text" id="fin_inflow_cat" class="form-input" placeholder="e.g. Salary, Freelance" value="${item.category || ''}">
          </div>
          <div class="form-group">
            <label class="form-label">Amount (₹)</label>
            <input type="number" id="fin_inflow_amt" class="form-input" step="1" placeholder="75000" value="${item.amount || ''}">
          </div>
        </div>
        <div class="form-group">
          <label class="form-label">Expected Date</label>
          <input type="date" id="fin_inflow_date" class="form-input" value="${item.expectedDate || ''}">
        </div>
      `;
    } else if (type === 'expense') {
      const item = getItem(f.expenses);
      titleEl.textContent = isEdit ? 'Edit Future Expense' : 'Add Future Expense';
      body.innerHTML = `
        <div class="form-group">
          <label class="form-label">Expense Title</label>
          <input type="text" id="fin_exp_title" class="form-input" placeholder="e.g. Rent, Quarterly Tax" value="${item.title || ''}">
        </div>
        <div class="form-row-2">
          <div class="form-group">
            <label class="form-label">Amount (₹)</label>
            <input type="number" id="fin_exp_amt" class="form-input" step="1" placeholder="25000" value="${item.amount || ''}">
          </div>
          <div class="form-group">
            <label class="form-label">Due Date</label>
            <input type="date" id="fin_exp_date" class="form-input" value="${item.dueDate || ''}">
          </div>
        </div>
      `;
    } else if (type === 'wishlist') {
      const item = getItem(f.wishlist);
      titleEl.textContent = isEdit ? 'Edit Purchase Plan' : 'Add Things to Buy';
      const wishPrio = item.priority || 'Medium';
      body.innerHTML = `
        <div class="form-group">
          <label class="form-label">Item Name</label>
          <input type="text" id="fin_wish_name" class="form-input" placeholder="e.g. Ergonomic Chair, MacBook Pro" value="${item.item || ''}">
        </div>
        <div class="form-row-2">
          <div class="form-group">
            <label class="form-label">Estimated Cost (₹)</label>
            <input type="number" id="fin_wish_cost" class="form-input" step="1" placeholder="45000" value="${item.cost || ''}">
          </div>
          <div class="form-group">
            <label class="form-label">Priority</label>
            <select id="fin_wish_prio" class="form-input">
              <option value="High" ${wishPrio==='High'?'selected':''}>High</option>
              <option value="Medium" ${wishPrio==='Medium'?'selected':''}>Medium</option>
              <option value="Low" ${wishPrio==='Low'?'selected':''}>Low</option>
            </select>
          </div>
        </div>
        <div class="form-group">
          <label class="form-label">Target Date</label>
          <input type="date" id="fin_wish_date" class="form-input" value="${item.targetDate || ''}">
        </div>
      `;
    }

    modal.classList.add('active');
  }

  closeModal() {
    document.getElementById('financeModal')?.classList.remove('active');
    this.app.activeFinanceType = null;
  }

  saveItemFromModal() {
    const type = this.app.activeFinanceType;
    const editId = this.app.activeFinanceEditId;
    const f = this.app.state.finance;
    if (type === 'bank') {
      const name = document.getElementById('fin_bank_name').value.trim();
      const bType = document.getElementById('fin_bank_type').value.trim();
      const inst = document.getElementById('fin_bank_inst').value.trim();
      const balance = parseFloat(document.getElementById('fin_bank_balance').value) || 0;
      if (!name) { this.app.showToast('Account name is required', 'warning'); return; }
      if (editId) {
        const item = f.banks.find(x => x.id === editId);
        if (item) { item.name = name; item.type = bType; item.institution = inst; item.balance = balance; item.updated = 'Just now'; }
      } else {
        f.banks.push({ id: 'bk-' + Date.now(), name, type: bType, institution: inst, balance, updated: 'Just now' });
      }
    } else if (type === 'loan') {
      const name = document.getElementById('fin_loan_name').value.trim();
      const lender = document.getElementById('fin_loan_lender').value.trim();
      const emi = parseFloat(document.getElementById('fin_loan_emi').value) || 0;
      const dueDate = document.getElementById('fin_loan_date').value || '2026-10-01';
      const remaining = parseFloat(document.getElementById('fin_loan_rem').value) || 0;
      if (!name) { this.app.showToast('Loan name is required', 'warning'); return; }
      this.app.state.finance.loans.push({ id: 'ln-' + Date.now(), name, lender, emi, dueDate, remaining, status: 'Active' });
    } else if (type === 'card') {
      const name = document.getElementById('fin_card_name').value.trim();
      const balance = parseFloat(document.getElementById('fin_card_bal').value) || 0;
      const minDue = parseFloat(document.getElementById('fin_card_min').value) || 0;
      const dueDate = document.getElementById('fin_card_date').value || '2026-10-01';
      const limit = parseFloat(document.getElementById('fin_card_limit').value) || 5000;
      if (!name) { this.app.showToast('Card name is required', 'warning'); return; }
      if (editId) {
        const item = f.cards.find(x => x.id === editId);
        if (item) { item.name = name; item.balance = balance; item.minDue = minDue; item.dueDate = dueDate; item.limit = limit; }
      } else {
        f.cards.push({ id: 'cc-' + Date.now(), name, balance, minDue, dueDate, limit, status: 'Pending' });
      }
    } else if (type === 'inflow') {
      const source = document.getElementById('fin_inflow_desc').value.trim();
      const category = document.getElementById('fin_inflow_cat').value.trim();
      const amount = parseFloat(document.getElementById('fin_inflow_amt').value) || 0;
      const expectedDate = document.getElementById('fin_inflow_date').value || '2026-10-01';
      if (!source) { this.app.showToast('Inflow source is required', 'warning'); return; }
      this.app.state.finance.inflows.push({ id: 'inf-' + Date.now(), source, category, amount, expectedDate, probability: '100%', status: 'Projected' });
    } else if (type === 'expense') {
      const title = document.getElementById('fin_exp_title').value.trim();
      const amount = parseFloat(document.getElementById('fin_exp_amt').value) || 0;
      const dueDate = document.getElementById('fin_exp_date').value || '2026-10-01';
      if (!title) { this.app.showToast('Expense title is required', 'warning'); return; }
      this.app.state.finance.expenses.push({ id: 'exp-' + Date.now(), title, category: 'General', amount, dueDate, recurrence: 'Monthly', status: 'Upcoming' });
    } else if (type === 'wishlist') {
      const item = document.getElementById('fin_wish_name').value.trim();
      const cost = parseFloat(document.getElementById('fin_wish_cost').value) || 0;
      const priority = document.getElementById('fin_wish_prio').value;
      const targetDate = document.getElementById('fin_wish_date').value || '2026-11-01';
      if (!item) { this.app.showToast('Wishlist item name is required', 'warning'); return; }
      this.app.state.finance.wishlist.push({ id: 'wb-' + Date.now(), item, priority, cost, category: 'Wishlist', targetDate });
    }

    this.closeModal();
    this.app.saveState();
    this.render();
    this.app.showToast('Financial record saved', 'success');
  }

  deleteItem(collectionName, id) {
    if (this.app.state.finance[collectionName]) {
      this.app.state.finance[collectionName] = this.app.state.finance[collectionName].filter(x => x.id !== id);
      this.app.saveState();
      this.render();
      this.app.showToast('Financial item deleted', 'danger');
    }
  }

  generateAiFinancialPrompt() {
    const summary = this.calculateNetSurplus();
    const fin = this.app.state.finance;
    const currency = '₹';
    const today = new Date();
    const todayStr = today.toLocaleDateString('en-IN', {
      weekday: 'long',
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    });

    const formatMoney = (val) => {
      const num = Number(val || 0);
      return currency + num.toLocaleString('en-IN', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
    };

    const getDaysRemainingText = (dateStr) => {
      if (!dateStr) return '';
      try {
        const target = new Date(dateStr);
        if (isNaN(target.getTime())) return '';
        const tZero = new Date();
        tZero.setHours(0, 0, 0, 0);
        target.setHours(0, 0, 0, 0);
        const diffDays = Math.round((target - tZero) / (1000 * 60 * 60 * 24));
        if (diffDays < 0) return `[OVERDUE by ${Math.abs(diffDays)}d!]`;
        if (diffDays === 0) return `[DUE TODAY!]`;
        if (diffDays === 1) return `[Due tomorrow!]`;
        return `[Due in ${diffDays}d]`;
      } catch (e) {
        return '';
      }
    };

    let p = `========================================================================\n`;
    p += `PERSONAL FINANCIAL PORTFOLIO & CASH FLOW SNAPSHOT (AI ADVISOR PROMPT)\n`;
    p += `Date of Analysis: ${todayStr}\n`;
    p += `========================================================================\n\n`;

    // 1. Executive Summary
    p += `### 1. EXECUTIVE CASH FLOW & LIQUIDITY SNAPSHOT\n`;
    p += `- Net Projected Cash Surplus / Deficit: ${summary.netSurplus >= 0 ? '+' : '-'}${formatMoney(Math.abs(summary.netSurplus))} (${summary.netSurplus >= 0 ? 'Surplus' : 'Deficit'})\n`;
    p += `- Liquid Bank Cash: ${formatMoney(summary.totalBanks)} (across ${fin.banks.length} accounts)\n`;
    p += `- Expected Cash Inflows: +${formatMoney(summary.totalInflows)} (across ${fin.inflows.length} scheduled sources)\n`;
    p += `- Total Liabilities & Outflows Due: -${formatMoney(summary.totalOutflows)} (Loans EMI + Credit Cards + Future Expenses)\n`;
    p += `- Wishlist / Planned Capital Outlays: ${formatMoney(summary.totalWishlist)} (across ${fin.wishlist.length} items)\n`;
    p += `- Estimated Monthly Fixed Burn: ${formatMoney(summary.totalLoans + summary.totalExpenses)} / month\n`;
    p += `- Cash Runway Buffer: ${summary.runwayMonths > 50 ? 'Over 24 months (>2 years)' : summary.runwayMonths.toFixed(1) + ' months of liquidity'}\n\n`;

    // 2. Bank Accounts
    p += `### 2. LIQUID BANK & CASH RESERVES (${fin.banks.length} Accounts)\n`;
    if (!fin.banks || fin.banks.length === 0) {
      p += `- None recorded.\n`;
    } else {
      fin.banks.forEach((b, i) => {
        p += `${i + 1}. ${b.name}: ${formatMoney(b.balance)} | Type: ${b.type || 'Operating'} | Institution: ${b.institution || 'Bank'} | Last Updated: ${b.updated || 'Recent'}\n`;
      });
      p += `-> Total Liquid Bank Cash: ${formatMoney(summary.totalBanks)}\n`;
    }
    p += `\n`;

    // 3. Loans Due
    p += `### 3. ACTIVE LOANS & EMI DEBT OBLIGATIONS (${fin.loans.length} Loans)\n`;
    if (!fin.loans || fin.loans.length === 0) {
      p += `- No active loans or EMIs recorded.\n`;
    } else {
      fin.loans.forEach((l, i) => {
        const dueTag = getDaysRemainingText(l.dueDate);
        p += `${i + 1}. ${l.name}: Monthly EMI ${formatMoney(l.emi)} | Next Due Date: ${l.dueDate || 'N/A'} ${dueTag} | Remaining Principal: ${formatMoney(l.remaining)} | Lender: ${l.lender || 'N/A'} | Status: ${l.status || 'Active'}\n`;
      });
      p += `-> Total Monthly EMI Outflow: ${formatMoney(summary.totalLoans)}\n`;
      const totalRemainingDebt = fin.loans.reduce((acc, x) => acc + Number(x.remaining || 0), 0);
      p += `-> Total Remaining Debt Principal: ${formatMoney(totalRemainingDebt)}\n`;
    }
    p += `\n`;

    // 4. Credit Cards Due
    p += `### 4. CREDIT CARDS DUE & OUTSTANDING BALANCES (${fin.cards.length} Cards)\n`;
    if (!fin.cards || fin.cards.length === 0) {
      p += `- No credit card dues recorded.\n`;
    } else {
      fin.cards.forEach((c, i) => {
        const util = c.limit > 0 ? Math.round((c.balance / c.limit) * 100) : 0;
        const dueTag = getDaysRemainingText(c.dueDate);
        p += `${i + 1}. ${c.name}: Total Statement Due ${formatMoney(c.balance)} | Min Due: ${formatMoney(c.minDue)} | Payment Due Date: ${c.dueDate || 'N/A'} ${dueTag} | Credit Limit: ${formatMoney(c.limit)} (${util}% Utilized) | Status: ${c.status || 'Pending'}\n`;
      });
      p += `-> Total Credit Card Statement Balance Due: ${formatMoney(summary.totalCards)}\n`;
      const totalMinDue = fin.cards.reduce((acc, x) => acc + Number(x.minDue || 0), 0);
      p += `-> Total Minimum Due: ${formatMoney(totalMinDue)}\n`;
    }
    p += `\n`;

    // 5. Expected Inflows
    p += `### 5. EXPECTED CASH INFLOWS / UPCOMING INCOME (${fin.inflows.length} Sources)\n`;
    if (!fin.inflows || fin.inflows.length === 0) {
      p += `- No upcoming cash inflows recorded.\n`;
    } else {
      fin.inflows.forEach((inf, i) => {
        const dueTag = getDaysRemainingText(inf.expectedDate);
        p += `${i + 1}. ${inf.source}: +${formatMoney(inf.amount)} | Expected Date: ${inf.expectedDate || 'N/A'} ${dueTag} | Category: ${inf.category || 'Income'} | Probability: ${inf.probability || '100%'} | Status: ${inf.status || 'Confirmed'}\n`;
      });
      p += `-> Total Expected Inflow: +${formatMoney(summary.totalInflows)}\n`;
    }
    p += `\n`;

    // 6. Future Expenses
    p += `### 6. UPCOMING FIXED & FUTURE EXPENSES (${fin.expenses.length} Expenses)\n`;
    if (!fin.expenses || fin.expenses.length === 0) {
      p += `- No future expenses recorded.\n`;
    } else {
      fin.expenses.forEach((exp, i) => {
        const dueTag = getDaysRemainingText(exp.dueDate);
        p += `${i + 1}. ${exp.title}: ${formatMoney(exp.amount)} | Due Date: ${exp.dueDate || 'N/A'} ${dueTag} | Category: ${exp.category || 'General'} | Recurrence: ${exp.recurrence || 'Monthly'} | Status: ${exp.status || 'Upcoming'}\n`;
      });
      p += `-> Total Upcoming Expenses: ${formatMoney(summary.totalExpenses)}\n`;
    }
    p += `\n`;

    // 7. Things to Buy / Wishlist
    p += `### 7. THINGS TO BUY & CAPITAL ALLOCATIONS (${fin.wishlist.length} Items)\n`;
    if (!fin.wishlist || fin.wishlist.length === 0) {
      p += `- Wishlist is empty.\n`;
    } else {
      fin.wishlist.forEach((w, i) => {
        const canAfford = summary.netSurplus >= w.cost;
        const dueTag = getDaysRemainingText(w.targetDate);
        p += `${i + 1}. ${w.item}: Cost ${formatMoney(w.cost)} | Priority: ${w.priority || 'Medium'} | Category: ${w.category || 'Wishlist'} | Target Date: ${w.targetDate || 'N/A'} ${dueTag} | Affordability: ${canAfford ? 'Covered by Current Surplus' : 'Exceeds Safe Surplus Buffer'}\n`;
      });
      p += `-> Total Wishlist Cost: ${formatMoney(summary.totalWishlist)}\n`;
    }
    p += `\n`;

    // 8. Advisory Instructions
    p += `========================================================================\n`;
    p += `FINANCIAL ADVISORY PROMPT INSTRUCTIONS FOR AI\n`;
    p += `========================================================================\n`;
    p += `You are an elite Certified Financial Planner (CFP) and cash flow strategist. Based on my comprehensive financial data, liquid bank balances, upcoming cash inflows, debt EMIs, credit card statement dues, and due dates above:\n\n`;
    p += `1. **Bill Payment Sequencing & Cash Flow Strategy**: What exact sequence should I follow to pay my credit cards, loan EMIs, and bills around their due dates so that I never incur interest or late penalties while preventing cash crunches before inflows arrive?\n`;
    p += `2. **Liquidity & Buffer Risk Assessment**: Review my liquid bank cash against upcoming liabilities. Are there any days or dates in the upcoming cycle where I might face a temporary liquidity crunch?\n`;
    p += `3. **Wishlist Capital Allocation**: Given my projected net surplus and runway, should I execute any purchases from my wishlist now, or should I defer them? What specific financial milestone should I hit before purchasing?\n`;
    p += `4. **Actionable 30-90 Day Optimization**: Provide 3-4 high-impact, prioritized steps (such as credit card utilization optimization, emergency fund strengthening, or high-interest payoff strategies) to improve my financial health.\n`;
    p += `========================================================================\n`;

    return p;
  }

  copyAiFinancialPrompt() {
    const promptText = this.generateAiFinancialPrompt();
    const btn = document.getElementById('copyAiFinancePromptBtn');

    const handleSuccess = () => {
      if (btn) {
        btn.classList.add('copied');
        btn.innerHTML = `<span class="ai-copy-icon">✓</span><span class="ai-copy-text">Copied for AI!</span>`;
        setTimeout(() => {
          btn.classList.remove('copied');
          btn.innerHTML = `<span class="ai-copy-icon">${PIXEL_ICONS.sparkles}</span><span class="ai-copy-text">AI ADVISOR PROMPT</span>`;
        }, 2500);
      }
      this.app.showToast('Financial prompt copied! Paste into ChatGPT, Claude, or Gemini for advice.', 'success');
    };

    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(promptText)
        .then(() => {
          handleSuccess();
        })
        .catch(() => {
          this.fallbackCopyText(promptText, handleSuccess);
        });
    } else {
      this.fallbackCopyText(promptText, handleSuccess);
    }
  }

  fallbackCopyText(text, onSuccess) {
    const textarea = document.createElement('textarea');
    textarea.value = text;
    textarea.style.position = 'fixed';
    textarea.style.left = '-9999px';
    textarea.style.top = '0';
    textarea.setAttribute('readonly', '');
    document.body.appendChild(textarea);
    textarea.focus();
    textarea.select();
    try {
      const successful = document.execCommand('copy');
      if (successful) {
        onSuccess();
      } else {
        this.openPromptModal(text);
      }
    } catch (err) {
      this.openPromptModal(text);
    }
    document.body.removeChild(textarea);
  }

  openPromptModal(prefilledText = null) {
    const text = prefilledText || this.generateAiFinancialPrompt();
    const modal = document.getElementById('aiPromptModal');
    const textarea = document.getElementById('aiPromptModalTextarea');
    if (textarea) {
      textarea.value = text;
      textarea.focus();
      textarea.select();
    }
    if (modal) {
      modal.classList.add('active');
    }
  }

  closePromptModal() {
    document.getElementById('aiPromptModal')?.classList.remove('active');
  }

  copyFromModal() {
    const textarea = document.getElementById('aiPromptModalTextarea');
    const text = textarea ? textarea.value : this.generateAiFinancialPrompt();
    const btnText = document.getElementById('modalCopyBtnText');
    const btnIcon = document.getElementById('modalCopyBtnIcon');

    const handleSuccess = () => {
      if (btnText) btnText.textContent = '✓ Copied to Clipboard!';
      if (btnIcon) btnIcon.textContent = '✓';
      setTimeout(() => {
        if (btnText) btnText.textContent = 'Copy Prompt to Clipboard';
        if (btnIcon) btnIcon.innerHTML = PIXEL_ICONS.bolt;
      }, 2200);
      this.app.showToast('Copied to clipboard! Ready to paste into AI.', 'success');
    };

    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).then(handleSuccess).catch(() => {
        if (textarea) {
          textarea.focus();
          textarea.select();
          document.execCommand('copy');
          handleSuccess();
        }
      });
    } else {
      if (textarea) {
        textarea.focus();
        textarea.select();
        document.execCommand('copy');
        handleSuccess();
      }
    }
  }
}


// =============================================================================
// MODULE 3: GOALS & STRATEGY (Matching Reference Image 3)
// =============================================================================

class GoalsController {
  constructor(app) {
    this.app = app;
    this.currentAttachTab = 'upload';
    this.selectedModalFile = null;
  }

  init() {
    this.bindEvents();
    this.render();
  }

  bindEvents() {
    document.getElementById('addNewGoalBtn')?.addEventListener('click', () => {
      this.openModal();
    });

    document.getElementById('saveGoalBtn')?.addEventListener('click', () => {
      this.saveGoalFromModal();
    });

    // Drag-and-drop support for modal file drop area
    const dropArea = document.getElementById('fileDropArea');
    if (dropArea) {
      ['dragenter', 'dragover'].forEach(eventName => {
        dropArea.addEventListener(eventName, (e) => {
          e.preventDefault();
          e.stopPropagation();
          dropArea.classList.add('dragover');
        });
      });
      ['dragleave', 'drop'].forEach(eventName => {
        dropArea.addEventListener(eventName, (e) => {
          e.preventDefault();
          e.stopPropagation();
          dropArea.classList.remove('dragover');
        });
      });
      dropArea.addEventListener('drop', (e) => {
        const files = e.dataTransfer?.files;
        if (files && files.length > 0) {
          this.processFileForModal(files[0]);
        }
      });
    }
  }

  render() {
    const container = document.getElementById('goalsCardsContainer');
    if (!container) return;

    if (!this.app.state.goals || this.app.state.goals.length === 0) {
      container.innerHTML = `
        <div class="goals-empty-state">
          <div class="empty-icon"><svg width="36" height="36" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><circle cx="12" cy="12" r="6"/><circle cx="12" cy="12" r="2"/></svg></div>
          <h3 style="margin: 12px 0 6px; font-size: 18px; font-weight: 700; color: var(--text-primary);">No Strategic Goals Active</h3>
          <p style="color: var(--text-secondary); font-size: 13px; max-width: 440px; margin: 0 auto 20px;">Track your high-impact objectives with interactive progress rings, milestone steps, strategy notes, and attached documents.</p>
          <div style="display: flex; gap: 10px; justify-content: center; flex-wrap: wrap;">
            <button type="button" class="btn btn-dark" onclick="app.goals.openModal()">+ Create New Goal</button>
            <button type="button" class="btn btn-pill" onclick="app.goals.loadStarterGoals()">Restore Starter Goals</button>
          </div>
        </div>
      `;
      return;
    }

    // Circumference for r=25 is 2 * PI * 25 = 157.08
    const circumference = 157.08;

    container.innerHTML = this.app.state.goals.map(g => {
      const currentSteps = Number(g.currentSteps) || 0;
      const totalSteps = Math.max(1, Number(g.totalSteps) || 1);
      const pct = Math.min(100, Math.max(0, Math.round((currentSteps / totalSteps) * 100)));
      const strokeOffset = circumference - (pct / 100) * circumference;

      return `
        <div class="goal-card-wrapper" id="goal-card-${g.id}">
          <!-- Top Row: Circle Ring + Serif Title + Actions -->
          <div class="goal-card-top">
            <div class="goal-top-left">
              <div class="goal-progress-circle-box">
                <svg class="goal-circle-svg" viewBox="0 0 60 60">
                  <circle class="goal-circle-bg" cx="30" cy="30" r="25" />
                  <circle class="goal-circle-fill" cx="30" cy="30" r="25"
                    stroke-dasharray="${circumference}"
                    stroke-dashoffset="${strokeOffset}" />
                </svg>
                <span class="goal-pct-label">${pct}%</span>
              </div>
              <div>
                <h2 class="goal-card-title">${g.title}</h2>
                ${g.deadline ? `<div style="font-size: 12px; color: var(--text-muted); margin-top: 3px; font-weight: 500;">Target Deadline: <strong>${g.deadline}</strong></div>` : ''}
              </div>
            </div>
            <div class="goal-actions-group">
              <button type="button" class="goal-icon-btn" title="Edit Goal" onclick="event.stopPropagation(); app.goals.openModal('${g.id}')">${PIXEL_ICONS.edit}</button>
              <button type="button" class="goal-icon-btn text-danger" title="Delete Goal" onclick="event.stopPropagation(); app.goals.deleteGoal('${g.id}')">${PIXEL_ICONS.trash}</button>
            </div>
          </div>

          <!-- PROGRESS Section -->
          <div class="goal-progress-section">
            <div class="goal-progress-labels">
              <span class="goal-prog-lbl">PROGRESS</span>
              <span class="goal-prog-steps">${currentSteps}/${totalSteps} steps completed (${pct}%)</span>
            </div>
            <div class="goal-linear-track">
              <div class="goal-linear-fill" style="width: ${pct}%;"></div>
            </div>
          </div>

          <!-- Update Progress Strip -->
          <div class="goal-update-strip">
            <div class="goal-update-left">
              <span>Update Steps:</span>
              <input type="number" class="goal-step-input" id="step-input-${g.id}" value="${currentSteps}" min="0" max="${totalSteps}">
              <span>/${totalSteps} steps</span>
            </div>
            <div class="goal-update-right">
              <button type="button" class="btn btn-pill btn-sm" onclick="app.goals.incrementStep('${g.id}')">+1 Step</button>
              <button type="button" class="btn btn-dark btn-sm" onclick="app.goals.saveManualStep('${g.id}')">Save</button>
            </div>
          </div>

          <!-- KEY MILESTONES Checklist Card (Matching Reference Image 3) -->
          <div class="goal-milestones-card">
            <div class="goal-milestones-header">
              <span>KEY MILESTONES (${(g.milestones || []).filter(m => m.done).length}/${(g.milestones || []).length || totalSteps})</span>
              <button type="button" class="btn btn-pill btn-xs" onclick="app.goals.addMilestone('${g.id}')">+ Add Milestone</button>
            </div>
            <div class="goal-milestones-list">
              ${(!g.milestones || g.milestones.length === 0) ? `
                <div style="font-size: 12px; color: var(--text-muted); font-style: italic; padding: 4px 0;">No milestones yet. Click "+ Add Milestone" to add checkpoints.</div>
              ` : g.milestones.map(m => `
                <label class="goal-milestone-item ${m.done ? 'is-done' : ''}">
                  <input type="checkbox" class="milestone-checkbox" ${m.done ? 'checked' : ''} onchange="app.goals.toggleMilestone('${g.id}', '${m.id}')">
                  <span class="milestone-text">${m.text}</span>
                </label>
              `).join('')}
            </div>
          </div>

          <!-- NOTES & STRATEGY Card (Matching Image 3) -->
          <div class="goal-inner-card">
            <div class="goal-inner-header">
              <div class="goal-inner-title-wrap">
                <span><svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/><line x1="16" y1="13" x2="8" y2="13"/><line x1="16" y1="17" x2="8" y2="17"/><polyline points="10 9 9 9 8 9"/></svg></span>
                <span>NOTES & STRATEGY</span>
              </div>
              <button type="button" class="btn btn-pill btn-sm" onclick="app.goals.openModal('${g.id}')">Edit</button>
            </div>
            <ul class="goal-bullet-list">
              ${(g.notes && g.notes.length > 0) ? g.notes.map(n => `<li>${n}</li>`).join('') : '<li style="color:#94a3b8; font-style:italic;">No strategy notes added.</li>'}
            </ul>
          </div>

          <!-- DOCS & ATTACHMENTS Card -->
          <div class="goal-inner-card">
            <div class="goal-inner-header">
              <div class="goal-inner-title-wrap">
                <span>${PIXEL_ICONS.upload}</span>
                <span>DOCS &amp; ATTACHMENTS</span>
                <span class="kpi-badge badge-neutral" style="font-size:10px;">${(g.attachments || []).length}</span>
              </div>
              <div class="goal-inner-actions">
                <label class="btn btn-pill btn-sm btn-upload-direct" title="Upload file from device">
                  ${PIXEL_ICONS.upload} UPLOAD FILE
                  <input type="file" style="display:none;" onchange="app.goals.handleDirectUpload('${g.id}', this)">
                </label>
                <button type="button" class="btn btn-pill btn-sm" onclick="app.goals.openAttachModal('${g.id}')">+ LINK</button>
              </div>
            </div>
            <div class="goal-docs-list">
              ${(!g.attachments || g.attachments.length === 0) ? `
                <div class="doc-empty-msg">No documents attached yet. Tap <strong>UPLOAD FILE</strong> or <strong>+ LINK</strong>.</div>
              ` : g.attachments.map((att, attIdx) => {
                const badgeClass = `doc-badge-${(att.type || 'link').toLowerCase()}`;
                const hasLocalData = (att.url && (att.url.startsWith('data:') || att.url.startsWith('vault://'))) || att.storedInVault;
                return `
                  <div class="goal-doc-item" onclick="app.goals.openAttachment('${g.id}', ${attIdx})" title="Tap to open ${att.title}">
                    <div class="doc-info">
                      <span class="doc-type-badge ${badgeClass}">${att.type || 'Doc'}</span>
                      <span class="doc-title-text" title="${att.title}">${att.title}</span>
                      ${att.size ? `<span class="doc-size-tag">${this.formatBytes(att.size)}</span>` : ''}
                    </div>
                    <div class="doc-actions" onclick="event.stopPropagation()">
                      <button type="button" class="doc-action-btn" title="Open" onclick="app.goals.openAttachment('${g.id}', ${attIdx})">${PIXEL_ICONS.open}</button>
                      ${hasLocalData ? `
                        <button type="button" class="doc-action-btn" title="Download" onclick="app.goals.downloadAttachment('${g.id}', ${attIdx}, event)">${PIXEL_ICONS.download}</button>
                      ` : ''}
                      <button type="button" class="doc-action-btn text-danger" title="Remove" onclick="app.goals.deleteAttachment('${g.id}', ${attIdx})">✕</button>
                    </div>
                  </div>
                `;
              }).join('')}
            </div>
          </div>
        </div>
      `;
    }).join('');
  }

  toggleMilestone(goalId, milestoneId) {
    const goal = this.app.state.goals.find(g => g.id === goalId);
    if (goal && goal.milestones) {
      const m = goal.milestones.find(item => item.id === milestoneId);
      if (m) {
        m.done = !m.done;
        // Sync completed count with currentSteps
        const doneCount = goal.milestones.filter(item => item.done).length;
        goal.currentSteps = doneCount;
        goal.totalSteps = Math.max(goal.totalSteps, goal.milestones.length);
        this.app.saveState();
        this.render();
        try { this.app.renderDashboard(); } catch (e) {}
      }
    }
  }

  incrementStep(goalId) {
    const goal = this.app.state.goals.find(g => g.id === goalId);
    if (goal) {
      goal.currentSteps = Math.min(goal.totalSteps, (Number(goal.currentSteps) || 0) + 1);
      if (goal.milestones && goal.milestones.length > 0) {
        for (let i = 0; i < goal.milestones.length; i++) {
          goal.milestones[i].done = (i < goal.currentSteps);
        }
      }
      this.app.saveState();
      this.render();
      try { this.app.renderDashboard(); } catch (e) {}
    }
  }

  saveManualStep(goalId) {
    const input = document.getElementById(`step-input-${goalId}`);
    if (!input) return;
    const val = parseInt(input.value, 10);
    const goal = this.app.state.goals.find(g => g.id === goalId);
    if (goal && !isNaN(val)) {
      goal.currentSteps = Math.max(0, Math.min(goal.totalSteps, val));
      if (goal.milestones && goal.milestones.length > 0) {
        for (let i = 0; i < goal.milestones.length; i++) {
          goal.milestones[i].done = (i < goal.currentSteps);
        }
      }
      this.app.saveState();
      this.render();
      try { this.app.renderDashboard(); } catch (e) {}
      this.app.showToast('Progress updated', 'success');
    }
  }

  addMilestone(goalId) {
    const goal = this.app.state.goals.find(g => g.id === goalId);
    if (!goal) return;
    if (!goal.milestones) goal.milestones = [];
    const text = prompt('Enter milestone title:', `Milestone ${goal.milestones.length + 1}`);
    if (text && text.trim()) {
      goal.milestones.push({
        id: 'm-' + Date.now(),
        text: text.trim(),
        done: false
      });
      goal.totalSteps = Math.max(goal.totalSteps, goal.milestones.length);
      this.app.saveState();
      this.render();
      try { this.app.renderDashboard(); } catch (e) {}
      this.app.showToast('Milestone checkpoint added', 'success');
    }
  }

  loadStarterGoals() {
    this.app.state.goals = JSON.parse(JSON.stringify(DEFAULT_STATE.goals));
    this.app.state._goalsExplicitlyCleared = false;
    this.app.saveState();
    this.render();
    try { this.app.renderDashboard(); } catch (e) {}
    this.app.showToast('Starter strategic goals loaded', 'success');
  }

  openModal(goalId = null) {
    this.app.activeGoalId = goalId;
    const modal = document.getElementById('goalModal');
    const titleEl = document.getElementById('goalModalTitle');
    const titleInput = document.getElementById('modalGoalTitle');
    const totalSteps = document.getElementById('modalGoalTotalSteps');
    const currentSteps = document.getElementById('modalGoalCurrentSteps');
    const notesInput = document.getElementById('modalGoalNotes');
    const deadline = document.getElementById('modalGoalDeadline');

    if (goalId) {
      titleEl.textContent = 'Edit Strategic Goal';
      const g = this.app.state.goals.find(item => item.id === goalId);
      if (g) {
        titleInput.value = g.title;
        totalSteps.value = g.totalSteps;
        currentSteps.value = g.currentSteps;
        notesInput.value = (g.notes || []).join('\n');
        deadline.value = g.deadline || '';
      }
    } else {
      titleEl.textContent = 'Create New Goal';
      titleInput.value = '';
      totalSteps.value = 5;
      currentSteps.value = 0;
      notesInput.value = '• Strategy milestone 1\n• Strategy milestone 2';
      deadline.value = '';
    }

    modal.classList.add('active');
  }

  closeModal() {
    document.getElementById('goalModal')?.classList.remove('active');
    this.app.activeGoalId = null;
  }

  saveGoalFromModal() {
    const title = document.getElementById('modalGoalTitle').value.trim();
    const totalSteps = parseInt(document.getElementById('modalGoalTotalSteps').value, 10) || 1;
    const currentSteps = parseInt(document.getElementById('modalGoalCurrentSteps').value, 10) || 0;
    const notesRaw = document.getElementById('modalGoalNotes').value;
    const deadline = document.getElementById('modalGoalDeadline').value;

    if (!title) {
      this.app.showToast('Goal title is required', 'warning');
      return;
    }

    const notes = notesRaw.split('\n').map(s => s.trim().replace(/^[•\-\*]\s*/, '')).filter(Boolean);

    if (this.app.activeGoalId) {
      const g = this.app.state.goals.find(item => item.id === this.app.activeGoalId);
      if (g) {
        g.title = title;
        g.totalSteps = totalSteps;
        g.currentSteps = Math.min(totalSteps, currentSteps);
        g.notes = notes;
        g.deadline = deadline;
      }
    } else {
      this.app.state.goals.push({
        id: 'g-' + Date.now(),
        title,
        totalSteps,
        currentSteps,
        notes,
        deadline,
        attachments: [],
        milestones: []
      });
      this.app.state._goalsExplicitlyCleared = false;
    }

    this.closeModal();
    this.app.saveState();
    this.render();
    try { this.app.renderDashboard(); } catch (e) {}
    this.app.showToast('Strategic goal saved', 'success');
  }

  deleteGoal(id) {
    this.app.state.goals = this.app.state.goals.filter(g => g.id !== id);
    if (this.app.state.goals.length === 0) {
      this.app.state._goalsExplicitlyCleared = true;
    }
    this.app.saveState();
    this.render();
    try { this.app.renderDashboard(); } catch (e) {}
    this.app.showToast('Goal card deleted', 'danger');
  }

  // ---------------------------------------------------------------------------
  // Attachment Management & File Handling
  // ---------------------------------------------------------------------------

  detectFileType(fileName, mimeType = '') {
    const ext = (fileName.split('.').pop() || '').toLowerCase();
    if (['pdf'].includes(ext) || mimeType.includes('pdf')) return 'PDF';
    if (['xlsx', 'xls', 'csv', 'tsv', 'numbers'].includes(ext) || mimeType.includes('spreadsheet') || mimeType.includes('excel')) return 'Sheet';
    if (['doc', 'docx', 'txt', 'rtf', 'odt', 'pages', 'md'].includes(ext) || mimeType.includes('word') || mimeType.includes('document')) return 'Doc';
    if (['png', 'jpg', 'jpeg', 'gif', 'webp', 'svg', 'bmp'].includes(ext) || mimeType.includes('image')) return 'Image';
    if (['zip', 'rar', '7z', 'tar', 'gz'].includes(ext) || mimeType.includes('zip') || mimeType.includes('compressed')) return 'Archive';
    if (['js', 'ts', 'html', 'css', 'py', 'json', 'sql', 'sh', 'cpp', 'java'].includes(ext)) return 'Code';
    return 'File';
  }

  detectUrlType(url) {
    const u = (url || '').toLowerCase();
    if (u.includes('notion.so') || u.includes('notion.site')) return 'Notion';
    if (u.includes('docs.google.com/spreadsheets') || u.includes('airtable.com')) return 'Sheet';
    if (u.includes('docs.google.com/document')) return 'Doc';
    if (u.includes('figma.com')) return 'Figma';
    if (u.includes('github.com') || u.includes('gitlab.com')) return 'Code';
    if (u.endsWith('.pdf')) return 'PDF';
    if (u.includes('drive.google.com') || u.includes('dropbox.com') || u.includes('onedrive.live.com')) return 'Drive';
    return 'Link';
  }

  autoTitleFromUrl(url) {
    try {
      let clean = (url || '').trim();
      if (!clean.startsWith('http://') && !clean.startsWith('https://')) {
        clean = 'https://' + clean;
      }
      const parsed = new URL(clean);
      if (parsed.hostname.includes('notion.so') || parsed.hostname.includes('notion.site')) {
        const parts = parsed.pathname.split('-').filter(Boolean);
        return parts.length > 0 ? parts.slice(0, -1).join(' ') || 'Notion Page' : 'Notion Page';
      }
      if (parsed.hostname.includes('figma.com')) return 'Figma Design';
      if (parsed.hostname.includes('drive.google.com')) return 'Google Drive File';
      if (parsed.hostname.includes('docs.google.com')) {
        if (parsed.pathname.includes('spreadsheets')) return 'Google Spreadsheet';
        if (parsed.pathname.includes('document')) return 'Google Document';
        return 'Google Doc';
      }
      if (parsed.hostname.includes('github.com')) {
        const segs = parsed.pathname.split('/').filter(Boolean);
        return segs.length >= 2 ? `${segs[0]}/${segs[1]} (GitHub)` : 'GitHub Repository';
      }
      return parsed.hostname.replace(/^www\./, '') + (parsed.pathname.length > 1 && parsed.pathname !== '/' ? parsed.pathname.slice(0, 20) : '');
    } catch (e) {
      return 'Web Reference';
    }
  }

  formatBytes(bytes) {
    if (!bytes || isNaN(bytes)) return '';
    if (bytes < 1024) return bytes + ' B';
    if (bytes < 1024 * 1024) return (bytes / 1024).toFixed(0) + ' KB';
    return (bytes / (1024 * 1024)).toFixed(1) + ' MB';
  }

  async handleDirectUpload(goalId, inputEl) {
    const file = inputEl.files?.[0];
    if (!file) return;

    const maxSize = 25 * 1024 * 1024;
    if (file.size > maxSize) {
      this.app.showToast(`File too large (${(file.size / (1024 * 1024)).toFixed(1)}MB). Max limit is 25MB.`, 'warning');
      inputEl.value = '';
      return;
    }

    const reader = new FileReader();
    reader.onload = async (e) => {
      const dataUrl = e.target.result;
      const type = this.detectFileType(file.name, file.type);
      const goal = this.app.state.goals.find(g => g.id === goalId);
      if (goal) {
        if (!goal.attachments) goal.attachments = [];
        const attId = 'att-' + Date.now();
        await FileVault.put(attId, dataUrl, file.name, file.type || '');
        goal.attachments.push({
          id: attId,
          title: file.name,
          fileName: file.name,
          mimeType: file.type || '',
          url: `vault://${attId}`,
          storedInVault: true,
          type: type,
          size: file.size,
          uploadedAt: new Date().toISOString()
        });
        this.app.saveState();
        this.render();
        this.app.showToast(`Attached "${file.name}" (${this.formatBytes(file.size)})`, 'success');
      }
    };
    reader.onerror = () => {
      this.app.showToast('Failed to read selected file.', 'danger');
    };
    reader.readAsDataURL(file);
    inputEl.value = '';
  }

  processFileForModal(file) {
    if (!file) return;
    const maxSize = 25 * 1024 * 1024;
    if (file.size > maxSize) {
      this.app.showToast(`File (${(file.size / (1024 * 1024)).toFixed(1)}MB) exceeds 25MB limit.`, 'warning');
      return;
    }

    const reader = new FileReader();
    reader.onload = (e) => {
      const dataUrl = e.target.result;
      const type = this.detectFileType(file.name, file.type);
      this.selectedModalFile = {
        name: file.name,
        mimeType: file.type || '',
        size: file.size,
        type: type,
        dataUrl: dataUrl
      };

      const dropArea = document.getElementById('fileDropArea');
      const previewArea = document.getElementById('modalFilePreview');
      const filenameEl = document.getElementById('previewFilename');
      const filesizeEl = document.getElementById('previewFilesize');
      const badgeEl = document.getElementById('previewBadge');
      const titleInput = document.getElementById('attachModalFileTitle');

      if (dropArea) dropArea.style.display = 'none';
      if (previewArea) previewArea.style.display = 'flex';
      if (filenameEl) filenameEl.textContent = file.name;
      if (filesizeEl) filesizeEl.textContent = this.formatBytes(file.size);
      if (badgeEl) {
        badgeEl.textContent = type;
        badgeEl.className = `preview-type-badge doc-badge-${type.toLowerCase()}`;
      }
      if (titleInput && (!titleInput.value || titleInput.value.trim() === '')) {
        titleInput.value = file.name;
      }
    };
    reader.onerror = () => {
      this.app.showToast('Could not read the selected file.', 'danger');
    };
    reader.readAsDataURL(file);
  }

  handleModalFileSelect(inputEl) {
    if (inputEl.files && inputEl.files[0]) {
      this.processFileForModal(inputEl.files[0]);
    }
  }

  clearModalFile() {
    this.selectedModalFile = null;
    const fileInput = document.getElementById('modalFileInput');
    if (fileInput) fileInput.value = '';
    const dropArea = document.getElementById('fileDropArea');
    const previewArea = document.getElementById('modalFilePreview');
    const titleInput = document.getElementById('attachModalFileTitle');
    if (dropArea) dropArea.style.display = 'block';
    if (previewArea) previewArea.style.display = 'none';
    if (titleInput) titleInput.value = '';
  }

  handleUrlInput(val) {
    const url = (val || '').trim();
    if (!url) return;
    const titleInput = document.getElementById('attachModalLinkTitle');
    const typeSelect = document.getElementById('attachModalLinkType');
    const detectedType = this.detectUrlType(url);
    if (typeSelect) {
      typeSelect.value = detectedType;
    }
    if (titleInput && (!titleInput.value || titleInput.dataset.autofilled === 'true')) {
      titleInput.value = this.autoTitleFromUrl(url);
      titleInput.dataset.autofilled = 'true';
    }
  }

  switchAttachTab(tab) {
    this.currentAttachTab = tab;
    const tabBtnUpload = document.getElementById('tabBtnUpload');
    const tabBtnLink = document.getElementById('tabBtnLink');
    const tabContentUpload = document.getElementById('tabContentUpload');
    const tabContentLink = document.getElementById('tabContentLink');
    const saveBtn = document.getElementById('saveAttachmentBtn');

    if (tab === 'upload') {
      tabBtnUpload?.classList.add('active');
      tabBtnLink?.classList.remove('active');
      if (tabContentUpload) tabContentUpload.style.display = 'block';
      if (tabContentLink) tabContentLink.style.display = 'none';
      if (saveBtn) saveBtn.textContent = 'Attach File';
    } else {
      tabBtnLink?.classList.add('active');
      tabBtnUpload?.classList.remove('active');
      if (tabContentLink) tabContentLink.style.display = 'block';
      if (tabContentUpload) tabContentUpload.style.display = 'none';
      if (saveBtn) saveBtn.textContent = 'Attach Link';
    }
  }

  openAttachModal(goalId) {
    this.app.activeGoalId = goalId;
    this.clearModalFile();
    const urlInput = document.getElementById('attachModalUrl');
    const linkTitle = document.getElementById('attachModalLinkTitle');
    if (urlInput) urlInput.value = '';
    if (linkTitle) {
      linkTitle.value = '';
      delete linkTitle.dataset.autofilled;
    }
    this.switchAttachTab('upload');
    document.getElementById('attachmentModal')?.classList.add('active');
  }

  closeAttachModal() {
    document.getElementById('attachmentModal')?.classList.remove('active');
    this.clearModalFile();
  }

  async saveAttachment() {
    const goal = this.app.state.goals.find(g => g.id === this.app.activeGoalId);
    if (!goal) {
      this.app.showToast('No active goal selected', 'danger');
      return;
    }
    if (!goal.attachments) goal.attachments = [];

    if (this.currentAttachTab === 'upload') {
      if (!this.selectedModalFile) {
        this.app.showToast('Please choose a file or switch to Web Link', 'warning');
        return;
      }
      const titleInput = document.getElementById('attachModalFileTitle');
      const title = (titleInput?.value.trim()) || this.selectedModalFile.name;
      const attId = 'att-' + Date.now();

      await FileVault.put(attId, this.selectedModalFile.dataUrl, this.selectedModalFile.name, this.selectedModalFile.mimeType || '');

      goal.attachments.push({
        id: attId,
        title: title,
        fileName: this.selectedModalFile.name,
        mimeType: this.selectedModalFile.mimeType || '',
        url: `vault://${attId}`,
        storedInVault: true,
        type: this.selectedModalFile.type,
        size: this.selectedModalFile.size,
        uploadedAt: new Date().toISOString()
      });

      this.closeAttachModal();
      this.app.saveState();
      this.render();
      this.app.showToast(`Attached "${title}"`, 'success');
    } else {
      const urlInput = document.getElementById('attachModalUrl');
      let url = (urlInput?.value || '').trim();
      if (!url) {
        this.app.showToast('Please enter a URL or link', 'warning');
        return;
      }
      if (!url.startsWith('http://') && !url.startsWith('https://') && !url.startsWith('data:') && !url.startsWith('blob:')) {
        url = 'https://' + url;
      }

      const titleInput = document.getElementById('attachModalLinkTitle');
      const typeSelect = document.getElementById('attachModalLinkType');
      const title = (titleInput?.value.trim()) || this.autoTitleFromUrl(url);
      const type = typeSelect?.value || this.detectUrlType(url);

      goal.attachments.push({
        id: 'att-' + Date.now(),
        title: title,
        url: url,
        type: type,
        uploadedAt: new Date().toISOString()
      });

      this.closeAttachModal();
      this.app.saveState();
      this.render();
      this.app.showToast(`Attached "${title}"`, 'success');
    }
  }

  async _resolveAttachmentData(att) {
    if (!att) return null;
    if (att.url && att.url.startsWith('data:')) {
      return att.url;
    }
    if ((att.url && att.url.startsWith('vault://')) || att.storedInVault) {
      const vaultKey = att.url && att.url.startsWith('vault://') ? att.url.replace('vault://', '') : att.id;
      const rec = await FileVault.get(vaultKey);
      if (rec && rec.dataUrl) return rec.dataUrl;
    }
    const fallbackRec = await FileVault.get(att.id);
    return fallbackRec ? fallbackRec.dataUrl : null;
  }

  _extractMime(dataUrl, att) {
    if (att?.mimeType) return att.mimeType;
    if (dataUrl && dataUrl.startsWith('data:')) {
      const match = dataUrl.split(',')[0].match(/:(.*?);/);
      if (match && match[1]) return match[1];
    }
    const name = (att?.fileName || att?.title || '').toLowerCase();
    if (name.endsWith('.pdf')) return 'application/pdf';
    if (name.endsWith('.png')) return 'image/png';
    if (name.endsWith('.jpg') || name.endsWith('.jpeg')) return 'image/jpeg';
    if (name.endsWith('.webp')) return 'image/webp';
    if (name.endsWith('.txt') || name.endsWith('.md') || name.endsWith('.csv') || name.endsWith('.json')) return 'text/plain';
    if (name.endsWith('.doc') || name.endsWith('.docx')) return 'application/vnd.openxmlformats-officedocument.wordprocessingml.document';
    if (name.endsWith('.xls') || name.endsWith('.xlsx')) return 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet';
    return 'application/octet-stream';
  }

  _dataUrlToBlobUrl(dataUrl, mime) {
    const parts = dataUrl.split(',');
    const bstr = atob(parts[1]);
    let n = bstr.length;
    const u8arr = new Uint8Array(n);
    while (n--) u8arr[n] = bstr.charCodeAt(n);
    const blob = new Blob([u8arr], { type: mime });
    return URL.createObjectURL(blob);
  }

  async openAttachment(goalId, attIndex) {
    const goal = this.app.state.goals.find(g => g.id === goalId);
    if (!goal || !goal.attachments || !goal.attachments[attIndex]) return;
    const att = goal.attachments[attIndex];

    // External Web Link
    if (att.url && (att.url.startsWith('http://') || att.url.startsWith('https://'))) {
      try {
        window.open(att.url.trim(), '_blank', 'noopener,noreferrer');
      } catch (e) {
        window.location.href = att.url.trim();
      }
      return;
    }

    const dataUrl = await this._resolveAttachmentData(att);

    if (!dataUrl) {
      // Sample placeholder or stripped file prompt
      this._openViewerModal({
        att,
        dataUrl: null,
        mime: '',
        mode: 'empty'
      });
      return;
    }

    const mime = this._extractMime(dataUrl, att);
    const isImage = mime.startsWith('image/') || att.type === 'Image';
    const isText = mime.startsWith('text/') || mime === 'application/json' || ['txt', 'md', 'csv', 'json', 'js', 'ts', 'html', 'css', 'py', 'sql'].includes((att.fileName || att.title || '').split('.').pop()?.toLowerCase());

    if (isImage) {
      this._openViewerModal({ att, dataUrl, mime, mode: 'image' });
    } else if (isText) {
      let decodedText = '';
      try {
        const base64 = dataUrl.split(',')[1] || '';
        const bin = atob(base64);
        const bytes = new Uint8Array(bin.length);
        for (let i = 0; i < bin.length; i++) bytes[i] = bin.charCodeAt(i);
        decodedText = new TextDecoder().decode(bytes);
      } catch (e) {
        decodedText = 'Unable to decode text preview.';
      }
      this._openViewerModal({ att, dataUrl, mime, mode: 'text', text: decodedText });
    } else {
      // PDF / Word / Excel / Binary Doc
      this._openViewerModal({ att, dataUrl, mime, mode: 'doc' });
    }
  }

  _openViewerModal({ att, dataUrl, mime, mode, text = '' }) {
    const modal = document.getElementById('attachmentViewerModal');
    const titleEl = document.getElementById('viewerTitle');
    const badgeEl = document.getElementById('viewerTypeBadge');
    const bodyEl = document.getElementById('viewerBody');
    const zoomControls = document.getElementById('viewerZoomControls');
    const dlBtn = document.getElementById('viewerDownloadBtn');
    const extBtn = document.getElementById('viewerOpenExternalBtn');
    if (!modal || !bodyEl) return;

    this._viewerState = { att, dataUrl, mime, zoom: 1, blobUrl: null };
    if (titleEl) titleEl.textContent = att.title || att.fileName || 'Document';
    if (badgeEl) {
      badgeEl.textContent = (att.type || 'FILE').toUpperCase();
      badgeEl.className = `doc-type-badge doc-badge-${(att.type || 'link').toLowerCase()}`;
    }

    if (zoomControls) zoomControls.style.display = mode === 'image' ? 'flex' : 'none';
    if (dlBtn) dlBtn.style.display = dataUrl ? 'inline-flex' : 'none';
    if (extBtn) extBtn.style.display = dataUrl ? 'inline-flex' : 'none';

    if (mode === 'image') {
      bodyEl.innerHTML = `
        <div class="viewer-image-stage" id="viewerImageStage">
          <img id="viewerImgEl" src="${dataUrl}" alt="${att.title}" style="transform: scale(1);">
        </div>
      `;
      this.resetZoomViewer();
    } else if (mode === 'text') {
      const escaped = text.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
      bodyEl.innerHTML = `<pre class="viewer-text-pre">${escaped}</pre>`;
    } else if (mode === 'doc') {
      const isAndroidBridge = !!(window.PandaAndroid && typeof window.PandaAndroid.openBase64File === 'function');
      let desktopPdfPreview = '';
      if (!isAndroidBridge && mime.includes('pdf')) {
        try {
          const bUrl = this._dataUrlToBlobUrl(dataUrl, mime);
          this._viewerState.blobUrl = bUrl;
          desktopPdfPreview = `<iframe src="${bUrl}" style="width:100%; height:100%; border:2px solid var(--border-color); background:#fff;"></iframe>`;
        } catch (e) {}
      }

      if (desktopPdfPreview) {
        bodyEl.innerHTML = desktopPdfPreview;
      } else {
        bodyEl.innerHTML = `
          <div class="viewer-doc-card">
            <span class="doc-type-badge doc-badge-${(att.type || 'doc').toLowerCase()}" style="font-size:13px; padding:4px 10px;">${(att.type || 'DOC').toUpperCase()}</span>
            <h4 style="margin:0; font-family:var(--font-mono); font-size:14px; word-break:break-word;">${att.fileName || att.title}</h4>
            ${att.size ? `<div style="font-size:12px; color:var(--text-muted);">${this.formatBytes(att.size)}</div>` : ''}
            <p style="font-size:12.5px; color:var(--text-secondary); margin:4px 0;">Tap <strong>OPEN IN APP</strong> to view using your phone's PDF/Doc viewer, or <strong>SAVE FILE</strong> to Downloads.</p>
          </div>
        `;
      }
    } else {
      bodyEl.innerHTML = `
        <div class="viewer-doc-card">
          <span class="doc-type-badge badge-neutral">${(att.type || 'DOC').toUpperCase()}</span>
          <h4 style="margin:0; font-family:var(--font-mono); font-size:14px;">${att.title}</h4>
          <p style="font-size:12.5px; color:var(--text-secondary); margin:0;">
            This is a starter placeholder item. Remove it or tap <strong>UPLOAD FILE</strong> inside Goals to attach your actual file.
          </p>
        </div>
      `;
    }

    try { history.pushState({ modal: 'viewer' }, ''); } catch (e) {}
    modal.classList.add('active');
  }

  zoomViewer(delta) {
    if (!this._viewerState) return;
    const next = Math.max(0.5, Math.min(4.0, (this._viewerState.zoom || 1) + delta));
    this._viewerState.zoom = next;
    const img = document.getElementById('viewerImgEl');
    const lbl = document.getElementById('viewerZoomLabel');
    if (img) {
      img.style.transform = `scale(${next})`;
      img.style.margin = next > 1 ? `${Math.round((next - 1) * 35)}%` : '0';
    }
    if (lbl) lbl.textContent = `${Math.round(next * 100)}%`;
  }

  resetZoomViewer() {
    if (!this._viewerState) return;
    this._viewerState.zoom = 1;
    const img = document.getElementById('viewerImgEl');
    const lbl = document.getElementById('viewerZoomLabel');
    if (img) {
      img.style.transform = 'scale(1)';
      img.style.margin = '0';
    }
    if (lbl) lbl.textContent = '100%';
  }

  openExternalViewed() {
    if (!this._viewerState || !this._viewerState.dataUrl) return;
    const { att, dataUrl, mime } = this._viewerState;
    const fileName = att.fileName || att.title || 'document';

    if (window.PandaAndroid && typeof window.PandaAndroid.openBase64File === 'function') {
      const ok = window.PandaAndroid.openBase64File(dataUrl, mime, fileName);
      if (!ok) {
        this.app.showToast('No viewer app found. Saving file instead...', 'info');
        this.downloadCurrentViewed();
      }
      return;
    }

    try {
      const bUrl = this._dataUrlToBlobUrl(dataUrl, mime);
      window.open(bUrl, '_blank');
      setTimeout(() => URL.revokeObjectURL(bUrl), 60000);
    } catch (e) {
      this.downloadCurrentViewed();
    }
  }

  downloadCurrentViewed() {
    if (!this._viewerState || !this._viewerState.dataUrl) return;
    const { att, dataUrl, mime } = this._viewerState;
    const fileName = att.fileName || att.title || 'document';

    if (window.PandaAndroid && typeof window.PandaAndroid.saveBase64ToDownloads === 'function') {
      const savedPath = window.PandaAndroid.saveBase64ToDownloads(dataUrl, mime, fileName);
      if (savedPath) {
        this.app.showToast(`Saved to ${savedPath}`, 'success');
      } else {
        this.app.showToast('Failed to save file to Downloads', 'danger');
      }
      return;
    }

    try {
      const bUrl = this._dataUrlToBlobUrl(dataUrl, mime);
      const a = document.createElement('a');
      a.href = bUrl;
      a.download = fileName;
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      setTimeout(() => URL.revokeObjectURL(bUrl), 30000);
      this.app.showToast(`Downloaded "${fileName}"`, 'success');
    } catch (e) {
      this.app.showToast('Unable to download file', 'danger');
    }
  }

  closeViewer(fromPopState = false) {
    const modal = document.getElementById('attachmentViewerModal');
    if (modal) modal.classList.remove('active');
    if (this._viewerState?.blobUrl) {
      try { URL.revokeObjectURL(this._viewerState.blobUrl); } catch (e) {}
    }
    this._viewerState = null;
    const bodyEl = document.getElementById('viewerBody');
    if (bodyEl) bodyEl.innerHTML = '';
    if (!fromPopState && history.state && history.state.modal === 'viewer') {
      try { history.back(); } catch (e) {}
    }
  }

  async downloadAttachment(goalId, attIndex, event) {
    if (event) event.stopPropagation();
    const goal = this.app.state.goals.find(g => g.id === goalId);
    if (!goal || !goal.attachments || !goal.attachments[attIndex]) return;
    const att = goal.attachments[attIndex];
    const dataUrl = await this._resolveAttachmentData(att);

    if (!dataUrl) {
      this.app.showToast('No file data to save for this item.', 'info');
      return;
    }

    const mime = this._extractMime(dataUrl, att);
    const fileName = att.fileName || att.title || 'document';
    if (window.PandaAndroid && typeof window.PandaAndroid.saveBase64ToDownloads === 'function') {
      const savedPath = window.PandaAndroid.saveBase64ToDownloads(dataUrl, mime, fileName);
      if (savedPath) {
        this.app.showToast(`Saved to ${savedPath}`, 'success');
      } else {
        this.app.showToast('Failed to save file', 'danger');
      }
      return;
    }

    const a = document.createElement('a');
    a.href = dataUrl;
    a.download = fileName;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
  }

  deleteAttachment(goalId, attIndex) {
    const goal = this.app.state.goals.find(g => g.id === goalId);
    if (goal && goal.attachments) {
      const removed = goal.attachments.splice(attIndex, 1)[0];
      if (removed?.id) FileVault.remove(removed.id);
      this.app.saveState();
      this.render();
      this.app.showToast('Attachment removed', 'info');
    }
  }
}


// =============================================================================
// MODULE 4: HABIT STREAK COUNTER ENGINE
// =============================================================================

class HabitsController {
  constructor(app) {
    this.app = app;
  }

  init() {
    this.bindEvents();
    this.render();
  }

  bindEvents() {
    document.getElementById('addNewHabitBtn')?.addEventListener('click', () => {
      this.openHabitModal(null);
    });

    document.getElementById('saveHabitBtn')?.addEventListener('click', () => {
      this.saveHabitFromModal();
    });
  }

  openHabitModal(id) {
    this.app._editingHabitId = id || null;
    const modal = document.getElementById('habitModal');
    const titleEl = document.getElementById('habitModalTitle');
    if (!modal) return;

    if (id) {
      const h = this.app.state.habits.find(x => x.id === id);
      if (!h) return;
      if (titleEl) titleEl.textContent = 'Edit Habit';
      document.getElementById('habitModalName').value = h.name;
      document.getElementById('habitModalCategory').value = h.category;
      document.getElementById('habitModalFrequency').value = h.frequency;
    } else {
      if (titleEl) titleEl.textContent = 'Add New Habit';
      document.getElementById('habitModalName').value = '';
      document.getElementById('habitModalCategory').value = 'Mind';
      document.getElementById('habitModalFrequency').value = 'daily';
    }
    modal.classList.add('active');
  }

  closeModal() {
    document.getElementById('habitModal')?.classList.remove('active');
    this.app._editingHabitId = null;
  }

  saveHabitFromModal() {
    const name = document.getElementById('habitModalName').value.trim();
    const category = document.getElementById('habitModalCategory').value;
    const frequency = document.getElementById('habitModalFrequency').value;

    if (!name) {
      this.app.showToast('Habit name is required', 'warning');
      return;
    }

    const editId = this.app._editingHabitId;
    if (editId) {
      // Edit existing habit
      const h = this.app.state.habits.find(x => x.id === editId);
      if (h) {
        h.name = name;
        h.category = category;
        h.frequency = frequency;
      }
      this.closeModal();
      this.app.saveState();
      this.render();
      this.app.showToast('Habit updated', 'success');
    } else {
      // Add new habit
      this.app.state.habits.push({
        id: 'h-' + Date.now(),
        name,
        category,
        frequency,
        currentStreak: 0,
        bestStreak: 0,
        history: { 'Mon': false, 'Tue': false, 'Wed': false, 'Thu': false, 'Fri': false, 'Sat': false, 'Sun': false }
      });
      this.closeModal();
      this.app.saveState();
      this.render();
      this.app.showToast('Habit streak created', 'success');
    }
  }

  render() {
    const container = document.getElementById('habitsGridContainer');
    if (!container) return;

    const days = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];
    const weekdayLookup = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
    const refDate = this.app.parseDateKey(this.app.state.selectedDate || this.app.getTodayDateKey());
    const todayShort = weekdayLookup[refDate.getDay()];

    container.innerHTML = this.app.state.habits.map(h => `
      <div class="habit-card">
        <div class="habit-card-header">
          <div>
            <h3 class="habit-name">${h.name}</h3>
            <span class="habit-category-pill">${h.category} / ${h.frequency}</span>
          </div>
          <div class="habit-streak-display">
            <span class="streak-count-badge" title="Active Streak">${PIXEL_ICONS.flame} ${h.currentStreak}d</span>
            <span style="font-size: 11px; color: var(--text-muted); font-family: var(--font-mono);">BEST:${h.bestStreak}d</span>
            <div style="display:inline-flex; gap:6px; align-items:center;">
              <button type="button" class="block-action-icon" title="Edit Habit" onclick="event.stopPropagation(); app.habits.openHabitModal('${h.id}')">${PIXEL_ICONS.edit}</button>
              <button type="button" class="block-action-icon text-danger" title="Delete Habit" onclick="event.stopPropagation(); app.habits.deleteHabit('${h.id}')">${PIXEL_ICONS.trash}</button>
            </div>
          </div>
        </div>

        <div class="habit-matrix-row">
          ${days.map(d => {
            const isChecked = !!h.history[d];
            return `
              <div class="matrix-day-col">
                <span class="matrix-day-lbl">${d}</span>
                <button class="matrix-day-bubble ${isChecked ? 'checked' : ''}" onclick="app.habits.toggleDay('${h.id}', '${d}')">
                  ${isChecked ? '✓' : ''}
                </button>
              </div>
            `;
          }).join('')}
        </div>
      </div>
    `).join('');

    // Update Stats Strip
    const total = this.app.state.habits.length;
    let doneToday = 0;
    let maxBest = 0;
    let totalChecks = 0;

    this.app.state.habits.forEach(h => {
      if (h.history[todayShort]) doneToday++;
      if (h.bestStreak > maxBest) maxBest = h.bestStreak;
      days.forEach(d => { if (h.history[d]) totalChecks++; });
    });

    const weeklyRate = total > 0 ? Math.round((totalChecks / (total * 7)) * 100) : 0;
    document.getElementById('habitsTodayDone').textContent = `${doneToday} / ${total}`;
    document.getElementById('habitsActiveStreaks').innerHTML = `${this.app.state.habits.reduce((acc, x) => acc + (x.currentStreak > 0 ? 1 : 0), 0)} ${PIXEL_ICONS.flame}`;
    document.getElementById('habitsWeeklyRate').textContent = `${weeklyRate}%`;
    document.getElementById('habitsAllTimeBest').innerHTML = `${maxBest}d ${PIXEL_ICONS.trophy}`;
  }

  toggleDay(habitId, day) {
    const habit = this.app.state.habits.find(h => h.id === habitId);
    if (habit) {
      habit.history[day] = !habit.history[day];
      if (habit.history[day]) {
        habit.currentStreak += 1;
        if (habit.currentStreak > habit.bestStreak) {
          habit.bestStreak = habit.currentStreak;
        }
      } else {
        habit.currentStreak = Math.max(0, habit.currentStreak - 1);
      }
      this.app.saveState();
      this.render();
    }
  }

  deleteHabit(id) {
    this.app.state.habits = this.app.state.habits.filter(h => h.id !== id);
    this.app.saveState();
    this.render();
    this.app.showToast('Habit deleted', 'danger');
  }
}


// =============================================================================
// MODULE 5: CHECKLIST & MASTER TASK HUB
// =============================================================================

class ChecklistController {
  constructor(app) {
    this.app = app;
  }

  init() {
    this.bindEvents();
    this.render();
  }

  bindEvents() {
    // Quick Add Enter Key
    document.getElementById('quickTaskTitle')?.addEventListener('keydown', (e) => {
      if (e.key === 'Enter') this.addTask();
    });
    document.getElementById('quickTaskSubmitBtn')?.addEventListener('click', () => {
      this.addTask();
    });

    // Filters
    document.querySelectorAll('.filter-pill').forEach(pill => {
      pill.addEventListener('click', () => {
        document.querySelectorAll('.filter-pill').forEach(p => p.classList.remove('active'));
        pill.classList.add('active');
        this.app.activeTaskFilter = pill.getAttribute('data-taskfilter');
        this.render();
      });
    });
  }

  addTask(titleOverride = null) {
    const titleInput = document.getElementById('quickTaskTitle');
    const title = titleOverride || (titleInput ? titleInput.value.trim() : '');
    if (!title) return;

    const prio = document.getElementById('quickTaskPriority')?.value || 'medium';
    const tag = document.getElementById('quickTaskTag')?.value || 'Work';
    const date = document.getElementById('quickTaskDate')?.value || this.app.state.selectedDate;

    this.app.state.tasks.unshift({
      id: 't-' + Date.now(),
      title,
      priority: prio,
      tag,
      dueDate: date,
      completed: false
    });

    if (titleInput) titleInput.value = '';
    this.app.saveState();
    this.render();
  }

  toggleTask(id) {
    const task = this.app.state.tasks.find(t => t.id === id);
    if (task) {
      task.completed = !task.completed;
      this.app.saveState();
      this.render();
    }
  }

  deleteTask(id) {
    this.app.state.tasks = this.app.state.tasks.filter(t => t.id !== id);
    this.app.saveState();
    this.render();
    this.app.showToast('Task deleted', 'danger');
  }

  editTask(id) {
    const task = this.app.state.tasks.find(t => t.id === id);
    if (!task) return;
    this.app._editingTaskId = id;

    // Build or reuse the edit modal
    let modal = document.getElementById('taskEditModal');
    if (!modal) {
      modal = document.createElement('div');
      modal.id = 'taskEditModal';
      modal.className = 'modal-backdrop';
      modal.innerHTML = `
        <div class="modal-card" style="max-width:480px;">
          <div class="modal-handle"></div>
          <div class="modal-header">
            <h3 class="modal-title">Edit Task</h3>
            <button class="modal-close-btn" onclick="app.checklist.closeTaskEditModal()">&times;</button>
          </div>
          <div class="modal-body">
            <div class="form-group">
              <label class="form-label">Task Title</label>
              <input type="text" id="editTaskTitle" class="form-input" placeholder="Task description">
            </div>
            <div class="form-row-2">
              <div class="form-group">
                <label class="form-label">Priority</label>
                <select id="editTaskPriority" class="form-input">
                  <option value="high">P1 — High</option>
                  <option value="medium">P2 — Medium</option>
                  <option value="low">P3 — Low</option>
                </select>
              </div>
              <div class="form-group">
                <label class="form-label">Tag</label>
                <select id="editTaskTag" class="form-input">
                  <option value="Work">Work</option>
                  <option value="Personal">Personal</option>
                  <option value="Finance">Finance</option>
                  <option value="Health">Health</option>
                  <option value="Learning">Learning</option>
                </select>
              </div>
            </div>
            <div class="form-group">
              <label class="form-label">Due Date</label>
              <input type="date" id="editTaskDate" class="form-input">
            </div>
          </div>
          <div class="modal-footer">
            <button class="btn btn-outline" onclick="app.checklist.closeTaskEditModal()">Cancel</button>
            <button class="btn btn-dark" onclick="app.checklist.saveTaskEdit()">Save Changes</button>
          </div>
        </div>`;
      document.body.appendChild(modal);
    }

    document.getElementById('editTaskTitle').value = task.title;
    document.getElementById('editTaskPriority').value = task.priority;
    document.getElementById('editTaskTag').value = task.tag;
    document.getElementById('editTaskDate').value = task.dueDate;
    modal.classList.add('active');
  }

  closeTaskEditModal() {
    document.getElementById('taskEditModal')?.classList.remove('active');
    this.app._editingTaskId = null;
  }

  saveTaskEdit() {
    const id = this.app._editingTaskId;
    if (!id) return;
    const task = this.app.state.tasks.find(t => t.id === id);
    if (!task) return;

    const title = document.getElementById('editTaskTitle').value.trim();
    if (!title) { this.app.showToast('Title is required', 'warning'); return; }

    task.title = title;
    task.priority = document.getElementById('editTaskPriority').value;
    task.tag = document.getElementById('editTaskTag').value;
    task.dueDate = document.getElementById('editTaskDate').value;

    this.closeTaskEditModal();
    this.app.saveState();
    this.render();
    this.app.showToast('Task updated', 'success');
  }

  render() {
    const container = document.getElementById('checklistItemsContainer');
    if (!container) return;

    const filter = this.app.activeTaskFilter;
    const today = this.app.state.selectedDate;

    let filtered = this.app.state.tasks;
    if (filter === 'today') {
      filtered = filtered.filter(t => t.dueDate === today);
    } else if (filter === 'upcoming') {
      filtered = filtered.filter(t => t.dueDate > today && !t.completed);
    } else if (filter === 'completed') {
      filtered = filtered.filter(t => t.completed);
    }

    // Counts
    document.getElementById('countTaskAll').textContent = this.app.state.tasks.length;
    document.getElementById('countTaskToday').textContent = this.app.state.tasks.filter(t => t.dueDate === today).length;
    document.getElementById('countTaskUpcoming').textContent = this.app.state.tasks.filter(t => t.dueDate > today && !t.completed).length;
    document.getElementById('countTaskCompleted').textContent = this.app.state.tasks.filter(t => t.completed).length;

    // Progress Bar
    const completedCount = this.app.state.tasks.filter(t => t.completed).length;
    const pct = this.app.state.tasks.length > 0 ? Math.round((completedCount / this.app.state.tasks.length) * 100) : 0;
    const progLabel = document.getElementById('taskProgressLabel');
    const progFill = document.getElementById('taskProgressFill');
    if (progLabel) progLabel.textContent = `${pct}% Completed`;
    if (progFill) progFill.style.width = `${pct}%`;

    if (filtered.length === 0) {
      container.innerHTML = `<div class="text-muted" style="padding: 24px; text-align: center;">No tasks matching this filter.</div>`;
      return;
    }

    container.innerHTML = filtered.map(t => `
      <div class="task-card ${t.completed ? 'is-completed' : ''}">
        <div class="task-left">
          <input type="checkbox" class="task-checkbox" ${t.completed ? 'checked' : ''} onchange="app.checklist.toggleTask('${t.id}')">
          <span class="task-title-text">${t.title}</span>
        </div>
        <div class="task-right">
          <div style="display:flex; align-items:center; gap:6px; flex-wrap:wrap;">
            <span class="priority-tag priority-${t.priority}">${t.priority.toUpperCase()}</span>
            <span class="task-tag-badge">#${t.tag}</span>
            <span class="task-due-date">${t.dueDate}</span>
          </div>
          <div style="display:flex; align-items:center; gap:6px;">
            <button type="button" class="block-action-icon" title="Edit Task" onclick="event.stopPropagation(); app.checklist.editTask('${t.id}')">${PIXEL_ICONS.edit}</button>
            <button type="button" class="block-action-icon text-danger" title="Delete Task" onclick="event.stopPropagation(); app.checklist.deleteTask('${t.id}')">${PIXEL_ICONS.trash}</button>
          </div>
        </div>
      </div>
    `).join('');
  }
}


// =============================================================================
// MODULE 6: FOCUS & DATE-WISE MOOD TRACKER ENGINE
// =============================================================================

class FocusController {
  constructor(app) {
    this.app = app;
    this.activeDate = this.app.state.selectedDate || this.app.getTodayDateKey();
    this._saveTimeout = null;

    this.moodOptions = [
      {
        id: 'ecstatic',
        emoji: '<svg width="28" height="28" viewBox="0 0 16 16" shape-rendering="crispEdges"><path fill="#181c24" d="M5 1h6v1H5zM3 2h2v1H3zM11 2h2v1h-2zM2 3h1v2H2zM13 3h1v2h-1zM1 5h1v6H1zM14 5h1v6h-1zM2 11h1v2H2zM13 11h1v2h-1zM3 13h2v1H3zM11 13h2v1h-2zM5 14h6v1H5z"/><path fill="#f59e0b" d="M5 2h6v1H5zM3 3h10v2H3zM2 5h12v6H2zM3 11h10v2H3zM5 13h6v1H5z"/><path fill="#fde047" d="M5 2h5v2H5zM3 4h10v6H3zM5 10h6v3H5z"/><rect x="4" y="5" width="3" height="3" fill="#ffffff"/><rect x="5" y="4" width="1" height="5" fill="#0284c7"/><rect x="3" y="6" width="5" height="1" fill="#0284c7"/><rect x="9" y="5" width="3" height="3" fill="#ffffff"/><rect x="10" y="4" width="1" height="5" fill="#0284c7"/><rect x="8" y="6" width="5" height="1" fill="#0284c7"/><rect x="3" y="8" width="2" height="1" fill="#fb7185"/><rect x="11" y="8" width="2" height="1" fill="#fb7185"/><path fill="#181c24" d="M5 10h6v2H5z"/><rect x="6" y="10" width="4" height="1" fill="#ffffff"/><rect x="13" y="0" width="2" height="2" fill="#fde047"/><rect x="1" y="1" width="2" height="2" fill="#38bdf8"/></svg>',
        label: 'ECSTATIC', vibe: 'Peak Victory', color: '#f59e0b', bg: 'rgba(245, 158, 11, 0.15)', glow: 'rgba(245, 158, 11, 0.3)', defaultScore: 10
      },
      {
        id: 'energetic',
        emoji: '<svg width="28" height="28" viewBox="0 0 16 16" shape-rendering="crispEdges"><path fill="#181c24" d="M5 1h6v1H5zM3 2h2v1H3zM11 2h2v1h-2zM2 3h1v2H2zM13 3h1v2h-1zM1 5h1v6H1zM14 5h1v6h-1zM2 11h1v2H2zM13 11h1v2h-1zM3 13h2v1H3zM11 13h2v1h-2zM5 14h6v1H5z"/><path fill="#facc15" d="M5 2h6v1H5zM3 3h10v2H3zM2 5h12v6H2zM3 11h10v2H3zM5 13h6v1H5z"/><path fill="#fef08a" d="M5 3h5v1H5zM4 4h2v1H4z"/><rect x="3" y="5" width="4" height="3" fill="#0284c7"/><rect x="9" y="5" width="4" height="3" fill="#0284c7"/><rect x="4" y="6" width="2" height="1" fill="#38bdf8"/><rect x="10" y="6" width="2" height="1" fill="#38bdf8"/><rect x="2" y="6" width="12" height="1" fill="#181c24"/><path fill="#0f172a" d="M5 10h6v1H5zM6 11h4v1H6z"/><rect x="6" y="10" width="4" height="1" fill="#ffffff"/><rect x="13" y="1" width="2" height="2" fill="#38bdf8"/><rect x="14" y="3" width="1" height="1" fill="#ffffff"/></svg>',
        label: 'WIRED', vibe: 'Flow State', color: '#38bdf8', bg: 'rgba(56, 189, 248, 0.15)', glow: 'rgba(56, 189, 248, 0.3)', defaultScore: 9
      },
      {
        id: 'happy',
        emoji: '<svg width="28" height="28" viewBox="0 0 16 16" shape-rendering="crispEdges"><path fill="#181c24" d="M5 1h6v1H5zM3 2h2v1H3zM11 2h2v1h-2zM2 3h1v2H2zM13 3h1v2h-1zM1 5h1v6H1zM14 5h1v6h-1zM2 11h1v2H2zM13 11h1v2h-1zM3 13h2v1H3zM11 13h2v1h-2zM5 14h6v1H5z"/><path fill="#34d399" d="M5 2h6v1H5zM3 3h10v2H3zM2 5h12v6H2zM3 11h10v2H3zM5 13h6v1H5z"/><path fill="#a7f3d0" d="M5 3h4v1H5z"/><path fill="#181c24" d="M4 6h1v1H4zM5 5h2v1H5zM7 6h1v1H7zM9 6h1v1H9zM10 5h2v1h-2zM12 6h1v1h-1z"/><rect x="3" y="8" width="2" height="1" fill="#fb7185"/><rect x="11" y="8" width="2" height="1" fill="#fb7185"/><path fill="#181c24" d="M5 9h6v1H5zM6 10h4v1H6z"/><rect x="6" y="10" width="4" height="1" fill="#ffffff"/></svg>',
        label: 'UPBEAT', vibe: 'Fulfilled', color: '#10b981', bg: 'rgba(16, 185, 129, 0.15)', glow: 'rgba(16, 185, 129, 0.3)', defaultScore: 8
      },
      {
        id: 'calm',
        emoji: '<svg width="28" height="28" viewBox="0 0 16 16" shape-rendering="crispEdges"><rect x="7" y="0" width="2" height="2" fill="#10b981"/><rect x="9" y="0" width="2" height="1" fill="#34d399"/><path fill="#181c24" d="M5 2h6v1H5zM3 3h2v1H3zM11 3h2v1h-2zM2 4h1v2H2zM13 4h1v2h-1zM1 6h1v5H1zM14 6h1v5h-1zM2 11h1v2H2zM13 11h1v2h-1zM3 13h2v1H3zM11 13h2v1h-2zM5 14h6v1H5z"/><path fill="#c4b5fd" d="M5 3h6v1H5zM3 4h10v2H3zM2 6h12v5H2zM3 11h10v2H3zM5 13h6v1H5z"/><path fill="#ede9fe" d="M5 4h4v1H5z"/><path fill="#4c1d95" d="M4 7h3v1H4zM9 7h3v1H9zM6 10h4v1H6z"/><rect x="3" y="9" width="2" height="1" fill="#f472b6"/><rect x="11" y="9" width="2" height="1" fill="#f472b6"/></svg>',
        label: 'CALM', vibe: 'Centered', color: '#8b5cf6', bg: 'rgba(139, 92, 246, 0.15)', glow: 'rgba(139, 92, 246, 0.3)', defaultScore: 7
      },
      {
        id: 'neutral',
        emoji: '<svg width="28" height="28" viewBox="0 0 16 16" shape-rendering="crispEdges"><path fill="#181c24" d="M5 1h6v1H5zM3 2h2v1H3zM11 2h2v1h-2zM2 3h1v2H2zM13 3h1v2h-1zM1 5h1v6H1zM14 5h1v6h-1zM2 11h1v2H2zM13 11h1v2h-1zM3 13h2v1H3zM11 13h2v1h-2zM5 14h6v1H5z"/><path fill="#cbd5e1" d="M5 2h6v1H5zM3 3h10v2H3zM2 5h12v6H2zM3 11h10v2H3zM5 13h6v1H5z"/><rect x="5" y="3" width="4" height="1" fill="#f8fafc"/><rect x="4" y="5" width="2" height="3" fill="#181c24"/><rect x="10" y="5" width="2" height="3" fill="#181c24"/><rect x="4" y="5" width="1" height="1" fill="#ffffff"/><rect x="10" y="5" width="1" height="1" fill="#ffffff"/><rect x="5" y="10" width="6" height="1" fill="#334155"/></svg>',
        label: 'STEADY', vibe: 'Routine', color: '#94a3b8', bg: 'rgba(148, 163, 184, 0.15)', glow: 'rgba(148, 163, 184, 0.3)', defaultScore: 6
      },
      {
        id: 'tired',
        emoji: '<svg width="28" height="28" viewBox="0 0 16 16" shape-rendering="crispEdges"><path fill="#181c24" d="M4 2h6v1H4zM2 3h2v1H2zM10 3h2v1h-2zM1 4h1v7H1zM12 4h1v7h-1zM2 11h2v2H2zM10 11h2v2h-2zM4 13h6v1H4z"/><path fill="#fdba74" d="M4 3h6v1H4zM2 4h10v7H2zM4 11h6v2H4z"/><rect x="4" y="4" width="3" height="1" fill="#ffedd5"/><path fill="#181c24" d="M3 6h3v1H3zM8 6h3v1H8zM4 7h2v1H4zM9 7h2v1H9z"/><rect x="6" y="9" width="2" height="3" fill="#9a3412"/><rect x="6" y="10" width="2" height="1" fill="#fb7185"/><path fill="#38bdf8" d="M12 1h3v1h-3zM13 2h1v1h-1zM12 3h3v1h-3z"/></svg>',
        label: 'DRAINED', vibe: 'Low Battery', color: '#f97316', bg: 'rgba(249, 115, 22, 0.15)', glow: 'rgba(249, 115, 22, 0.3)', defaultScore: 4
      },
      {
        id: 'low',
        emoji: '<svg width="28" height="28" viewBox="0 0 16 16" shape-rendering="crispEdges"><path fill="#181c24" d="M5 1h6v1H5zM3 2h2v1H3zM11 2h2v1h-2zM2 3h1v2H2zM13 3h1v2h-1zM1 5h1v6H1zM14 5h1v6h-1zM2 11h1v2H2zM13 11h1v2h-1zM3 13h2v1H3zM11 13h2v1h-2zM5 14h6v1H5z"/><path fill="#94a3b8" d="M5 2h6v1H5zM3 3h10v2H3zM2 5h12v6H2zM3 11h10v2H3zM5 13h6v1H5z"/><path fill="#181c24" d="M4 6h2v2H4zM10 6h2v2h-2zM5 11h6v1H5zM4 12h1v1H4zM11 12h1v1h-1z"/><rect x="11" y="8" width="2" height="3" fill="#38bdf8"/><rect x="11" y="9" width="1" height="1" fill="#ffffff"/></svg>',
        label: 'LOW', vibe: 'Unmotivated', color: '#64748b', bg: 'rgba(100, 116, 139, 0.15)', glow: 'rgba(100, 116, 139, 0.3)', defaultScore: 3
      },
      {
        id: 'stressed',
        emoji: '<svg width="28" height="28" viewBox="0 0 16 16" shape-rendering="crispEdges"><path fill="#181c24" d="M5 1h6v1H5zM3 2h2v1H3zM11 2h2v1h-2zM2 3h1v2H2zM13 3h1v2h-1zM1 5h1v6H1zM14 5h1v6h-1zM2 11h1v2H2zM13 11h1v2h-1zM3 13h2v1H3zM11 13h2v1h-2zM5 14h6v1H5z"/><path fill="#fca5a5" d="M5 2h6v1H5zM3 3h10v2H3zM2 5h12v6H2zM3 11h10v2H3zM5 13h6v1H5z"/><path fill="#ef4444" d="M4 3h8v2H4z"/><path fill="#181c24" d="M4 5h2v1H4zM6 6h1v1H6zM10 5h2v1h-2zM9 6h1v1H9zM5 7h1v2H5zM10 7h1v2h-1zM4 11h8v1H4z"/><path fill="#ffffff" d="M5 11h2v1H5zM9 11h2v1H9z"/><path fill="#38bdf8" d="M12 4h2v3h-2z"/><rect x="12" y="4" width="1" height="1" fill="#ffffff"/></svg>',
        label: 'TENSE', vibe: 'Overloaded', color: '#ef4444', bg: 'rgba(239, 68, 68, 0.15)', glow: 'rgba(239, 68, 68, 0.3)', defaultScore: 2
      }
    ];

    this.factors = [
      { id: 'work', icon: '<svg width="14" height="14" viewBox="0 0 16 16" shape-rendering="crispEdges"><rect x="2" y="2" width="12" height="9" fill="#334155"/><rect x="3" y="3" width="10" height="7" fill="#38bdf8"/><rect x="4" y="4" width="4" height="1" fill="#ffffff"/><rect x="4" y="6" width="6" height="1" fill="#0f172a"/><path fill="currentColor" d="M1 11h14v2H1z"/></svg>', label: 'WORK & CODE' },
      { id: 'focus', icon: '<svg width="14" height="14" viewBox="0 0 16 16" shape-rendering="crispEdges"><path fill="#38bdf8" d="M6 2h4v2H6zM4 4h8v4H4zM6 8h4v4H6zM7 12h2v2H7z"/><rect x="6" y="4" width="2" height="3" fill="#ffffff"/></svg>', label: 'DEEP FOCUS' },
      { id: 'fitness', icon: '<svg width="14" height="14" viewBox="0 0 16 16" shape-rendering="crispEdges"><rect x="1" y="5" width="2" height="6" fill="#ef4444"/><rect x="3" y="4" width="2" height="8" fill="currentColor"/><rect x="5" y="7" width="6" height="2" fill="currentColor"/><rect x="11" y="4" width="2" height="8" fill="currentColor"/><rect x="13" y="5" width="2" height="6" fill="#ef4444"/></svg>', label: 'WORKOUT' },
      { id: 'sleep', icon: '<svg width="14" height="14" viewBox="0 0 16 16" shape-rendering="crispEdges"><path fill="#818cf8" d="M6 2h4v2H7v2H5v4h2v2h4v2H5v-1H3v-2H2V6h1V4h3z"/><rect x="11" y="3" width="2" height="2" fill="#fbbf24"/><rect x="10" y="7" width="1" height="1" fill="#fde047"/></svg>', label: 'DEEP SLEEP' },
      { id: 'nutrition', icon: '<svg width="14" height="14" viewBox="0 0 16 16" shape-rendering="crispEdges"><rect x="7" y="1" width="2" height="3" fill="#78350f"/><rect x="9" y="2" width="3" height="2" fill="#10b981"/><path fill="#ef4444" d="M4 4h8v2H4zM3 6h10v5H3zM4 11h8v2H4zM6 13h4v1H6z"/><rect x="5" y="6" width="2" height="2" fill="#fca5a5"/></svg>', label: 'CLEAN DIET' },
      { id: 'social', icon: '<svg width="14" height="14" viewBox="0 0 16 16" shape-rendering="crispEdges"><path fill="#38bdf8" d="M2 2h12v9H7l-3 3v-3H2z"/><rect x="5" y="5" width="2" height="2" fill="#ffffff"/><rect x="9" y="5" width="2" height="2" fill="#ffffff"/><rect x="6" y="8" width="4" height="1" fill="#ffffff"/></svg>', label: 'SOCIAL' },
      { id: 'finance', icon: '<svg width="14" height="14" viewBox="0 0 16 16" shape-rendering="crispEdges"><path fill="#d97706" d="M5 1h6v14H5zM3 3h10v10H3zM2 5h12v6H2z"/><path fill="#fbbf24" d="M5 2h6v12H5zM4 4h8v8H4z"/><rect x="7" y="4" width="2" height="8" fill="#fef08a"/></svg>', label: 'FINANCE WIN' },
      { id: 'mind', icon: '<svg width="14" height="14" viewBox="0 0 16 16" shape-rendering="crispEdges"><path fill="#10b981" d="M7 2h2v10H7zM4 3h3v3H4zM9 5h4v3H9zM5 12h6v2H5z"/><rect x="5" y="4" width="1" height="1" fill="#a7f3d0"/></svg>', label: 'MINDFULNESS' },
      { id: 'creative', icon: '<svg width="14" height="14" viewBox="0 0 16 16" shape-rendering="crispEdges"><rect x="10" y="2" width="4" height="4" fill="#a855f7"/><rect x="8" y="4" width="2" height="4" fill="#c084fc"/><rect x="6" y="6" width="2" height="4" fill="#f59e0b"/><rect x="4" y="8" width="2" height="4" fill="#f59e0b"/><rect x="2" y="10" width="2" height="4" fill="#fbbf24"/></svg>', label: 'CREATIVE' },
      { id: 'rest', icon: '<svg width="14" height="14" viewBox="0 0 16 16" shape-rendering="crispEdges"><rect x="4" y="1" width="1" height="2" fill="#94a3b8"/><rect x="8" y="1" width="1" height="2" fill="#94a3b8"/><path fill="#b45309" d="M2 5h9v8H2z"/><rect x="3" y="6" width="7" height="1" fill="#fde047"/><path fill="currentColor" d="M11 6h3v5h-3z"/><rect x="11" y="7" width="2" height="3" fill="var(--bg-surface)"/></svg>', label: 'REST RESET' }
    ];
  }

  getMoodOption(id) {
    return this.moodOptions.find(m => m.id === id) || null;
  }

  init() {
    this.bindEvents();
    this.render();
  }

  render() {
    if (this.app.state.selectedDate) {
      this.activeDate = this.app.state.selectedDate;
    }
    this.loadTop3AndBrainDump();
    this.renderMoodTracker();
  }

  loadTop3AndBrainDump() {
    const focus = this.app.state.focus || {};
    if (focus.top3) {
      if (document.getElementById('top3_1')) document.getElementById('top3_1').value = focus.top3[0]?.text || '';
      if (document.getElementById('top3_1_check')) document.getElementById('top3_1_check').checked = !!focus.top3[0]?.done;
      if (document.getElementById('top3_2')) document.getElementById('top3_2').value = focus.top3[1]?.text || '';
      if (document.getElementById('top3_2_check')) document.getElementById('top3_2_check').checked = !!focus.top3[1]?.done;
      if (document.getElementById('top3_3')) document.getElementById('top3_3').value = focus.top3[2]?.text || '';
      if (document.getElementById('top3_3_check')) document.getElementById('top3_3_check').checked = !!focus.top3[2]?.done;
    }
    if (document.getElementById('brainDumpText')) {
      document.getElementById('brainDumpText').value = focus.brainDump || '';
    }
  }

  getEntryForDate(dateStr) {
    if (!this.app.state.moods) this.app.state.moods = {};
    if (!this.app.state.moods[dateStr]) {
      this.app.state.moods[dateStr] = {
        mood: '',
        score: 8,
        factors: [],
        note: ''
      };
    }
    return this.app.state.moods[dateStr];
  }

  setDate(newDateStr) {
    if (!newDateStr) return;
    this.activeDate = newDateStr;
    this.app.state.selectedDate = newDateStr;
    const plannerInput = document.getElementById('plannerDateInput');
    if (plannerInput) plannerInput.value = newDateStr;
    this.app.saveState();
    this.renderMoodTracker();
  }

  prevDay() {
    try {
      const d = this.app.parseDateKey(this.activeDate);
      d.setDate(d.getDate() - 1);
      this.setDate(this.app.formatDateKey(d));
    } catch (e) {}
  }

  nextDay() {
    try {
      const d = this.app.parseDateKey(this.activeDate);
      d.setDate(d.getDate() + 1);
      this.setDate(this.app.formatDateKey(d));
    } catch (e) {}
  }

  today() {
    this.setDate(this.app.getTodayDateKey());
  }

  renderMoodTracker() {
    const dateInput = document.getElementById('moodDateInput');
    if (dateInput) {
      dateInput.value = this.activeDate;
    }

    const subtitle = document.getElementById('moodSubtitleDate');
    if (subtitle) {
      try {
        const d = this.app.parseDateKey(this.activeDate);
        const formatted = d.toLocaleDateString('en-US', { weekday: 'long', month: 'short', day: 'numeric', year: 'numeric' });
        subtitle.textContent = `Logging vibe & focus for ${formatted}`;
      } catch (e) {
        subtitle.textContent = `Logging vibe & focus for ${this.activeDate}`;
      }
    }

    this.renderWeekStrip();
    this.renderMoodButtons();
    this.renderEnergySlider();
    this.renderFactorTags();
    this.renderNote();
  }

  renderWeekStrip() {
    const strip = document.getElementById('moodWeekStrip');
    if (!strip) return;

    const baseDate = this.app.parseDateKey(this.activeDate);
    const dayPills = [];
    const todayStr = this.app.getTodayDateKey();

    for (let i = -4; i <= 2; i++) {
      const d = new Date(baseDate);
      d.setDate(baseDate.getDate() + i);
      const dStr = this.app.formatDateKey(d);
      const dayName = d.toLocaleDateString('en-US', { weekday: 'short' }).toUpperCase();
      const dayNum = d.getDate();
      const entry = (this.app.state.moods && this.app.state.moods[dStr]) ? this.app.state.moods[dStr] : null;
      const moodObj = entry && entry.mood ? this.getMoodOption(entry.mood) : null;
      const isSelected = (dStr === this.activeDate);
      const isToday = (dStr === todayStr);

      dayPills.push(`
        <div class="mood-day-pill ${isSelected ? 'active' : ''} ${isToday ? 'is-today' : ''}" onclick="app.focusCtrl.setDate('${dStr}')" title="${dStr}">
          <span class="day-pill-name">${dayName}</span>
          <span class="day-pill-num">${dayNum}</span>
          <span class="day-pill-emoji">${moodObj ? moodObj.emoji : '<span class="day-pill-dot"></span>'}</span>
        </div>
      `);
    }

    strip.innerHTML = dayPills.join('');
  }

  renderMoodButtons() {
    const container = document.getElementById('moodEmojisGrid');
    if (!container) return;

    const entry = this.getEntryForDate(this.activeDate);
    const activeMoodId = entry.mood;

    container.innerHTML = this.moodOptions.map(m => {
      const isActive = (m.id === activeMoodId);
      return `
        <button type="button" 
          class="mood-emoji-btn ${isActive ? 'active' : ''}" 
          style="--mood-color: ${m.color}; --mood-bg: ${m.bg}; --mood-glow: ${m.glow};"
          onclick="app.focusCtrl.selectMood('${m.id}')">
          <span class="mood-btn-emoji">${m.emoji}</span>
          <span class="mood-btn-label">${m.label}</span>
          <span class="mood-btn-vibe">${m.vibe}</span>
        </button>
      `;
    }).join('');
  }

  selectMood(moodId) {
    const entry = this.getEntryForDate(this.activeDate);
    const moodObj = this.getMoodOption(moodId);
    if (!moodObj) return;

    entry.mood = moodId;
    if (!entry.score || entry.score === 8) {
      entry.score = moodObj.defaultScore;
    }

    this.app.saveState();
    this.renderMoodButtons();
    this.renderWeekStrip();
    this.renderEnergySlider();
    this.showSaveIndicator();
    try { this.app.renderDashboard(); } catch (e) {}
  }

  renderEnergySlider() {
    const entry = this.getEntryForDate(this.activeDate);
    const slider = document.getElementById('moodEnergySlider');
    const badge = document.getElementById('moodEnergyValText');
    const score = Number(entry.score) || 8;

    if (slider) slider.value = score;
    if (badge) {
      let desc = 'Steady';
      if (score >= 9) desc = 'Peak Flow';
      else if (score >= 7) desc = 'High Drive';
      else if (score >= 5) desc = 'Moderate';
      else if (score >= 3) desc = 'Low Energy';
      else desc = 'Drained';

      badge.textContent = `${score} / 10 • ${desc}`;
      if (score >= 8) {
        badge.style.color = '#10b981';
        badge.style.background = 'rgba(16, 185, 129, 0.15)';
      } else if (score >= 6) {
        badge.style.color = '#38bdf8';
        badge.style.background = 'rgba(56, 189, 248, 0.15)';
      } else if (score >= 4) {
        badge.style.color = '#f59e0b';
        badge.style.background = 'rgba(245, 158, 11, 0.15)';
      } else {
        badge.style.color = '#ef4444';
        badge.style.background = 'rgba(239, 68, 68, 0.15)';
      }
    }
  }

  renderFactorTags() {
    const container = document.getElementById('moodTagsWrap');
    if (!container) return;

    const entry = this.getEntryForDate(this.activeDate);
    const activeFactors = entry.factors || [];

    container.innerHTML = this.factors.map(f => {
      const isActive = activeFactors.includes(f.id);
      return `
        <button type="button" 
          class="mood-tag-chip ${isActive ? 'active' : ''}" 
          onclick="app.focusCtrl.toggleFactor('${f.id}')">
          <span class="factor-icon">${f.icon || ''}</span>
          <span>${f.label}</span>
        </button>
      `;
    }).join('');
  }

  toggleFactor(factorId) {
    const entry = this.getEntryForDate(this.activeDate);
    if (!entry.factors) entry.factors = [];
    const idx = entry.factors.indexOf(factorId);
    if (idx > -1) {
      entry.factors.splice(idx, 1);
    } else {
      entry.factors.push(factorId);
    }
    this.app.saveState();
    this.renderFactorTags();
    this.showSaveIndicator();
    try { this.app.renderDashboard(); } catch (e) {}
  }

  renderNote() {
    const entry = this.getEntryForDate(this.activeDate);
    const noteInput = document.getElementById('moodNoteInput');
    if (noteInput) {
      noteInput.value = entry.note || '';
    }
  }

  showSaveIndicator() {
    const statusEl = document.getElementById('moodSaveStatus');
    if (statusEl) {
      statusEl.classList.add('visible');
      clearTimeout(this._saveTimeout);
      this._saveTimeout = setTimeout(() => {
        statusEl.classList.remove('visible');
      }, 1600);
    }
  }

  bindEvents() {
    // Auto-save Top 3 on every keystroke / checkbox toggle
    const saveTop3 = () => {
      if (!this.app.state.focus) this.app.state.focus = { top3: [] };
      if (!this.app.state.focus.top3) this.app.state.focus.top3 = [];
      while (this.app.state.focus.top3.length < 3) {
        this.app.state.focus.top3.push({ id: 'p' + (this.app.state.focus.top3.length + 1), text: '', done: false });
      }
      this.app.state.focus.top3[0].text = document.getElementById('top3_1')?.value || '';
      this.app.state.focus.top3[0].done = !!document.getElementById('top3_1_check')?.checked;
      this.app.state.focus.top3[1].text = document.getElementById('top3_2')?.value || '';
      this.app.state.focus.top3[1].done = !!document.getElementById('top3_2_check')?.checked;
      this.app.state.focus.top3[2].text = document.getElementById('top3_3')?.value || '';
      this.app.state.focus.top3[2].done = !!document.getElementById('top3_3_check')?.checked;
      this.app.saveState();
      try { this.app.renderDashboard(); } catch (e) {}
    };

    ['top3_1', 'top3_2', 'top3_3'].forEach(id => {
      document.getElementById(id)?.addEventListener('input', saveTop3);
    });
    ['top3_1_check', 'top3_2_check', 'top3_3_check'].forEach(id => {
      document.getElementById(id)?.addEventListener('change', saveTop3);
    });

    // Auto-save Brain Dump on every keystroke
    document.getElementById('brainDumpText')?.addEventListener('input', () => {
      if (!this.app.state.focus) this.app.state.focus = {};
      this.app.state.focus.brainDump = document.getElementById('brainDumpText').value;
      this.app.saveState();
    });

    // Date Navigation Controls
    document.getElementById('moodPrevDateBtn')?.addEventListener('click', () => this.prevDay());
    document.getElementById('moodNextDateBtn')?.addEventListener('click', () => this.nextDay());
    document.getElementById('moodTodayBtn')?.addEventListener('click', () => this.today());
    document.getElementById('moodDateInput')?.addEventListener('change', (e) => {
      if (e.target.value) this.setDate(e.target.value);
    });

    // Energy Slider
    const slider = document.getElementById('moodEnergySlider');
    slider?.addEventListener('input', () => {
      const entry = this.getEntryForDate(this.activeDate);
      entry.score = parseInt(slider.value, 10);
      this.renderEnergySlider();
      this.app.saveState();
      this.showSaveIndicator();
      try { this.app.renderDashboard(); } catch (e) {}
    });

    // Micro-Note Auto-save
    const noteInput = document.getElementById('moodNoteInput');
    noteInput?.addEventListener('input', () => {
      const entry = this.getEntryForDate(this.activeDate);
      entry.note = noteInput.value;
      this.app.saveState();
      this.showSaveIndicator();
    });
  }
}

// Instantiate App safely on window load or immediately if already loaded
let app = null;
function initPlanLife() {
  if (!window.app) {
    app = new PlanLifeApp();
    window.app = app;
  }
}

if (document.readyState === 'loading') {
  window.addEventListener('DOMContentLoaded', initPlanLife);
} else {
  initPlanLife();
}
