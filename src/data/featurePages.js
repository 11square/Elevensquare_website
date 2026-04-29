// Slug -> page content map for header dropdown items.
// Content cloned from onsiteteams.com feature pages and adapted for
// ElevenSquare interior-design context.
//
// Schema:
//   eyebrow:   short label shown above the hero h1
//   category:  "Feature" | "Solution" | "Resource" (shown in hero meta)
//   title:     hero h1
//   sub:       hero subhead
//   capabilities: 4 cards [{ t, d }]
//   benefits:     3 cards [{ t, d }]
//   faqs:         3 entries [{ q, a }]

export const featurePages = {
  // ====================== FEATURES ======================
  'planning': {
    eyebrow: 'Planning',
    category: 'Feature',
    title: 'Master project timelines and coordinate every trade with precision planning',
    sub: 'Transform scattered schedules into live, coordinated project timelines. Track dependencies, spot delays early, and keep every team aligned from planning through handover.',
    capabilities: [
      { t: 'Activity scheduling', d: 'Build BOQ-linked schedules with predecessor-successor dependencies mapped before execution begins.' },
      { t: 'Live progress capture', d: 'Site teams update completion percentages and flag delays from mobile in real time.' },
      { t: 'Automatic delay detection', d: 'System alerts when activities fall behind the scheduled pace before milestones are missed.' },
      { t: 'Cross-project visibility', d: 'View planned vs actual completion across all active interior projects simultaneously.' },
    ],
    benefits: [
      { t: 'Delays caught early', d: 'Identify schedule risks while corrective action is still practical, not after milestones pass.' },
      { t: 'Coordinated execution', d: 'Dependency mapping prevents idle crews and sequencing conflicts on site.' },
      { t: 'Predictable handovers', d: 'Management makes decisions from verified data, not weekly summaries from calls.' },
    ],
    faqs: [
      { q: 'How does the system prevent delays from becoming project killers?', a: 'Continuous comparison of actual progress against planned rates triggers alerts before float is consumed, allowing intervention while recovery options exist.' },
      { q: 'Can dependencies be managed across multiple concurrent projects?', a: 'Yes — the system tracks activity relationships across all active projects and calculates cascading impact on downstream activities when delays develop.' },
      { q: 'How quickly do schedule changes reach site teams?', a: 'Changes sync immediately to the mobile app, ensuring all teams work from the current approved schedule rather than outdated versions.' },
    ],
  },

  'sales-management': {
    eyebrow: 'Sales Management',
    category: 'Feature',
    title: 'Convert more leads into profitable interior projects with structured quotation management',
    sub: 'Stop losing opportunities to scattered conversations and guessed rates. Manage leads through a pipeline, generate accurate BOQ-linked quotations with margin visibility, and convert deals into projects.',
    capabilities: [
      { t: 'Unified lead pipeline', d: 'Capture every enquiry from all sources in one system with automated follow-up reminders.' },
      { t: 'BOQ-linked quotes', d: 'Generate quotations with built-in margin analysis using verified rate libraries.' },
      { t: 'Automatic follow-ups', d: 'Systematic reminders ensure serious opportunities never go cold between touchpoints.' },
      { t: 'Direct lead conversion', d: 'Confirmed deals convert to active projects carrying agreed scope and rates with zero re-entry.' },
    ],
    benefits: [
      { t: 'Higher closing rates', d: 'Structured follow-up ensures no lead disappears, increasing conversion from qualified opportunities.' },
      { t: 'Protected profitability', d: 'Every quotation shows cost breakdown and margin before submission, eliminating margin erosion.' },
      { t: 'Faster execution', d: 'Projects launch with complete, verified scope and rates already in the system, eliminating handover delays.' },
    ],
    faqs: [
      { q: 'How does the system prevent margin loss on quotations?', a: 'Sales teams build quotes from a maintained rate library with current market costs, showing profit margin before the quote is sent.' },
      { q: 'What happens when a lead is confirmed?', a: 'The agreed BOQ, scope details, and rates convert directly into an active project accessible to site and office teams.' },
      { q: 'Can quotation versions be compared?', a: 'Yes — every revision is saved with dates and changes recorded, allowing teams to review versions before sending the final quote.' },
    ],
  },

  'design-management': {
    eyebrow: 'Design Management',
    category: 'Feature',
    title: 'Keep every team working from the latest approved design with centralized drawing control',
    sub: 'Eliminate rework from outdated drawings and design coordination gaps. Maintain one approved version per drawing, track approvals digitally, and route site queries directly to designers.',
    capabilities: [
      { t: 'Centralized repository', d: 'All drawings tagged by discipline, version, and status in one organized workspace.' },
      { t: 'Automatic version control', d: 'Previous versions lock automatically when revised drawings are uploaded, preventing outdated access.' },
      { t: 'Digital approvals', d: 'Approval workflows track submitter, approver, timestamps, and decision rationale for every revision.' },
      { t: 'Pin-based queries', d: 'Site teams mark exact drawing locations and route clarification requests directly to responsible designers.' },
    ],
    benefits: [
      { t: 'Rework eliminated', d: 'Every team accesses current approved versions automatically, preventing work from outdated drawings.' },
      { t: 'Faster approvals', d: 'Digital workflows eliminate email chasing; all stakeholders see submission status and approve from one system.' },
      { t: 'Coordination simplified', d: 'Designers and site teams work from the same drawing data simultaneously, resolving conflicts before execution.' },
    ],
    faqs: [
      { q: 'How does version control prevent site teams from using old drawings?', a: 'When a revised drawing is uploaded, the system automatically locks earlier versions and presents only the current version to site users.' },
      { q: 'What are pin-based queries?', a: 'Site engineers tap a drawing location, add a note and photo, and submit a clarification request that routes instantly to the responsible designer.' },
      { q: 'Can multiple disciplines be managed simultaneously?', a: 'Yes — architectural, structural, MEP, and finish drawings sit in one organized workspace with role-based access per discipline.' },
    ],
  },

  'budgeting': {
    eyebrow: 'Budgeting',
    category: 'Feature',
    title: 'Protect project margins with real-time budget tracking connected to actual site spending',
    sub: 'Build accurate budgets from BOQs, capture actuals automatically as work happens, and compare spending against progress — not just time. Spot cost overruns while correction is still possible.',
    capabilities: [
      { t: 'BOQ-linked budgets', d: 'Project budgets structured by cost category, with every line item linked to BOQ quantities and rates.' },
      { t: 'Automatic cost capture', d: 'Purchase orders, material issues, labour attendance, and vendor bills flow into the budget automatically.' },
      { t: 'Progress-based variance', d: 'Compare budget vs actual based on work completed, not time elapsed, for an accurate financial position.' },
      { t: 'Real-time alerts', d: 'Automated notifications flag cost heads exceeding budget thresholds at task level.' },
    ],
    benefits: [
      { t: 'Early intervention', d: 'Identify overruns while management can still take corrective action, not after margins are eroded.' },
      { t: 'Accurate financial picture', d: 'Progress-based comparison reveals true project health, eliminating misleading time-based analysis.' },
      { t: 'Unplanned spend control', d: 'Every cost decision is visible against remaining budget allocation before commitment.' },
    ],
    faqs: [
      { q: 'How does progress-based comparison differ from time-based tracking?', a: 'Progress-based compares spending against work completed; time-based compares against calendar time. A project 60% spent at 40% complete is over budget in progress-based terms.' },
      { q: 'When do actual costs appear in the budget?', a: 'Immediately — purchase orders, material issues, payroll, and bills post automatically as they are recorded elsewhere in the system.' },
      { q: 'Can budget revisions be tracked separately from the original plan?', a: 'Yes — revisions are saved as separate versions, preserving the baseline for variance analysis against both baseline and current approved budget.' },
    ],
  },

  'progress-tracking': {
    eyebrow: 'Progress Tracking',
    category: 'Feature',
    title: 'Stop managing from outdated reports — track verified daily progress and spot delays while recovery is possible',
    sub: 'Capture work completed daily from site with geo-tagged photos and executed quantities. Compare planned vs actual completion in real time across all active projects.',
    capabilities: [
      { t: 'Daily progress records', d: 'Site teams submit activity-wise quantities, manpower deployed, and remarks from mobile each day.' },
      { t: 'Geo-tagged photos', d: 'Every photo embeds GPS coordinates and timestamp, creating verifiable proof of work location and date.' },
      { t: 'Planned vs actual dashboard', d: 'Live comparison shows completion percentage per activity updated as field entries arrive.' },
      { t: 'Multi-site visibility', d: 'View progress across all active projects simultaneously without requesting individual site reports.' },
    ],
    benefits: [
      { t: 'Delays detected early', d: 'Management sees activity falling behind as soon as daily data arrives, while recovery options exist.' },
      { t: 'Billing disputes reduced', d: 'Every invoice line links to verified executed quantities, making approval straightforward and disputes rare.' },
      { t: 'Recovery possible', d: 'Early visibility of developing delays allows resource reallocation before milestones are missed.' },
    ],
    faqs: [
      { q: 'How accurate is daily progress data compared to weekly reports?', a: 'Daily data is current within 24 hours of work completion; weekly reports represent conditions from several days earlier when reviewed.' },
      { q: 'Can site teams submit progress without internet connectivity?', a: 'Yes — entries save locally and sync automatically when connectivity is restored, with timestamps reflecting actual entry time.' },
      { q: 'How does geo-tagged photo evidence help with billing?', a: 'Photos linked to specific activities with GPS proof and timestamps allow clients to independently verify work completion before approving invoices.' },
    ],
  },

  'quality-management': {
    eyebrow: 'Quality Management',
    category: 'Feature',
    title: 'Ensure quality standards are met during execution, not discovered during handover',
    sub: 'Deploy discipline-specific inspection checklists, capture photo-backed findings at the point of inspection, and escalate deviations immediately. Build a complete audit trail from identification through resolution.',
    capabilities: [
      { t: 'Digital checklists', d: 'Discipline-specific inspection checklists configured per project requirements, assigned to activities.' },
      { t: 'Photo-backed records', d: 'Inspection findings include photographs, timestamps, and site engineer identity, creating evidence-backed records.' },
      { t: 'Automatic escalation', d: 'Deviations flag instantly to relevant supervisors per configured severity and role rules.' },
      { t: 'Audit trail tracking', d: 'Complete record from deviation identification through assignment to resolution and verification.' },
    ],
    benefits: [
      { t: 'Rework prevented', d: 'Quality issues caught during execution before subsequent work covers them, eliminating expensive demolition.' },
      { t: 'Faster handover', d: 'Systematic inspections throughout eliminate surprise defects during client walkthrough and acceptance.' },
      { t: 'Disputes resolved', d: 'A complete photo-backed audit trail with timestamped records supports any quality-related client conversations.' },
    ],
    faqs: [
      { q: 'How do photo-backed records prevent rework disputes?', a: 'Every inspection entry includes photos timestamped at point of inspection with GPS location and engineer identity, creating evidence no one can dispute.' },
      { q: 'What happens when a deviation is detected?', a: 'The system immediately alerts the configured escalation contact with deviation details, photo, and location; the issue carries full status through resolution.' },
      { q: 'Can quality performance be analyzed across projects?', a: 'Yes — analytics track defect patterns, contractor compliance rates, and recurring checklist failures, enabling targeted corrective action.' },
    ],
  },

  'procurement-management': {
    eyebrow: 'Procurement Management',
    category: 'Feature',
    title: 'Control procurement from request through verified delivery to eliminate overbilling',
    sub: 'Structure every purchase through RFQ, compare vendor quotations, approve purchase orders against budget, and verify deliveries against orders before payment. Three-way matching catches discrepancies at source.',
    capabilities: [
      { t: 'RFQ management', d: 'Convert material requests into structured RFQs, collect and compare vendor quotations side by side.' },
      { t: 'Budget-linked POs', d: 'Purchase orders link to project budgets and BOQ line items with commitment tracking.' },
      { t: 'Three-way matching', d: 'Automatically compare purchase order, goods receipt, and vendor invoice before approval.' },
      { t: 'Delivery verification', d: 'Digital GRNs recorded at point of delivery capture quantity, condition, and photos.' },
    ],
    benefits: [
      { t: 'Overbilling prevented', d: 'Quantity inflation, rate creep, and duplicate invoices flagged automatically before payment.' },
      { t: 'Budget control', d: 'Every purchase linked to budget with committed cost visible before approval.' },
      { t: 'Vendor discipline', d: 'Structured comparison and verification processes incentivize accurate billing from repeat vendors.' },
    ],
    faqs: [
      { q: 'How does three-way matching catch overbilling?', a: 'The system compares purchase order rate and quantity against goods receipt note and vendor invoice simultaneously, flagging any discrepancy.' },
      { q: "What happens if delivery quantities don't match the purchase order?", a: 'The discrepancy is flagged before vendor bill approval; the vendor is contacted for correction or the bill is adjusted to match verified receipt.' },
      { q: 'Can vendor performance be tracked across multiple projects?', a: 'Yes — vendor history shows delivery accuracy, on-time fulfillment, rate consistency, and billing accuracy to inform future selection decisions.' },
    ],
  },

  'production-management': {
    eyebrow: 'Production Management',
    category: 'Feature',
    title: 'Control on-site material production with approved mix definitions and real-time consumption tracking',
    sub: 'Define approved material mixes before production begins, record each batch with actual inputs and outputs, compare consumption against approved proportions, and update inventory and budget automatically.',
    capabilities: [
      { t: 'Mix library', d: 'Approved material mix definitions with exact proportions, tolerance ranges, and approval status for every mix type.' },
      { t: 'Batch recording', d: 'Site teams record actual inputs and output quantities at production time with automatic variance calculation.' },
      { t: 'Automatic inventory', d: 'Material consumption deducted from inventory and production cost posted to project budget on batch recording.' },
      { t: 'Wastage detection', d: 'Real-time flagging of batches consuming material beyond approved proportions before the next batch begins.' },
    ],
    benefits: [
      { t: 'Consistent quality', d: 'Approved mix enforcement eliminates batch-to-batch variation and quality inconsistency from informal proportioning.' },
      { t: 'Material savings', d: 'Wastage patterns surface immediately, allowing corrective action before over-consumption compounds.' },
      { t: 'Accurate costing', d: 'Production cost links to project budget in real time instead of weeks later at month-end reconciliation.' },
    ],
    faqs: [
      { q: 'How are production deviations detected in real time?', a: 'As batch data is entered, the system calculates planned consumption from the mix definition and compares against actual, flagging deviations immediately.' },
      { q: 'When does inventory update after a batch is recorded?', a: 'Immediately — consumed materials are deducted from site inventory and production cost is added to the project budget without any separate entry.' },
      { q: 'Can production be tracked across multiple sites?', a: 'Yes — a consolidated dashboard shows production output rates, consumption positions, and stock levels across all active production points.' },
    ],
  },

  'labour-management': {
    eyebrow: 'Labour Management',
    category: 'Feature',
    title: 'Replace manual attendance registers with verified GPS check-ins and automated payroll from site records',
    sub: 'Capture geo-tagged, face-verified attendance at check-in, track productivity against site activities, manage multiple labour contractors, and calculate wages automatically without manual reconciliation.',
    capabilities: [
      { t: 'GPS and face verification', d: 'Workers check in with location verification and face recognition, creating tamper-proof attendance records.' },
      { t: 'Activity-linked tracking', d: 'Each worker assigned to daily activities with output recorded, converting headcount into productivity data.' },
      { t: 'Contractor management', d: 'Separate ledger per labour contractor with verified attendance and payment history across billing cycles.' },
      { t: 'Automatic payroll', d: 'Wages calculate from verified attendance with configured rates, overtime rules, and advance deductions applied.' },
    ],
    benefits: [
      { t: 'Ghost workers eliminated', d: 'GPS and biometric verification prevent attendance fraud; phantom workers cannot be billed as present.' },
      { t: 'Payroll disputes resolved', d: 'Contractor bills validated against independently recorded check-in data; disputes end when verified attendance shows discrepancies.' },
      { t: 'Productivity measurable', d: 'Activity linkage reveals output per worker-day per task, enabling accurate future budgeting and resource planning.' },
    ],
    faqs: [
      { q: 'How does face recognition prevent proxy attendance?', a: 'The system matches the real-time image captured at check-in against the enrolled face photo; one worker cannot check in for another.' },
      { q: 'What happens when contractor attendance claims differ from verified records?', a: 'Discrepancies are flagged before payment approval; the contractor is contacted for explanation or the bill is adjusted to verified attendance.' },
      { q: 'How does activity linkage improve future estimates?', a: 'Historical productivity data shows output per worker-day per activity type, providing verified benchmarks for the next project.' },
    ],
  },

  'subcon-management': {
    eyebrow: 'Subcontractor Management',
    category: 'Feature',
    title: 'Control subcontractor scope, execution, and billing with digital work orders and verified progress',
    sub: 'Create BOQ-linked work orders defining scope and rates, track execution against milestones, generate bills from verified progress, and manage retention automatically.',
    capabilities: [
      { t: 'Digital work orders', d: 'Scope-based work orders linked to BOQ items, agreed quantities, rates, and budget allocations.' },
      { t: 'Progress tracking', d: 'Daily or milestone-based execution recording against assigned quantities with photo documentation.' },
      { t: 'Automatic billing', d: 'Running bills generated from verified progress with retention applied per contract terms automatically.' },
      { t: 'Approval workflows', d: 'Multi-level bill approvals based on value thresholds, with audit trail showing all approvers and decisions.' },
    ],
    benefits: [
      { t: 'Overbilling prevented', d: 'Bills approved only against verified executed quantities, eliminating payment for claimed but unverified work completion.' },
      { t: 'Disputes reduced', d: 'A complete audit trail from work order through progress verification to payment resolution supports any disagreements.' },
      { t: 'Retention recovered', d: 'Automatic deduction and tracking ensures retention balances are accurate and release happens per contractual schedule.' },
    ],
    faqs: [
      { q: 'How is subcontractor progress verified before bill approval?', a: 'Site teams record executed quantities against work order line items daily; bills are generated from these verified records, not claims.' },
      { q: 'What happens to retention deductions?', a: 'Retention is calculated automatically on each bill, tracked by subcontractor and project, and released per contractual milestones.' },
      { q: 'Can subcontractor performance be analyzed across multiple projects?', a: 'Yes — analytics track on-time completion rates, quality compliance, billing accuracy, and milestone adherence to evaluate reliability.' },
    ],
  },

  'asset-equipment': {
    eyebrow: 'Asset & Equipment',
    category: 'Feature',
    title: 'Track equipment deployment, usage, and hire billing across all active sites from one dashboard',
    sub: 'Allocate owned and hired equipment to projects, log daily operating hours and fuel consumption, schedule maintenance by hours not calendar, and verify hired equipment bills against recorded usage.',
    capabilities: [
      { t: 'Real-time allocation', d: 'View current deployment status and availability of every equipment piece across all active sites.' },
      { t: 'Usage tracking', d: 'Daily operating hours and fuel consumption logged at site, automatically flagging consumption anomalies.' },
      { t: 'Maintenance scheduling', d: 'Service intervals based on operating hours rather than calendar dates, triggered automatically as hours accumulate.' },
      { t: 'Hire bill verification', d: 'Billed usage period compared against recorded site deployment and operating hours before approval.' },
    ],
    benefits: [
      { t: 'Owned equipment optimized', d: 'Idle asset visibility on one dashboard enables redeployment to active projects before external hire is committed.' },
      { t: 'Hire overbilling stopped', d: 'Invoice hours compared against independently recorded site usage; billing only for verified deployment days.' },
      { t: 'Maintenance optimized', d: 'Hours-based service scheduling prevents premature or overdue maintenance; equipment reliability improves and downtime reduces.' },
    ],
    faqs: [
      { q: 'How does the system identify idle equipment?', a: 'The dashboard flags equipment with zero or minimal operating hours over a defined period while still allocated to a project.' },
      { q: "What happens when hired equipment bill hours don't match site records?", a: 'The discrepancy is flagged before payment; the vendor is contacted for correction or the bill is adjusted to match verified site usage.' },
      { q: 'Can fuel consumption anomalies indicate mechanical problems?', a: 'Yes — the system calculates fuel per operating hour and flags entries deviating from baseline, indicating either mechanical issues or fuel pilferage.' },
    ],
  },

  'material-management': {
    eyebrow: 'Material Management',
    category: 'Feature',
    title: 'Control material procurement, inventory, and consumption with real-time visibility across all sites',
    sub: 'Raise budget-linked material requests, manage approvals, track deliveries against orders, and record consumption. Reduce wastage and prevent duplicate orders with live inventory visibility.',
    capabilities: [
      { t: 'Budget-linked requests', d: 'Material indents tied to project budgets with structured approval workflows before procurement begins.' },
      { t: 'PO generation', d: 'Approved requests convert to purchase orders automatically with budget linkage and commitment tracking.' },
      { t: 'Delivery matching', d: 'Digital GRNs at receipt compared against purchase orders to flag quantity mismatches automatically.' },
      { t: 'Consumption tracking', d: 'Material issues recorded from inventory reduce stock balances and update project costs in real time.' },
    ],
    benefits: [
      { t: 'Duplicate orders eliminated', d: 'Live inventory across all sites enables redeployment of excess stock before duplicate procurement is placed.' },
      { t: 'Wastage reduced', d: 'Consumption patterns visible during execution; high usage identified early while corrective action is practical.' },
      { t: 'Overbilling prevented', d: 'Delivery verification ensures payment only for quantities actually received in acceptable condition.' },
    ],
    faqs: [
      { q: 'How does live inventory visibility prevent wastage?', a: 'Consumption appears immediately in the inventory system as material is issued; patterns of high or unusual consumption surface during execution.' },
      { q: "What happens when delivered quantity doesn't match the purchase order?", a: 'The discrepancy is flagged at the delivery point; payment is held until the vendor corrects or the bill is adjusted to match actual receipt.' },
      { q: 'Can material be transferred between sites within the system?', a: 'Yes — transfers recorded in the system update inventory positions at both sending and receiving sites in real time.' },
    ],
  },

  'project-pl': {
    eyebrow: 'Project P&L',
    category: 'Feature',
    title: 'Track project profitability in real time with live P&L visibility across every active project',
    sub: 'Monitor budget vs actual spending, revenue against executed work, and project margins updated continuously as site data flows in. Identify overruns and margin erosion before final account.',
    capabilities: [
      { t: 'Live P&L dashboards', d: 'Project-level profit and loss updated continuously from procurement, labour, billing, and subcontractor data.' },
      { t: 'Revenue tracking', d: 'Billed amounts, collected payments, and outstanding receivables visible per project in real time.' },
      { t: 'Cost-per-unit metrics', d: 'Actual cost per unit of work compared against budgeted rates at task level to identify productivity gaps.' },
      { t: 'Margin analysis', d: 'Gross margin, net margin, and margin trends visible during execution to enable corrective action.' },
    ],
    benefits: [
      { t: 'Margin protection', d: 'Early visibility of margin erosion allows intervention while the project is still executable, not just after completion.' },
      { t: 'Corrective action enabled', d: 'Identifying which cost heads and activities are driving overruns allows targeted response rather than across-the-board cuts.' },
      { t: 'Portfolio perspective', d: 'Multi-project P&L reveals which project types and geographies deliver strongest returns for future strategy.' },
    ],
    faqs: [
      { q: 'How often does the P&L update?', a: 'Continuously — purchase orders, bills, labour, and invoices post immediately to the relevant cost categories as transactions are recorded.' },
      { q: 'Can margin be tracked at individual activity or cost head level?', a: 'Yes — drill-down visibility shows margin at project, activity, and cost category levels to identify which specific areas are underperforming.' },
      { q: 'How are unrealized costs (committed but not invoiced) handled in P&L?', a: 'Committed costs from open purchase orders are shown separately from invoiced costs, giving true exposure picture not just invoiced position.' },
    ],
  },

  'vendor-billing': {
    eyebrow: 'Vendor Billing',
    category: 'Feature',
    title: 'Verify every vendor invoice against delivery records and usage before payment approval',
    sub: 'Material bills matched to purchase orders and goods receipts. Subcontractor bills validated against verified executed quantities. Equipment bills checked against recorded usage hours.',
    capabilities: [
      { t: 'Three-way matching', d: 'Material invoices compared against PO and GRN automatically before any approval begins.' },
      { t: 'Progress validation', d: 'Subcontractor bills linked to work orders; claims compared against recorded execution for discrepancies.' },
      { t: 'Usage verification', d: 'Hired equipment bills matched against site-recorded deployment and operating hours before payment.' },
      { t: 'Multi-level approvals', d: 'Bills route through configured approval hierarchies with budget position visible at each stage.' },
    ],
    benefits: [
      { t: 'Overbilling prevented', d: 'Quantity inflation, rate creep, and billing for undelivered work flagged automatically before payment.' },
      { t: 'Duplicate payments stopped', d: 'The system identifies previously processed invoices, preventing duplicate billing across billing cycles.' },
      { t: 'Vendor accountability', d: 'A structured verification process incentivizes accurate billing; vendors know discrepancies are caught systematically.' },
    ],
    faqs: [
      { q: 'How are material bills verified?', a: 'The system compares invoice quantities and rates against the original PO and GRN; discrepancies are flagged before approval.' },
      { q: 'What happens to bills that fail verification?', a: 'Bills flagged for discrepancies are held in review; the vendor is contacted for correction before payment is processed.' },
      { q: 'Can vendor performance be tracked over time?', a: 'Yes — analytics show delivery accuracy, billing accuracy, on-time fulfillment, and payment cycle data per vendor.' },
    ],
  },

  'client-invoicing': {
    eyebrow: 'Client Invoicing',
    category: 'Feature',
    title: 'Generate client invoices directly from verified progress with zero manual calculations or disputes',
    sub: 'RA bills created automatically from BOQ line items and recorded executed quantities. Internal approvals catch errors before the client sees them. Collections tracked in real time across all active projects.',
    capabilities: [
      { t: 'BOQ-linked generation', d: 'Client invoices generated from BOQ items and verified executed quantities without manual assembly.' },
      { t: 'Internal approval workflow', d: 'Generated invoices route through project and finance approval before dispatch to catch errors early.' },
      { t: 'Retention tracking', d: 'Retention deductions applied automatically per contract terms with balance and release schedule tracked.' },
      { t: 'Collections dashboard', d: 'Outstanding receivables tracked by project and client with aging, payment status, and collection reminders.' },
    ],
    benefits: [
      { t: 'Billing disputes eliminated', d: 'Every invoice line traceable to verified executed quantities; disputes reduce dramatically when backed by site data.' },
      { t: 'Cash flow accelerated', d: 'Invoices generated from verified quantities rather than assembled manually; billing cycles shorten by days.' },
      { t: 'Collection disciplined', d: 'Overdue invoices flagged automatically; follow-up happens on schedule rather than when cash flow pressure triggers action.' },
    ],
    faqs: [
      { q: 'When are invoices ready after work completion?', a: 'As soon as site teams record executed quantities; invoices can be generated within hours rather than days of work completion.' },
      { q: 'How does internal approval prevent client billing disputes?', a: 'Project managers verify quantities against their understanding of site progress; finance checks rates and tax before the client sees the invoice.' },
      { q: 'What happens to variation billing?', a: 'Variations are tracked separately and can be invoiced on separate bills, preventing variation disputes from holding up main contract payments.' },
    ],
  },

  'reports-analytics': {
    eyebrow: 'Reports & Analytics',
    category: 'Feature',
    title: 'Get 100+ reports and dashboards from live data without manual compilation or month-end delays',
    sub: 'Monitor project health, costs, progress, and productivity with real-time dashboards. Export formatted reports instantly. Spot trends and leakage early with KPI analytics across all projects.',
    capabilities: [
      { t: '100+ ready-made reports', d: 'Material usage, labour, billing, progress, budgets, profit — all available without custom development.' },
      { t: 'Live dashboards', d: 'Real-time KPIs for financial control, progress tracking, and operational efficiency updated as transactions occur.' },
      { t: 'Custom filters', d: 'Drill down by project, date, team, vendor, or cost head; slice data any way needed for analysis.' },
      { t: 'One-click export', d: 'Generate PDF or Excel reports instantly for management meetings, client sharing, or audit trails.' },
    ],
    benefits: [
      { t: 'Early decision-making', d: 'Live data enables decisions based on current facts rather than week-old reports or guesses.' },
      { t: 'Leakage identified', d: 'Real-time cost vs budget analytics surface material wastage, labour productivity gaps, and overruns before they compound.' },
      { t: 'Time saved', d: 'Automated report generation eliminates the hours spent monthly compiling data from spreadsheets and WhatsApp.' },
    ],
    faqs: [
      { q: 'How current is the data in dashboards?', a: 'Dashboard KPIs update in real time as transactions are recorded; no batch processing delay or manual refresh needed.' },
      { q: 'Can custom reports be created beyond the 100 provided?', a: 'Yes — filters allow infinite slicing of data; if a specific view is needed regularly, it can be saved and shared.' },
      { q: 'How are reports shared with clients or external stakeholders?', a: 'Reports can be generated as PDF or Excel and shared directly; all data reflects verified source records from the system.' },
    ],
  },

  // ====================== SOLUTIONS ======================
  'residential-interiors': {
    eyebrow: 'Residential Interiors',
    category: 'Solution',
    title: 'End-to-end platform for managing residential interior projects from design through client handover',
    sub: 'Coordinate design phases, track materials and labour from procurement through execution, verify quality during finishing, and manage client invoicing based on verified progress completion.',
    capabilities: [
      { t: 'Design coordination', d: 'Centralized drawing management with approval workflows; site teams always on the latest approved designs.' },
      { t: 'Material procurement', d: 'Budget-linked material requests, vendor comparison, delivery verification, and consumption tracking.' },
      { t: 'Labour management', d: 'Verified attendance tracking, productivity measurement per trade, and automated payroll calculation.' },
      { t: 'Quality assurance', d: 'Discipline-specific checklists, photo-backed inspections, and deviation tracking through resolution.' },
    ],
    benefits: [
      { t: 'Margin protected', d: 'Real-time cost tracking prevents material waste, labour overbilling, and vendor cost leakage.' },
      { t: 'Quality guaranteed', d: 'Systematic inspections catch finish quality issues during execution before client handover.' },
      { t: 'Delivery reliable', d: 'Coordinated design-to-execution handover eliminates delays from coordination gaps.' },
    ],
    faqs: [
      { q: 'How does the platform handle multiple concurrent residential projects?', a: 'Each project has separate tracking for design, materials, labour, and costs; consolidated dashboards show all projects simultaneously.' },
      { q: 'Can the system manage projects with different interior designers?', a: 'Yes — design coordination and approval workflows support multiple designers; site teams access only current approved drawings.' },
      { q: 'How is client communication handled?', a: 'Progress updates backed by site photos, material delivery records, and labour tracking provide transparency clients trust.' },
    ],
  },

  'commercial-fit-outs': {
    eyebrow: 'Commercial Fit-Outs',
    category: 'Solution',
    title: 'Corporate office and retail fit-out management with multi-site coordination capability',
    sub: 'Manage multiple concurrent corporate fit-out projects across locations. Coordinate design approvals, track material and labour costs precisely, ensure finish quality standards, and bill clients from verified progress.',
    capabilities: [
      { t: 'Multi-site coordination', d: 'Manage design, execution, and billing across multiple corporate office or retail locations from one platform.' },
      { t: 'Specification compliance', d: 'Photo-backed quality inspections verify that corporate brand standards and finishes meet specification across locations.' },
      { t: 'Budget control', d: 'Real-time cost tracking ensures each location stays within budget allocation despite location-specific variations.' },
      { t: 'Schedule discipline', d: 'A coordinated timeline across locations prevents one location delay from disrupting others.' },
    ],
    benefits: [
      { t: 'Consistency achieved', d: 'Photo documentation and checklists ensure corporate design standards met identically across all fit-out locations.' },
      { t: 'Budget adherence', d: 'Real-time cost visibility per location prevents budget overruns despite individual project variations.' },
      { t: 'Rollout speed', d: 'Standardized processes and documented specifications accelerate deployment of identical fit-outs across new locations.' },
    ],
    faqs: [
      { q: 'How does the platform handle corporate design standards across locations?', a: 'Master specifications documented in the system; site teams follow checklists ensuring consistent execution; photos verify compliance.' },
      { q: 'Can budgets be set differently for each location?', a: 'Yes — each location has separate budget allocation; the consolidated view shows total and per-location spending against plan.' },
      { q: 'How are rollout timelines coordinated across multiple locations?', a: 'A master schedule with dependencies ensures locations execute in sequence or parallel as planned; delays at one location surface immediately.' },
    ],
  },

  'modular-kitchen-wardrobe': {
    eyebrow: 'Modular Kitchen & Wardrobe',
    category: 'Solution',
    title: 'Manage modular kitchen and wardrobe manufacturing, installation, and client billing in one system',
    sub: 'Coordinate custom design, control production material consumption against standard recipes, track installation quality, and verify billing against delivered and installed units.',
    capabilities: [
      { t: 'Design documentation', d: 'Custom modular designs documented with specifications per unit; site teams execute from verified drawings.' },
      { t: 'Production tracking', d: 'Material consumption logged per unit, compared against standard recipes, and linked to project cost.' },
      { t: 'Installation quality', d: 'Photo-backed checklists verify each unit installed correctly; deviations flagged for correction before client handover.' },
      { t: 'Client invoicing', d: 'Bills generated from verified installation completion; payment ties to delivered and installed unit count.' },
    ],
    benefits: [
      { t: 'Production efficiency', d: 'Production-level material tracking prevents wastage; recipes followed consistently across all units.' },
      { t: 'Quality consistency', d: 'Installation checklists ensure every unit meets standard before delivery; customer complaints reduce dramatically.' },
      { t: 'Billing accuracy', d: 'Invoices match actual units delivered and installed; no billing disputes from incomplete or defective units.' },
    ],
    faqs: [
      { q: 'How does the system handle custom designs per client?', a: 'Each design is documented as a master with specifications; production records track actual units made to each specification.' },
      { q: 'What happens if installation quality fails inspection?', a: 'Checklist deviations are flagged; the unit is not marked complete until quality issues are corrected and re-inspected.' },
      { q: 'Can the system track warranty and service calls?', a: 'Yes — post-delivery service history is tracked; patterns identify manufacturing or installation problems for corrective action.' },
    ],
  },

  'turnkey-design-build': {
    eyebrow: 'Turnkey Design-Build',
    category: 'Solution',
    title: 'End-to-end turnkey design-build interior projects with single-entity accountability and integrated delivery',
    sub: 'Manage the complete project lifecycle from design through execution to handover. Coordinate vendor teams, track integrated budget and schedule, ensure quality standards, and bill from verified completion.',
    capabilities: [
      { t: 'Integrated planning', d: 'Design, procurement, installation, and fit-out sequenced as one coordinated project with critical path management.' },
      { t: 'Vendor coordination', d: 'Multiple vendor scopes tracked simultaneously; dependencies ensure smooth handoff between design phases and execution.' },
      { t: 'Single budget control', d: 'All costs — design, materials, labour, vendors — tracked against one project budget with unified reporting.' },
      { t: 'Quality from design to handover', d: 'Photo-backed inspections at every phase ensure design intent is delivered through installation and client handover.' },
    ],
    benefits: [
      { t: 'Single accountability', d: 'One organization owns all phases; vendor coordination issues eliminated when design-build is truly integrated.' },
      { t: 'Margin maximized', d: 'Integrated execution prevents cost surprises; design decisions reflected immediately in execution cost impact.' },
      { t: 'Timeline certainty', d: 'A coordinated schedule with managed dependencies makes delivery dates reliable and achievable.' },
    ],
    faqs: [
      { q: 'How are multiple vendor scopes coordinated?', a: 'Dependencies are documented in a master schedule; each vendor scope is sequenced against others; conflicts surface early.' },
      { q: 'What if design changes are requested during execution?', a: 'Changes are processed through a formal variation workflow; cost and schedule impact are calculated before approval and execution.' },
      { q: 'How is client satisfaction managed through handover?', a: 'Photo-backed quality verification throughout execution ensures design intent is delivered; comprehensive documentation supports smooth handover.' },
    ],
  },

  'hospitality-retail': {
    eyebrow: 'Hospitality & Retail',
    category: 'Solution',
    title: 'Hospitality and retail interiors: chain rollouts, multi-location consistency, and scaled delivery',
    sub: 'Manage hotel, restaurant, retail, and franchise interiors across multiple locations. Maintain brand standards identically across sites, coordinate design-to-opening timelines, and track project P&L per location.',
    capabilities: [
      { t: 'Brand standard enforcement', d: 'Master design specifications and photo-backed checklists ensure identical execution across all locations.' },
      { t: 'Multi-location scheduling', d: 'Staggered or parallel opening timelines coordinated; resource allocation optimized across locations.' },
      { t: 'Location-level P&L', d: 'Each location has separate budget, cost tracking, and profitability visibility while a consolidated dashboard shows portfolio.' },
      { t: 'Pre-opening verification', d: 'Systematic checklists verify every location is ready for opening; quality and brand compliance confirmed before doors open.' },
    ],
    benefits: [
      { t: 'Brand consistency', d: 'Standardized design documentation and quality checklists ensure customer experience is identical across locations.' },
      { t: 'Rollout acceleration', d: 'Proven processes documented from the first location enable faster execution of subsequent locations.' },
      { t: 'Profit optimization', d: 'Per-location P&L tracking identifies high-performing vs underperforming locations; margins improve through cost control.' },
    ],
    faqs: [
      { q: 'How are brand standards maintained across different locations?', a: 'Master design specifications are documented in the system; site teams follow checklists; photos verify compliance identically.' },
      { q: 'Can opening dates be staggered or coordinated?', a: 'Yes — the master schedule allows locations to execute simultaneously or sequentially; resource allocation is optimized per requirements.' },
      { q: 'How is pre-opening readiness verified?', a: 'A systematic checklist covers all systems and finishes; the location is marked ready only when all items are verified complete and compliant.' },
    ],
  },

  // ====================== RESOURCES ======================
  'about': {
    eyebrow: 'About ElevenSquare',
    category: 'Resource',
    title: 'Transform interior design execution from scattered tools into a single, unified platform',
    sub: 'ElevenSquare is built for interior design firms managing projects across residential, commercial, and hospitality spaces. We connect site teams, designers, procurement, and finance on one platform.',
    capabilities: [
      { t: 'End-to-end integration', d: 'Design coordination, project planning, team management, material procurement, and financial tracking in one system.' },
      { t: 'Mobile-first design', d: 'Site teams and designers access real-time project data from the field without separate apps or manual handovers.' },
      { t: 'India-optimized', d: 'Built for how interior design firms operate in India; integrates with Tally and local labour compliance requirements.' },
      { t: 'Rapid deployment', d: 'Go live in days with dedicated onboarding; no IT team or lengthy implementation required.' },
    ],
    benefits: [
      { t: 'Margin protection', d: 'Real-time cost tracking across materials, labour, and vendor billing prevents silent margin erosion on every project.' },
      { t: 'Quality consistency', d: 'Digital checklists and photo documentation ensure finish quality standards are met consistently across all projects.' },
      { t: 'Client confidence', d: 'Transparent progress tracking and verified billing backed by site data strengthens client relationships and repeat business.' },
    ],
    faqs: [
      { q: 'Is ElevenSquare suitable for small design firms?', a: 'Yes — the platform scales from 2-person teams to multi-office operations; pricing is project-based, not per-user.' },
      { q: 'How does integration with Tally work?', a: 'Purchase orders, invoices, and payments sync automatically between ElevenSquare and Tally without duplicate data entry.' },
      { q: 'What design disciplines does the system support?', a: 'Residential interiors, commercial fit-outs, hospitality design, modular kitchens, and turnkey design-build projects.' },
    ],
  },

  'case-studies': {
    eyebrow: 'Case Studies',
    category: 'Resource',
    title: 'See how interior design firms transformed project execution with unified platform management',
    sub: 'Real outcomes from design companies across India managing residential, commercial, and hospitality projects — from cost leakage elimination to same-day progress visibility and client transparency.',
    capabilities: [
      { t: 'Cost recovery', d: 'Design firms identify and recover material waste, overbilling, and procurement leakage during execution.' },
      { t: 'Timeline acceleration', d: 'Coordination gaps eliminated; design-to-execution handover happens seamlessly with verified data.' },
      { t: 'Quality consistency', d: 'Photo-backed quality inspections ensure finish standards are met across multiple concurrent projects.' },
      { t: 'Client transparency', d: 'Real-time progress updates backed by site data replace informal WhatsApp reporting.' },
    ],
    benefits: [
      { t: 'Profitability improved', d: 'Firms recover 8–12% margin leakage through real-time cost tracking and vendor bill verification.' },
      { t: 'Delivery reliability', d: 'Early delay detection allows corrective action; projects complete on schedule consistently.' },
      { t: 'Business growth', d: 'Improved margins and client satisfaction enable scaling to more concurrent projects confidently.' },
    ],
    faqs: [
      { q: 'How much margin leakage does a typical firm recover?', a: 'Case studies show recovery of 8–12% through identifying material waste, ghost workers, and vendor overbilling.' },
      { q: 'How quickly do results appear after implementation?', a: 'Most firms see cost leakage identification within the first 2–3 weeks; full margin recovery improves over 2–3 months.' },
      { q: 'Do these results apply to all project types?', a: 'Yes — results apply to residential, commercial fit-outs, and hospitality projects; outcomes scale with project size.' },
    ],
  },

  'whats-new': {
    eyebrow: "What's New",
    category: 'Resource',
    title: 'Monthly feature releases and continuous platform improvements from active design firm feedback',
    sub: 'ElevenSquare ships updates every month based on feedback from active design firms. Recent additions include automatic client invoicing from verified progress, multi-level approval workflows, and material production tracking.',
    capabilities: [
      { t: 'Monthly releases', d: 'New features, improvements, and bug fixes deployed automatically without user action needed.' },
      { t: 'Client feedback driven', d: 'The product roadmap is shaped directly by active design firm requests and field experience.' },
      { t: 'Auto-deployment', d: 'Updates roll out to all users; web features go live immediately on refresh, mobile updates available from app store.' },
      { t: 'Non-breaking updates', d: 'New features are additive; existing workflows and data remain intact across all updates.' },
    ],
    benefits: [
      { t: 'Continuous improvement', d: 'The platform evolves with design firm needs; features requested by peers become available within weeks.' },
      { t: 'Latest capabilities', d: 'Stay current with the newest tools; no version lag or outdated software limiting project execution.' },
      { t: 'Responsive product', d: 'Feedback directly influences development; firm needs drive new features rather than a generic roadmap.' },
    ],
    faqs: [
      { q: 'How often are new features released?', a: 'Every month — updates include new capabilities, improvements to existing workflows, and bug fixes.' },
      { q: 'Do I need to take action to get new features?', a: 'No — web features deploy automatically when you refresh; mobile features update from the app store.' },
      { q: 'Can I request features?', a: 'Yes — feedback is encouraged and directly influences the product roadmap; many current features originated from user requests.' },
    ],
  },

  'feature-comparisons': {
    eyebrow: 'Feature Comparisons',
    category: 'Resource',
    title: 'ElevenSquare vs alternatives: built for interior design, priced for India, deployed in days',
    sub: 'Compare side-by-side with other platforms. ElevenSquare offers native design coordination, labour verification, and Tally integration at project-based pricing, going live 10x faster than alternatives.',
    capabilities: [
      { t: 'India-first pricing', d: 'Project-based pricing in INR, not USD per seat; no hidden module fees or implementation partner costs.' },
      { t: 'Design-native features', d: 'Drawing management, approval workflows, and pin-based site queries built in, not bolted on.' },
      { t: 'Rapid deployment', d: 'Average 3-day go-live versus weeks or months for alternatives; onboarding manager included.' },
      { t: 'Tally integration', d: 'Automatic two-way sync with Tally ERP; no duplicate data entry between platforms.' },
    ],
    benefits: [
      { t: 'Lower total cost', d: 'India pricing plus no implementation partner overhead makes total cost 40–60% lower than global alternatives.' },
      { t: 'Faster value', d: '3-day deployment means firms see cost benefits and margin improvements within weeks, not months.' },
      { t: 'Purpose-built', d: 'Built specifically for interior design workflows; not a construction tool retrofitted to design.' },
    ],
    faqs: [
      { q: 'How does ElevenSquare pricing compare to alternatives?', a: 'Project-based INR pricing is typically 40–60% lower than per-seat USD pricing after implementation costs.' },
      { q: 'Why is deployment 10x faster?', a: 'A dedicated onboarding manager loads data; no implementation partner is required; average 3-day go-live versus 4–8 weeks.' },
      { q: 'Does ElevenSquare work for Middle East projects?', a: 'Yes — the platform supports multi-currency and multi-location projects; used by design firms managing UAE and Qatar work.' },
    ],
  },

  'interior-calculators': {
    eyebrow: 'Interior Calculators',
    category: 'Resource',
    title: 'Instant design material quantity calculations from industry-standard formulas',
    sub: 'Calculate paint quantities, fabric needs, lighting loads, and material consumption with IS-code standard formulas. Free calculators save estimation time for residential and commercial interior projects.',
    capabilities: [
      { t: 'Paint calculator', d: 'Enter room dimensions, coating count, and finish type; get putty, primer, and paint quantities instantly.' },
      { t: 'Fabric quantity tool', d: 'Calculate upholstery and soft furnishing requirements from piece count and dimensions.' },
      { t: 'Lighting load', d: 'Area-based load calculation for lighting design and electrical planning per design standards.' },
      { t: 'Tile & flooring', d: 'Coverage and quantity calculation for tiles, wood flooring, or carpet with wastage allowance.' },
    ],
    benefits: [
      { t: 'Faster estimation', d: 'Instant calculations replace hours of manual spreadsheet work on material quantity estimation.' },
      { t: 'Accuracy improved', d: 'Formula-based calculations eliminate estimation errors; material orders match actual requirements.' },
      { t: 'Cost control', d: 'Accurate quantity estimates prevent over-ordering waste and budget overruns on materials.' },
    ],
    faqs: [
      { q: 'Are the calculators free?', a: 'Yes — all calculators are free to use without signup or credit card required.' },
      { q: 'What standards are the formulas based on?', a: 'Calculations follow Indian design standards and industry best practices for interior material estimation.' },
      { q: 'Can calculators be accessed on mobile?', a: 'Yes — all calculators work on mobile browsers and are optimized for on-site use by designers and contractors.' },
    ],
  },

  'interior-glossary': {
    eyebrow: 'Interior Glossary',
    category: 'Resource',
    title: 'Reference guide to interior design and project management terminology used in professional practice',
    sub: '200+ terms covering design phases, materials, specifications, contracts, and execution requirements. Written for designers, project managers, and execution teams in residential and commercial interior work.',
    capabilities: [
      { t: 'Design terminology', d: 'Specifications, materials, finishes, and architectural elements with standard definitions.' },
      { t: 'Project management', d: 'Planning, contracts, billing, retention, and execution phase definitions and best practices.' },
      { t: 'Compliance & standards', d: 'Safety standards, accessibility requirements, and regulatory compliance terms for interior projects.' },
      { t: 'Financial terms', d: 'BOQ, billing, retention, variation orders, and project accounting terminology explained.' },
    ],
    benefits: [
      { t: 'Team alignment', d: 'Common terminology ensures designers, project managers, and site teams understand each other precisely.' },
      { t: 'Client communication', d: 'Clear definitions support professional discussions with clients about scope, specifications, and billing.' },
      { t: 'Contract clarity', d: 'Standard definitions prevent disputes; contracts reference the glossary to ensure mutual understanding.' },
    ],
    faqs: [
      { q: 'Is the glossary only for designers?', a: 'No — terms cover design, project management, execution, and commercial practices for anyone on interior project teams.' },
      { q: 'Are the terms specific to Indian interior practice?', a: 'Yes — definitions reflect Indian market practices, compliance requirements, and industry conventions.' },
      { q: 'Can I suggest terms to add to the glossary?', a: 'Yes — feedback on missing or unclear terms helps improve the glossary; contact the support team to suggest additions.' },
    ],
  },
};
