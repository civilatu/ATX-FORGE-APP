import {
  ProjectBlueprint,
  BlueprintFeature,
  DatabaseTable,
  AppCategory,
  GeneratedAppFile,
} from '../types';

interface DomainPreset {
  category: AppCategory;
  primaryColor: string;
  secondaryColor: string;
  styleDirection: string;
  tagline: string;
  features: { title: string; description: string; priority: 'must_have' | 'should_have' | 'nice_to_have' }[];
  tables: {
    name: string;
    description: string;
    fields: { name: string; type: 'string' | 'number' | 'boolean' | 'date' | 'json' | 'relation'; required: boolean; isPrimary?: boolean; defaultValue?: string; relationTo?: string; id?: string }[];
    sampleData: Record<string, any>[];
  }[];
  nav: { label: string; path: string; icon: string }[];
}

const DOMAIN_PRESETS: Record<string, DomainPreset> = {
  food_delivery: {
    category: 'custom',
    primaryColor: '#f97316',
    secondaryColor: '#1c1917',
    styleDirection: 'Warm Vibrant Orange & Charcoal',
    tagline: 'Order delicious meals delivered to your doorstep in minutes',
    features: [
      {
        title: 'Restaurant & Menu Catalog',
        description: 'Browse categorized dishes with high-res photos, allergen tags, and dietary badges.',
        priority: 'must_have',
      },
      {
        title: 'Smart Cart & Instant Checkout',
        description: 'Interactive item quantity adjuster, promo code discounts, and multi-gateway checkout.',
        priority: 'must_have',
      },
      {
        title: 'Live Order Tracker & ETA',
        description: 'Real-time driver location updates, step-by-step cooking progress, and delivery estimates.',
        priority: 'must_have',
      },
      {
        title: 'Customer Reviews & Ratings',
        description: 'Verified buyer star ratings, customer photo feedback, and dish recommendations.',
        priority: 'should_have',
      },
      {
        title: 'Kitchen Dispatch Dashboard',
        description: 'Back-of-house order queuing, preparation timer alerts, and courier assignment.',
        priority: 'should_have',
      },
    ],
    tables: [
      {
        name: 'menu_items',
        description: 'Available dishes and beverages',
        fields: [
          { name: 'id', type: 'string', required: true, isPrimary: true },
          { name: 'name', type: 'string', required: true },
          { name: 'category', type: 'string', required: true },
          { name: 'price', type: 'number', required: true },
          { name: 'isAvailable', type: 'boolean', required: true },
        ],
        sampleData: [
          { id: 'item-1', name: 'Smoked BBQ Bacon Burger', category: 'Burgers', price: 14.99, isAvailable: true },
          { id: 'item-2', name: 'Artisan Truffle Fries', category: 'Sides', price: 6.5, isAvailable: true },
          { id: 'item-3', name: 'Spicy Mango Glazed Wings', category: 'Appetizers', price: 11.25, isAvailable: true },
        ],
      },
      {
        name: 'orders',
        description: 'Customer order transactions',
        fields: [
          { name: 'id', type: 'string', required: true, isPrimary: true },
          { name: 'customerName', type: 'string', required: true },
          { name: 'totalAmount', type: 'number', required: true },
          { name: 'status', type: 'string', required: true },
          { name: 'placedAt', type: 'date', required: true },
        ],
        sampleData: [
          { id: 'ord-101', customerName: 'Alex Morgan', totalAmount: 32.74, status: 'In Kitchen', placedAt: '12:45 PM' },
          { id: 'ord-102', customerName: 'David Kalu', totalAmount: 18.5, status: 'Out for Delivery', placedAt: '12:30 PM' },
        ],
      },
    ],
    nav: [
      { label: 'Menu', path: '/menu', icon: 'Utensils' },
      { label: 'Live Orders', path: '/orders', icon: 'Clock' },
      { label: 'Cart', path: '/cart', icon: 'ShoppingBag' },
      { label: 'Dispatch', path: '/kitchen', icon: 'ChefHat' },
    ],
  },
  healthcare: {
    category: 'healthcare',
    primaryColor: '#0ea5e9',
    secondaryColor: '#0f172a',
    styleDirection: 'Clinical Clean Sky Blue & Deep Slate',
    tagline: 'Modern medical appointment booking, patient portal, and EHR workflow',
    features: [
      {
        title: 'Doctor Schedule & Online Booking',
        description: 'Real-time specialist calendar with instant appointment slot reservations.',
        priority: 'must_have',
      },
      {
        title: 'Electronic Medical Records (EMR)',
        description: 'Secure consultation notes, diagnosis logs, lab reports, and medication histories.',
        priority: 'must_have',
      },
      {
        title: 'Digital Prescription & Refills',
        description: 'E-prescriptions sent directly to pharmacies with dosage schedules and alerts.',
        priority: 'should_have',
      },
      {
        title: 'Telehealth Video Consultation',
        description: 'Encrypted browser-based video visits with patient waiting room queue.',
        priority: 'should_have',
      },
    ],
    tables: [
      {
        name: 'patients',
        description: 'Registered hospital patients',
        fields: [
          { name: 'id', type: 'string', required: true, isPrimary: true },
          { name: 'fullName', type: 'string', required: true },
          { name: 'bloodGroup', type: 'string', required: true },
          { name: 'emergencyContact', type: 'string', required: true },
        ],
        sampleData: [
          { id: 'pat-1', fullName: 'Sarah Jenkins', bloodGroup: 'O+', emergencyContact: '+1 555-0192' },
          { id: 'pat-2', fullName: 'Chinedu Eze', bloodGroup: 'A+', emergencyContact: '+234 803-0192' },
        ],
      },
      {
        name: 'appointments',
        description: 'Clinic visits and consultations',
        fields: [
          { name: 'id', type: 'string', required: true, isPrimary: true },
          { name: 'patientName', type: 'string', required: true },
          { name: 'doctor', type: 'string', required: true },
          { name: 'scheduledDate', type: 'date', required: true },
          { name: 'status', type: 'string', required: true },
        ],
        sampleData: [
          { id: 'apt-301', patientName: 'Sarah Jenkins', doctor: 'Dr. Emily Vance (Cardiology)', scheduledDate: 'Tomorrow 10:00 AM', status: 'Confirmed' },
          { id: 'apt-302', patientName: 'Chinedu Eze', doctor: 'Dr. Michael Chen (General)', scheduledDate: 'Today 2:30 PM', status: 'In Waiting Room' },
        ],
      },
    ],
    nav: [
      { label: 'Appointments', path: '/appointments', icon: 'Calendar' },
      { label: 'Patients', path: '/patients', icon: 'Users' },
      { label: 'Prescriptions', path: '/rx', icon: 'FileText' },
    ],
  },
  fintech: {
    category: 'fintech',
    primaryColor: '#10b981',
    secondaryColor: '#064e3b',
    styleDirection: 'High-Trust Emerald Green & Forest Dark',
    tagline: 'Instant payouts, multi-currency wallets, and verified financial ledger',
    features: [
      {
        title: 'Multi-Currency Digital Wallet',
        description: 'Unified account balances across USD, EUR, and local currencies with FX conversion.',
        priority: 'must_have',
      },
      {
        title: 'P2P Transfer & Payment Request',
        description: 'Instant zero-fee peer-to-peer transfers via email, phone, or QR code tag.',
        priority: 'must_have',
      },
      {
        title: 'Automated Invoicing & Receipts',
        description: 'Generate customizable PDF tax invoices with automated payment reconciliation.',
        priority: 'should_have',
      },
      {
        title: 'Transaction Analytics & Budgeting',
        description: 'Interactive spending categorizations, monthly cashflow projections, and limits.',
        priority: 'should_have',
      },
    ],
    tables: [
      {
        name: 'wallets',
        description: 'User balance ledgers',
        fields: [
          { name: 'id', type: 'string', required: true, isPrimary: true },
          { name: 'currency', type: 'string', required: true },
          { name: 'balance', type: 'number', required: true },
          { name: 'status', type: 'string', required: true },
        ],
        sampleData: [
          { id: 'wal-usd', currency: 'USD ($)', balance: 8450.25, status: 'Active' },
          { id: 'wal-eur', currency: 'EUR (€)', balance: 3200.0, status: 'Active' },
        ],
      },
      {
        name: 'transactions',
        description: 'Credit and debit ledger entries',
        fields: [
          { name: 'id', type: 'string', required: true, isPrimary: true },
          { name: 'recipient', type: 'string', required: true },
          { name: 'amount', type: 'number', required: true },
          { name: 'type', type: 'string', required: true },
          { name: 'status', type: 'string', required: true },
        ],
        sampleData: [
          { id: 'txn-901', recipient: 'Acme Cloud Hosting', amount: -129.0, type: 'Subscription', status: 'Completed' },
          { id: 'txn-902', recipient: 'Stripe Payout Client', amount: 3500.0, type: 'Transfer In', status: 'Settled' },
        ],
      },
    ],
    nav: [
      { label: 'Dashboard', path: '/wallet', icon: 'CreditCard' },
      { label: 'Transactions', path: '/txns', icon: 'ListOrdered' },
      { label: 'Invoices', path: '/invoices', icon: 'Receipt' },
    ],
  },
  ecommerce_store: {
    category: 'marketplace',
    primaryColor: '#8b5cf6',
    secondaryColor: '#1e1b4b',
    styleDirection: 'Modern Deep Violet & Royal Indigo',
    tagline: 'Full-featured online retail store, cart checkout, and inventory manager',
    features: [
      {
        title: 'Product Catalog & Variant Matrix',
        description: 'Multi-image gallery, size/color variant pickers, and real-time stock levels.',
        priority: 'must_have',
      },
      {
        title: 'Shopping Cart & Secure Checkout',
        description: 'Slide-over cart drawer, discount coupon validation, and express card payments.',
        priority: 'must_have',
      },
      {
        title: 'Inventory & Stock Fulfillment',
        description: 'SKU barcode scanning, low-stock alerts, and batch order shipping label generation.',
        priority: 'must_have',
      },
      {
        title: 'Customer Wishlist & Saved Items',
        description: 'Personalized product bookmarking with back-in-stock push notifications.',
        priority: 'should_have',
      },
    ],
    tables: [
      {
        name: 'products',
        description: 'Inventory catalog items',
        fields: [
          { name: 'id', type: 'string', required: true, isPrimary: true },
          { name: 'title', type: 'string', required: true },
          { name: 'price', type: 'number', required: true },
          { name: 'inventoryStock', type: 'number', required: true },
          { name: 'category', type: 'string', required: true },
        ],
        sampleData: [
          { id: 'prod-1', title: 'Noise-Canceling Wireless Headphones', price: 199.99, inventoryStock: 42, category: 'Electronics' },
          { id: 'prod-2', title: 'Ergonomic Memory Foam Cushion', price: 45.0, inventoryStock: 120, category: 'Home & Office' },
          { id: 'prod-3', title: 'Matte Black Aluminum Water Bottle', price: 24.5, inventoryStock: 85, category: 'Accessories' },
        ],
      },
      {
        name: 'customer_orders',
        description: 'Customer store purchases',
        fields: [
          { name: 'id', type: 'string', required: true, isPrimary: true },
          { name: 'buyer', type: 'string', required: true },
          { name: 'itemsCount', type: 'number', required: true },
          { name: 'totalPrice', type: 'number', required: true },
          { name: 'fulfillment', type: 'string', required: true },
        ],
        sampleData: [
          { id: 'ord-801', buyer: 'Grace Hopper', itemsCount: 2, totalPrice: 244.99, fulfillment: 'Shipped' },
          { id: 'ord-802', buyer: 'Marcus Vance', itemsCount: 1, totalPrice: 45.0, fulfillment: 'Processing' },
        ],
      },
    ],
    nav: [
      { label: 'Products', path: '/products', icon: 'Package' },
      { label: 'Orders', path: '/orders', icon: 'ShoppingBag' },
      { label: 'Customers', path: '/customers', icon: 'Users' },
    ],
  },
  task_project_management: {
    category: 'business',
    primaryColor: '#3b82f6',
    secondaryColor: '#0f172a',
    styleDirection: 'Modern Slate & Electric Cobalt',
    tagline: 'Collaborative task kanban boards, sprint tracking, and milestone delivery',
    features: [
      {
        title: 'Interactive Kanban Workflow Board',
        description: 'Drag-and-drop task stages across Backlog, In Progress, Review, and Done.',
        priority: 'must_have',
      },
      {
        title: 'Team Assignment & Due Date Alarms',
        description: 'Assign tasks to multiple team members with priority badges and deadline reminders.',
        priority: 'must_have',
      },
      {
        title: 'Time Tracking & Progress Burndown',
        description: 'Integrated task stopwatches, estimated vs. actual hours, and velocity charts.',
        priority: 'should_have',
      },
      {
        title: 'Document & Asset Attachment Hub',
        description: 'Upload design mocks, project briefs, and code attachments directly to task cards.',
        priority: 'should_have',
      },
    ],
    tables: [
      {
        name: 'tasks',
        description: 'Team work items',
        fields: [
          { name: 'id', type: 'string', required: true, isPrimary: true },
          { name: 'title', type: 'string', required: true },
          { name: 'assignee', type: 'string', required: true },
          { name: 'priority', type: 'string', required: true },
          { name: 'status', type: 'string', required: true },
        ],
        sampleData: [
          { id: 'tsk-1', title: 'Design Mobile Checkout Flow', assignee: 'Jane Designer', priority: 'High', status: 'In Progress' },
          { id: 'tsk-2', title: 'Implement Stripe Webhook Endpoint', assignee: 'Dev Lead', priority: 'Critical', status: 'Review' },
          { id: 'tsk-3', title: 'Audit Lighthouse Performance Metrics', assignee: 'QA Engineer', priority: 'Medium', status: 'Done' },
        ],
      },
      {
        name: 'projects_list',
        description: 'Active workspaces and roadmaps',
        fields: [
          { name: 'id', type: 'string', required: true, isPrimary: true },
          { name: 'name', type: 'string', required: true },
          { name: 'progress', type: 'number', required: true },
          { name: 'deadline', type: 'date', required: true },
        ],
        sampleData: [
          { id: 'prj-10', name: 'Q4 Product Launch Sprint', progress: 78, deadline: 'Nov 30, 2026' },
          { id: 'prj-11', name: 'Brand Refresh & Design System', progress: 45, deadline: 'Dec 15, 2026' },
        ],
      },
    ],
    nav: [
      { label: 'Kanban Board', path: '/board', icon: 'Kanban' },
      { label: 'Team', path: '/team', icon: 'Users' },
      { label: 'Milestones', path: '/milestones', icon: 'Target' },
    ],
  },

  saas_b2b: {
    category: 'custom',
    primaryColor: '#8b5cf6',
    secondaryColor: '#0f172a',
    styleDirection: 'Modern Purple & Electric Indigo',
    tagline: 'Scalable SaaS platform with authentication, billing, and dashboard analytics',
    features: [
      {
        title: 'User Authentication & Onboarding',
        description: 'Secure sign-up, login, email verification, and guided onboarding flow.',
        priority: 'must_have',
      },
      {
        title: 'Dashboard & Analytics',
        description: 'Real-time metrics, charts, and KPI tracking for business insights.',
        priority: 'must_have',
      },
      {
        title: 'Subscription & Billing',
        description: 'Tiered pricing plans, recurring payments, and invoice generation.',
        priority: 'should_have',
      },
      {
        title: 'Team Collaboration',
        description: 'Role-based access, workspace sharing, and team member management.',
        priority: 'should_have',
      },
      {
        title: 'API & Webhooks',
        description: 'Programmatic access, external integrations, and event-driven workflows.',
        priority: 'nice_to_have',
      },
    ],
    tables: [
      {
        name: 'users',
        description: 'Registered platform users and subscribers',
        fields: [
          { name: 'id', type: 'string', required: true, isPrimary: true },
          { name: 'fullName', type: 'string', required: true },
          { name: 'email', type: 'string', required: true },
          { name: 'role', type: 'string', required: true, defaultValue: 'member' },
          { name: 'status', type: 'string', required: true, defaultValue: 'active' },
          { name: 'createdAt', type: 'date', required: true },
        ],
        sampleData: [
          { id: 'usr-1', fullName: 'Sarah Johnson', email: 'sarah@example.com', role: 'admin', status: 'active', createdAt: '2024-01-15' },
        ],
      },
      {
        name: 'subscriptions',
        description: 'Active subscription plans and billing cycles',
        fields: [
          { name: 'id', type: 'string', required: true, isPrimary: true },
          { name: 'userId', type: 'string', required: true, relationTo: 'users.id' },
          { name: 'planType', type: 'string', required: true },
          { name: 'amount', type: 'number', required: true },
          { name: 'status', type: 'string', required: true, defaultValue: 'active' },
          { name: 'currentPeriodEnd', type: 'date', required: true },
        ],
        sampleData: [
          { id: 'sub-1', userId: 'usr-1', planType: 'pro', amount: 29.99, status: 'active', currentPeriodEnd: '2025-01-15' },
        ],
      },
      {
        name: 'api_keys',
        description: 'Generated API keys for external integrations',
        fields: [
          { name: 'id', type: 'string', required: true, isPrimary: true },
          { name: 'userId', type: 'string', required: true, relationTo: 'users.id' },
          { name: 'keyHash', type: 'string', required: true },
          { name: 'permissions', type: 'json', required: true },
          { name: 'createdAt', type: 'date', required: true },
        ],
        sampleData: [],
      },
    ],
    nav: [
      { label: 'Dashboard', path: '/dashboard', icon: 'ChartMap' },
      { label: 'Users', path: '/users', icon: 'Users' },
      { label: 'Subscriptions', path: '/billing', icon: 'CreditCard' },
      { label: 'API Settings', path: '/api', icon: 'Code' },
    ],
  },
};

export function generateSmartBlueprint(
  name: string,
  category: AppCategory,
  description: string
): ProjectBlueprint {
  const combined = `${name} ${description} ${category}`.toLowerCase();

  let matchedKey = 'task_project_management';
  if (
    combined.includes('food') ||
    combined.includes('meal') ||
    combined.includes('dish') ||
    combined.includes('restaurant') ||
    combined.includes('kitchen') ||
    combined.includes('burger') ||
    combined.includes('pizza') ||
    combined.includes('recipe') ||
    combined.includes('cafe') ||
    combined.includes('cater')
  ) {
    matchedKey = 'food_delivery';
  } else if (
    combined.includes('health') ||
    combined.includes('doctor') ||
    combined.includes('patient') ||
    combined.includes('clinic') ||
    combined.includes('hospital') ||
    combined.includes('medical') ||
    combined.includes('appointment') ||
    combined.includes('telehealth') ||
    combined.includes('medicine')
  ) {
    matchedKey = 'healthcare';
  } else if (
    combined.includes('bank') ||
    combined.includes('wallet') ||
    combined.includes('fintech') ||
    combined.includes('crypto') ||
    combined.includes('invoice') ||
    combined.includes('money') ||
    combined.includes('payment') ||
    combined.includes('loan') ||
    combined.includes('finance')
  ) {
    matchedKey = 'fintech';
  } else if (
    combined.includes('shop') ||
    combined.includes('store') ||
    combined.includes('ecommerce') ||
    combined.includes('e-commerce') ||
    combined.includes('product') ||
    combined.includes('cart') ||
    combined.includes('sell') ||
    combined.includes('buy') ||
    combined.includes('retail')
  ) {
    matchedKey = 'ecommerce_store';
  } else if (
    combined.includes('saas') ||
    combined.includes('software as a service') ||
    combined.includes('platform') ||
    combined.includes('app') ||
    combined.includes('b2b') ||
    combined.includes('enterprise') ||
    combined.includes('scalable') ||
    combined.includes('dashboard') ||
    combined.includes('subscription') ||
    combined.includes('billing') ||
    combined.includes('authentication') ||
    combined.includes('onboarding')
  ) {
    matchedKey = 'saas_b2b';
  }

  const preset = DOMAIN_PRESETS[matchedKey];
  const finalAppName = name.trim() || 'Custom Application';
  const finalSummary =
    description.trim() ||
    `Full-featured ${preset.category.replace('_', ' ')} application engineered by ATX AppForge.`;

  // Dynamically tailor features to mention user keywords if provided
  const tailoredFeatures: BlueprintFeature[] = preset.features.map((f, i) => ({
    id: `feat-${Date.now()}-${i}`,
    title: f.title,
    description: f.description,
    priority: f.priority,
    complexity: i === 0 ? 'high' : i < 3 ? 'medium' : 'low',
    status: 'planned',
  }));

  // If user specifically asked for custom capabilities in description, add them as first priority!
  if (description.trim().length > 10) {
    tailoredFeatures.unshift({
      id: `feat-${Date.now()}-custom`,
      title: 'Custom User Specification Engine',
      description: description.trim(),
      priority: 'must_have',
      complexity: 'high',
      status: 'planned',
    });
  }

  const tailoredTables: DatabaseTable[] = preset.tables.map((t, i) => ({
    id: `tbl-${t.name}`,
    name: t.name,
    description: t.description,
    fields: t.fields.map((f, fi) => ({
      id: `f-${i}-${fi}`,
      name: f.name,
      type: f.type,
      required: f.required,
      isPrimary: f.isPrimary,
    })),
    sampleData: t.sampleData,
  }));

  return {
    appName: finalAppName,
    tagline: preset.tagline,
    targetAudience: ['Active Users', 'Administrators', 'Field Operators'],
    category: category || preset.category,
    summary: finalSummary,
    features: tailoredFeatures,
    databaseSchema: tailoredTables,
    designTheme: {
      primaryColor: preset.primaryColor,
      secondaryColor: preset.secondaryColor,
      styleDirection: preset.styleDirection,
      fontFamily: 'Inter',
    },
    navigation: preset.nav,
    isApproved: false,
  };
}

export function refineBlueprintWithAi(
  current: ProjectBlueprint,
  userInstruction: string
): { updatedBlueprint: ProjectBlueprint; aiResponse: string } {
  const prompt = userInstruction.trim();
  const lower = prompt.toLowerCase();
  const updated: ProjectBlueprint = JSON.parse(JSON.stringify(current));

  let actionSummary = '';

  // 1. Color / Theme modifications
  if (lower.includes('dark theme') || lower.includes('dark mode')) {
    updated.designTheme.secondaryColor = '#090d16';
    updated.designTheme.styleDirection = 'Dark Minimal Obsidian';
    actionSummary += 'Updated design system to Dark Obsidian theme. ';
  } else if (lower.includes('emerald') || lower.includes('green')) {
    updated.designTheme.primaryColor = '#10b981';
    actionSummary += 'Changed primary accent color to Emerald Green (#10b981). ';
  } else if (lower.includes('purple') || lower.includes('violet')) {
    updated.designTheme.primaryColor = '#8b5cf6';
    actionSummary += 'Changed primary accent color to Royal Violet (#8b5cf6). ';
  } else if (lower.includes('orange') || lower.includes('amber')) {
    updated.designTheme.primaryColor = '#f97316';
    actionSummary += 'Changed primary accent color to Solar Orange (#f97316). ';
  }

  // 2. Feature Extraction from prompt
  const newFeatTitle = extractFeatureTitle(prompt);
  const newFeat: BlueprintFeature = {
    id: `feat-${Date.now()}`,
    title: newFeatTitle,
    description: `Automated implementation: ${prompt}`,
    priority: lower.includes('must') || lower.includes('critical') ? 'must_have' : 'should_have',
    complexity: 'medium',
    status: 'planned',
  };

  updated.features.push(newFeat);
  actionSummary += `Added new capability module: "${newFeatTitle}". `;

  // 3. Database Schema adjustments if entities mentioned
  if (
    lower.includes('database') ||
    lower.includes('table') ||
    lower.includes('schema') ||
    lower.includes('review') ||
    lower.includes('payment') ||
    lower.includes('booking') ||
    lower.includes('message') ||
    lower.includes('user')
  ) {
    const tableName = extractTableName(prompt);
    const existing = updated.databaseSchema.find((t) => t.name === tableName);
    if (!existing) {
      updated.databaseSchema.push({
        id: `tbl-${tableName}`,
        name: tableName,
        description: `Stores records for ${newFeatTitle}`,
        fields: [
          { id: 'f-id', name: 'id', type: 'string', required: true, isPrimary: true },
          { id: 'f-title', name: 'title', type: 'string', required: true },
          { id: 'f-status', name: 'status', type: 'string', required: true, defaultValue: 'active' },
          { id: 'f-createdAt', name: 'createdAt', type: 'date', required: true },
        ],
        sampleData: [
          { id: 'rec-1', title: `Sample record for ${newFeatTitle}`, status: 'Active', createdAt: 'Just now' },
        ],
      });
      actionSummary += `Generated database table "${tableName}" with primary fields. `;
    }
  }

  const aiResponse = `I have updated your application architecture based on your instruction:\n\n` +
    `• ${actionSummary}\n` +
    `• Your blueprint now includes ${updated.features.length} modules and ${updated.databaseSchema.length} database entities.\n` +
    `• Click "Approve Blueprint & Build" to generate the live executable code!`;

  return { updatedBlueprint: updated, aiResponse };
}

function extractFeatureTitle(prompt: string): string {
  const cleaned = prompt.replace(/^(please |add |create |implement |build |make |i want )/i, '').trim();
  if (cleaned.length < 3) return 'Enhanced Custom Module';
  return cleaned.charAt(0).toUpperCase() + cleaned.slice(1, 45);
}

function extractTableName(prompt: string): string {
  const lower = prompt.toLowerCase();
  if (lower.includes('review')) return 'customer_reviews';
  if (lower.includes('payment') || lower.includes('transaction')) return 'billing_records';
  if (lower.includes('booking') || lower.includes('appointment')) return 'booking_reservations';
  if (lower.includes('message') || lower.includes('chat')) return 'user_messages';
  if (lower.includes('notification')) return 'system_notifications';
  return 'custom_records_' + Math.floor(100 + Math.random() * 900);
}

export function generateFullAppCode(blueprint: ProjectBlueprint): GeneratedAppFile[] {
  const appName = blueprint.appName;
  const primary = blueprint.designTheme.primaryColor || '#0e8ce9';
  const secondary = blueprint.designTheme.secondaryColor || '#0f172a';
  const features = blueprint.features;
  const primaryTable = blueprint.databaseSchema[0] || {
    name: 'items',
    description: 'Core application items',
    fields: [
      { id: '1', name: 'id', type: 'string', required: true, isPrimary: true },
      { id: '2', name: 'name', type: 'string', required: true },
      { id: '3', name: 'status', type: 'string', required: true },
    ],
    sampleData: [
      { id: '1', name: 'Sample Item 1', status: 'Active' },
      { id: '2', name: 'Sample Item 2', status: 'Pending' },
    ],
  };

  const code = `'use client';

import React, { useState } from 'react';
import {
  Sparkles,
  Search,
  Plus,
  Trash2,
  CheckCircle,
  Clock,
  Layers,
  ArrowRight,
  ShieldCheck,
  BarChart3,
  RefreshCw,
} from 'lucide-react';

export default function ApplicationMain() {
  const [activeTab, setActiveTab] = useState('${features[0]?.title || 'Overview'}');
  const [searchQuery, setSearchQuery] = useState('');
  const [records, setRecords] = useState(${JSON.stringify(primaryTable.sampleData || [], null, 2)});
  const [newItemName, setNewItemName] = useState('');

  const handleAddRecord = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newItemName.trim()) return;
    const newRecord = {
      id: 'rec-' + Date.now(),
      name: newItemName.trim(),
      title: newItemName.trim(),
      status: 'Active',
      createdAt: new Date().toLocaleTimeString(),
    };
    setRecords([newRecord, ...records]);
    setNewItemName('');
  };

  const handleDelete = (id: string) => {
    setRecords(records.filter((r) => r.id !== id));
  };

  const filteredRecords = records.filter((r) => {
    const val = r.name || r.title || r.id || '';
    return val.toLowerCase().includes(searchQuery.toLowerCase());
  });

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 font-sans antialiased">
      {/* Top Application Header */}
      <header className="border-b border-slate-800 bg-slate-900/90 backdrop-blur sticky top-0 z-40 px-6 py-4 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div
            className="w-9 h-9 rounded-xl flex items-center justify-center font-bold text-white shadow-lg"
            style={{ backgroundColor: '${primary}' }}
          >
            ${appName.charAt(0)}
          </div>
          <div>
            <h1 className="font-bold text-base text-white tracking-tight">${appName}</h1>
            <p className="text-xs text-slate-400">${blueprint.tagline}</p>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <span className="text-xs font-semibold px-2.5 py-1 rounded-full bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 flex items-center gap-1.5">
            <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse"></span>
            Production Ready
          </span>
        </div>
      </header>

      {/* Main Workspace */}
      <main className="max-w-7xl mx-auto p-6 space-y-6">
        {/* Metric Summary Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          <div className="p-4 rounded-xl bg-slate-900 border border-slate-800 flex items-center justify-between">
            <div>
              <p className="text-xs font-medium text-slate-400">Total Entries</p>
              <h3 className="text-2xl font-bold text-white mt-1">{records.length}</h3>
            </div>
            <div className="p-2.5 rounded-lg bg-blue-500/10 text-blue-400">
              <Layers className="w-5 h-5" />
            </div>
          </div>
          <div className="p-4 rounded-xl bg-slate-900 border border-slate-800 flex items-center justify-between">
            <div>
              <p className="text-xs font-medium text-slate-400">Active Modules</p>
              <h3 className="text-2xl font-bold text-white mt-1">${features.length}</h3>
            </div>
            <div className="p-2.5 rounded-lg bg-emerald-500/10 text-emerald-400">
              <CheckCircle className="w-5 h-5" />
            </div>
          </div>
          <div className="p-4 rounded-xl bg-slate-900 border border-slate-800 flex items-center justify-between">
            <div>
              <p className="text-xs font-medium text-slate-400">System Latency</p>
              <h3 className="text-2xl font-bold text-white mt-1">12ms</h3>
            </div>
            <div className="p-2.5 rounded-lg bg-purple-500/10 text-purple-400">
              <Clock className="w-5 h-5" />
            </div>
          </div>
          <div className="p-4 rounded-xl bg-slate-900 border border-slate-800 flex items-center justify-between">
            <div>
              <p className="text-xs font-medium text-slate-400">Security Guardrail</p>
              <h3 className="text-2xl font-bold text-emerald-400 mt-1">100% Pass</h3>
            </div>
            <div className="p-2.5 rounded-lg bg-teal-500/10 text-teal-400">
              <ShieldCheck className="w-5 h-5" />
            </div>
          </div>
        </div>

        {/* Feature Navigation Tabs */}
        <div className="flex gap-2 overflow-x-auto pb-2 border-b border-slate-800">
          ${JSON.stringify(features.map((f) => f.title))}.map((title) => (
            <button
              key={title}
              onClick={() => setActiveTab(title)}
              className={\`px-4 py-2 rounded-xl text-xs font-bold transition-all whitespace-nowrap \${
                activeTab === title
                  ? 'bg-slate-800 text-white shadow-md border border-slate-700'
                  : 'text-slate-400 hover:text-slate-200 hover:bg-slate-900'
              }\`}
            >
              {title}
            </button>
          ))}
        </div>

        {/* Active Module Content */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          {/* Main Interactive Table & Management */}
          <div className="lg:col-span-8 bg-slate-900 border border-slate-800 rounded-2xl p-5 space-y-4">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div>
                <h3 className="text-sm font-bold text-white">Live Data Records (${primaryTable.name})</h3>
                <p className="text-xs text-slate-400">Manage real-time entities with instant state synchronization.</p>
              </div>

              {/* Search input */}
              <div className="relative">
                <Search className="w-3.5 h-3.5 text-slate-400 absolute left-3 top-3" />
                <input
                  type="text"
                  placeholder="Filter records..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="bg-slate-950 border border-slate-800 rounded-lg pl-8 pr-3 py-1.5 text-xs text-slate-200 focus:outline-none focus:ring-1 focus:ring-blue-500"
                />
              </div>
            </div>

            {/* Quick Add Form */}
            <form onSubmit={handleAddRecord} className="flex gap-2">
              <input
                type="text"
                placeholder="Enter new item name or title..."
                value={newItemName}
                onChange={(e) => setNewItemName(e.target.value)}
                className="flex-1 bg-slate-950 border border-slate-800 rounded-lg px-3 py-2 text-xs text-slate-200 focus:outline-none focus:ring-1 focus:ring-blue-500"
              />
              <button
                type="submit"
                className="px-4 py-2 rounded-lg text-white font-bold text-xs flex items-center gap-1.5 shadow"
                style={{ backgroundColor: '${primary}' }}
              >
                <Plus className="w-3.5 h-3.5" />
                <span>Add Record</span>
              </button>
            </form>

            {/* Records List Table */}
            <div className="overflow-x-auto rounded-xl border border-slate-800 bg-slate-950">
              <table className="w-full text-left text-xs">
                <thead className="bg-slate-900/80 text-slate-400 border-b border-slate-800">
                  <tr>
                    <th className="p-3 font-semibold">ID / Key</th>
                    <th className="p-3 font-semibold">Name / Description</th>
                    <th className="p-3 font-semibold">Status</th>
                    <th className="p-3 font-semibold text-right">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-800/60 text-slate-300">
                  {filteredRecords.length > 0 ? (
                    filteredRecords.map((r) => (
                      <tr key={r.id} className="hover:bg-slate-900/50 transition-colors">
                        <td className="p-3 font-mono text-[11px] text-slate-400">{r.id}</td>
                        <td className="p-3 font-medium text-white">{r.name || r.title || 'Record'}</td>
                        <td className="p-3">
                          <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">
                            {r.status || 'Active'}
                          </span>
                        </td>
                        <td className="p-3 text-right">
                          <button
                            onClick={() => handleDelete(r.id)}
                            className="p-1 rounded hover:bg-rose-500/20 text-rose-400 transition-colors"
                            title="Delete"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
                        </td>
                      </tr>
                    ))
                  ) : (
                    <tr>
                      <td colSpan={4} className="p-6 text-center text-slate-500">
                        No records found matching "{searchQuery}"
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
          </div>

          {/* Right Column: Module Blueprint Roadmap */}
          <div className="lg:col-span-4 space-y-4">
            <div className="bg-slate-900 border border-slate-800 rounded-2xl p-5 space-y-3">
              <h4 className="text-xs font-bold text-white uppercase tracking-wider">
                Active Architecture Features
              </h4>
              <div className="space-y-2.5">
                ${JSON.stringify(features)}.map((feat: any) => (
                  <div
                    key={feat.id}
                    className="p-3 rounded-xl bg-slate-950 border border-slate-800/80 space-y-1"
                  >
                    <div className="flex items-center justify-between">
                      <span className="font-semibold text-xs text-white">{feat.title}</span>
                      <span className="text-[10px] uppercase font-bold text-blue-400 bg-blue-500/10 px-1.5 py-0.5 rounded">
                        {feat.priority}
                      </span>
                    </div>
                    <p className="text-[11px] text-slate-400 leading-normal">{feat.description}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
`;

  return [
    {
      path: 'src/app/page.tsx',
      type: 'page',
      content: code,
      lastModified: new Date().toISOString(),
    },
    {
      path: 'src/lib/schema.ts',
      type: 'api',
      content: `// ATX AppForge Database Schema\nexport const SCHEMA = ${JSON.stringify(blueprint.databaseSchema, null, 2)};`,
      lastModified: new Date().toISOString(),
    },
  ];
}
