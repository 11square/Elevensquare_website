// Shared navigation menu + icon path map used by SiteHeader.

export const ICONS = {
  Planning: 'M3 21V8l9-5 9 5v13M9 21V12h6v9',
  'Sales Management': 'M3 17l6-6 4 4 8-8M14 7h7v7',
  'Design Management': 'M3 21h18M5 21V8l7-5 7 5v13M9 21v-6h6v6',
  Budgeting: 'M12 1v22M17 5H9.5a3.5 3.5 0 000 7h5a3.5 3.5 0 010 7H6',
  'Progress Tracking': 'M3 12h4l3-9 4 18 3-9h4',
  'Quality Management': 'M9 12l2 2 4-4M21 12a9 9 0 11-18 0 9 9 0 0118 0z',
  'Procurement Management': 'M6 2L3 6v14a2 2 0 002 2h14a2 2 0 002-2V6l-3-4zM3 6h18M16 10a4 4 0 01-8 0',
  'Production Management': 'M14 2H6a2 2 0 00-2 2v16a2 2 0 002 2h12a2 2 0 002-2V8zM14 2v6h6M16 13H8M16 17H8M10 9H8',
  'Labour Management': 'M17 21v-2a4 4 0 00-4-4H5a4 4 0 00-4 4v2M9 11a4 4 0 100-8 4 4 0 000 8zM23 21v-2a4 4 0 00-3-3.87M16 3.13a4 4 0 010 7.75',
  'Subcon Management': 'M16 21v-2a4 4 0 00-4-4H5a4 4 0 00-4 4v2M8.5 11a4 4 0 100-8 4 4 0 000 8zM20 8v6M23 11h-6',
  'Asset & Equipment': 'M14.7 6.3a1 1 0 000 1.4l1.6 1.6a1 1 0 001.4 0l3.77-3.77a6 6 0 01-7.94 7.94l-6.91 6.91a2.12 2.12 0 01-3-3l6.91-6.91a6 6 0 017.94-7.94l-3.76 3.76z',
  'Material Management': 'M21 16V8a2 2 0 00-1-1.73l-7-4a2 2 0 00-2 0l-7 4A2 2 0 003 8v8a2 2 0 001 1.73l7 4a2 2 0 002 0l7-4A2 2 0 0021 16zM3.27 6.96L12 12.01l8.73-5.05M12 22.08V12',
  'Project P&L': 'M3 3v18h18M7 14l4-4 4 4 6-6',
  'Vendor Billing': 'M14 2H6a2 2 0 00-2 2v16a2 2 0 002 2h12a2 2 0 002-2V8zM14 2v6h6M16 13H8M16 17H8',
  'Client Invoicing': 'M21 4H3v16h18zM3 10h18',
  'Reports & Analytics': 'M18 20V10M12 20V4M6 20v-6',
  'Residential Interiors': 'M3 9l9-7 9 7v11a2 2 0 01-2 2H5a2 2 0 01-2-2z',
  'Commercial Fit-outs': 'M3 21V8l9-5 9 5v13M9 21V12h6v9',
  'Modular Kitchen & Wardrobe': 'M3 3h7v7H3zM14 3h7v7h-7zM14 14h7v7h-7zM3 14h7v7H3z',
  'Turnkey Design-Build': 'M14.7 6.3a1 1 0 000 1.4l1.6 1.6a1 1 0 001.4 0l3.77-3.77a6 6 0 01-7.94 7.94l-6.91 6.91a2.12 2.12 0 01-3-3l6.91-6.91a6 6 0 017.94-7.94l-3.76 3.76z',
  'Hospitality & Retail': 'M2 22h20M4 22V10l8-6 8 6v12M9 22v-6h6v6',
  About: 'M21 12a9 9 0 11-18 0 9 9 0 0118 0zM12 16v-4M12 8h.01',
  'Case Studies': 'M14 2H6a2 2 0 00-2 2v16a2 2 0 002 2h12a2 2 0 002-2V8zM14 2v6h6',
  "What's New": 'M11 3l-1 4h4l-1 4M5 21l1-4M19 21l-1-4M3 7l9 14 9-14',
  'Feature Comparisons': 'M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2',
  'Interior Calculators': 'M4 2h16a2 2 0 012 2v16a2 2 0 01-2 2H4a2 2 0 01-2-2V4a2 2 0 012-2zM8 6h8M8 10h2M12 10h2M16 10h.01M8 14h.01M12 14h.01M16 14h.01M8 18h.01M12 18h.01M16 18h.01',
  'Interior Glossary': 'M4 19.5A2.5 2.5 0 016.5 17H20M6.5 2H20v20H6.5A2.5 2.5 0 014 19.5v-15A2.5 2.5 0 016.5 2z',
  'ARC Pro': 'M3 21V8l9-5 9 5v13M9 21V12h6v9',
  'MES Pro': 'M14 2H6a2 2 0 00-2 2v16a2 2 0 002 2h12a2 2 0 002-2V8zM14 2v6h6M16 13H8M16 17H8M10 9H8',
};

// Map of menu sub-item label -> URL path
export const SUB_LINKS = {
  // Features
  Planning: '/features/planning',
  'Sales Management': '/features/sales-management',
  'Design Management': '/features/design-management',
  Budgeting: '/features/budgeting',
  'Progress Tracking': '/features/progress-tracking',
  'Quality Management': '/features/quality-management',
  'Procurement Management': '/features/procurement-management',
  'Production Management': '/features/production-management',
  'Labour Management': '/features/labour-management',
  'Subcon Management': '/features/subcon-management',
  'Asset & Equipment': '/features/asset-equipment',
  'Material Management': '/features/material-management',
  'Project P&L': '/features/project-pl',
  'Vendor Billing': '/features/vendor-billing',
  'Client Invoicing': '/features/client-invoicing',
  'Reports & Analytics': '/features/reports-analytics',
  // Solutions
  'Residential Interiors': '/solutions/residential-interiors',
  'Commercial Fit-outs': '/solutions/commercial-fit-outs',
  'Modular Kitchen & Wardrobe': '/solutions/modular-kitchen-wardrobe',
  'Turnkey Design-Build': '/solutions/turnkey-design-build',
  'Hospitality & Retail': '/solutions/hospitality-retail',
  // Resources
  About: '/resources/about',
  'Case Studies': '/resources/case-studies',
  "What's New": '/resources/whats-new',
  'Feature Comparisons': '/resources/feature-comparisons',
  'Interior Calculators': '/resources/interior-calculators',
  'Interior Glossary': '/resources/interior-glossary',
  // Products
  'ARC Pro': '/products/arc-pro',
  'MES Pro': '/products/mes-pro',
};

export const navMenu = [
  {
    label: 'Features',
    children: [
      { title: 'Pre-Construction', items: ['Planning', 'Sales Management', 'Design Management', 'Budgeting'] },
      { title: 'Project Execution', items: ['Progress Tracking', 'Quality Management', 'Procurement Management', 'Production Management'] },
      { title: 'Resource Management', items: ['Labour Management', 'Subcon Management', 'Asset & Equipment', 'Material Management'] },
      { title: 'Finance & Controls', items: ['Project P&L', 'Vendor Billing', 'Client Invoicing', 'Reports & Analytics'] },
    ],
  },
  {
    label: 'Solutions',
    children: [
      { title: 'Products', items: ['ARC Pro', 'MES Pro'] },
    ],
  },
];
