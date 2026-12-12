// All presentation copy lives here so it can be edited without touching layout code.
// Source: BugChase – GCCI ERP Implementation Proposal (Revision 3, 28 Nov 2026) and the GCCI ERP demo.

// Set NEXT_PUBLIC_CONTACT_HREF to e.g. mailto:you@bugchase.com or a WhatsApp link when deploying.
export const CONTACT_HREF = process.env.NEXT_PUBLIC_CONTACT_HREF ?? '#package';
export const DEMO_URL = process.env.NEXT_PUBLIC_DEMO_URL ?? 'https://gcci-demo-psi.vercel.app/website';

export const SECTIONS = [
  { id: 'top', label: 'Intro' },
  { id: 'challenge', label: 'Challenge' },
  { id: 'solution', label: 'Solution' },
  { id: 'journey', label: 'Workflow' },
  { id: 'demo', label: 'Demo' },
  { id: 'trust', label: 'Integrity' },
  { id: 'work', label: 'Our work' },
  { id: 'package', label: 'Proposal' },
  { id: 'plan', label: 'Plan & price' },
  { id: 'team', label: 'Team' },
  { id: 'close', label: 'Next step' },
] as const;

export const CHALLENGES = [
  { k: '01', title: 'One firm, many registers', body: 'Membership, fees, services, elections and letters each keep their own copy of the same firm. Nobody sees the whole record.' },
  { k: '02', title: 'Payments that are hard to trace', body: 'A fee paid at the bank, the counter or a wallet has to be matched by hand to an invoice, a receipt and the ledger.' },
  { k: '03', title: 'Paper that decides outcomes', body: 'Certificates, outward letters and voter lists depend on files moving desk to desk, with approvals that are hard to prove later.' },
  { k: '04', title: 'Elections under scrutiny', body: 'Eligibility, objections, nominations and polling-day identity checks must hold up to every candidate and the regulator.' },
];

export const AREAS = [
  { label: 'A · 6 modules', title: 'Membership & Services', description: 'Admission to renewal on one firm record, with every document, photo and approval kept.', span: 2,
    modules: ['Public website', 'Member portal', 'Membership', 'Visa letters & CoO', 'QR certificates', 'Letters & diary'] },
  { label: 'D · 7 modules · 21 accounting areas', title: 'Finance & Resources', description: 'Every rupee from invoice to bank to statements, through maker–checker.', span: 2, rows: 2,
    modules: ['Chart of accounts', 'General ledger', 'Cash & petty cash', 'Bank management', 'Reconciliation', '1Bill · cards · wallets', 'Member receivables', 'Other receivables', 'Payables', 'Payroll accounting', 'Fixed assets', 'Budget vs actual', 'Funds & cost centres', 'Tax & withholding', 'Period close', 'Financial statements', 'Procurement', 'Inventory', 'Exhibitions', 'Audit trail', 'Management reports'] },
  { label: 'B · 6 modules', title: 'Governance', description: 'Elections with fingerprint checks, two-officer approvals, EC and AGM meetings, committees and the Security Centre.' },
  { label: 'C · 6 modules', title: 'Communication & Ops', description: 'WhatsApp desk, tasks, token queue, complaints with SLAs, CRM and events.' },
  { label: 'E · 4 modules', title: 'People & HR', description: 'Employees, payroll with EOBI and provident fund, appraisals and legal matters.', span: 2 },
  { label: 'F + G · 6 modules', title: 'Trade & Intelligence', description: 'Trade leads, delegations, directory, visitors, every report with drill-down and a cited AI assistant.', span: 2 },
] as { label: string; title: string; description: string; span?: number; rows?: number; modules?: string[] }[];

export const JOURNEY = [
  { step: 'Admission & renewal', who: 'Membership desk', body: 'The firm applies online or at the counter. Staff verify class, NTN, representative CNIC and documents. Missing items go back with a reason. Approval plus payment issues the member number, certificate and card.' },
  { step: 'Collection & accounting', who: 'Billing & Finance', body: 'A confirmed payment clears the invoice, issues one numbered receipt and posts one balanced voucher. Finance matches it to the bank or provider settlement. A bounced cheque restores the due through a linked reversal.' },
  { step: 'Service & correspondence', who: 'Service desk', body: 'A Certificate of Origin or visa letter is checked for eligibility and documents, approved by the designated officer and issued with a serial and QR verification. Official letters follow draft, approval, signature, scan, diary and dispatch.' },
  { step: 'Elections & committees', who: 'Election team', body: 'Eligibility at the cut-off date builds the provisional list. Objections and nominations are decided before the list locks. Polling staff verify identity and record ballot issue while protecting secrecy.' },
  { step: 'Operations & reporting', who: 'Leadership', body: 'Procurement starts with a budget check; payroll posts approved attendance. Every figure on a report drills down to the approved entry behind it.' },
];

export const CONTROLS = [
  { title: 'Restricted database', body: 'Nobody edits the live database directly. Emergency access needs a split password held by two GCCI officers, and every use raises an alert.' },
  { title: 'Ledger-protected records', body: 'Membership, election, finance and correspondence records run on SQL Server Ledger. Receipts, diary numbers and results are append-only.' },
  { title: 'Independent nightly digest', body: 'A digest goes to write-once storage and to the President and Secretary General. Any mismatch alerts them by SMS and email.' },
  { title: 'Maker–checker everywhere', body: 'A preparer cannot approve their own entry. Protected corrections need two officers. Posted vouchers change only through linked reversals.' },
];

export type Project = {
  slug: string;
  name: string;
  client: string;
  kind: string;
  image: string;
  summary: string;
  highlights: string[];
  stack: string[];
  status: string;
};

// Screenshots live in /public/work (same file names). bugchase.png is a generated cover from the BugChase mark.
export const PROJECTS: Project[] = [
  {
    slug: 'gcci', name: 'GCCI ERP — demo', client: 'Gujranwala Chamber of Commerce & Industry', kind: 'Chamber ERP', image: '/work/gcci.png',
    summary: 'A clickable demonstration of the proposed system, built for this bid: all 35 modules and 21 accounting areas, running on realistic sample data.',
    highlights: ['Member register, 4-step admission wizard and lifetime history', 'Payments by 1Bill, card, JazzCash, Easypaisa or counter — each posts a voucher automatically', 'Two-officer approvals, 9-step letter life cycle, QR-verified certificates', 'Biometric polling booth simulation and two-person result release', 'Member portal with OTP sign-in, renewals and downloads'],
    stack: ['Next.js', 'React', 'TypeScript'], status: 'Live demo',
  },
  {
    slug: 'coppersync', name: 'CopperSync', client: 'Nashad Metal', kind: 'Metal manufacturing ERP', image: '/work/coppersync.png',
    summary: 'The ERP that runs Nashad Metal: one Command Center for operations, finance and market signals, from copper purchase to enamelled and strip finished goods.',
    highlights: ['Command Center with live revenue straight from posted GL income', 'Finished-goods stock for the Enamelled and Strip stores, live from inventory', 'Purchase orders tracked through open and partially-received states', 'Low-stock alerts the moment an SKU drops below its reorder level', 'COMEX copper benchmark and USD/PKR rate beside the operations view', 'AI Actions and one-click export from the dashboard'],
    stack: ['ERP', 'Inventory', 'Production', 'Accounts'], status: 'In production',
  },
  {
    slug: 'gms', name: 'GMS Fans ERP', client: 'GMS Fans, Gujrat', kind: 'Fan manufacturing ERP', image: '/work/gms.png',
    summary: 'Factory ERP for a ceiling-fan manufacturer: recipes for winding motors and assembling fans, production approvals, stock, dealers and piece-rate payroll.',
    highlights: ['Factory overview of net sales, gross margin, stock value and finished-fan yield', 'Item catalog with recipes for motor winding and fan assembly', 'Purchase orders and goods receipts against each PO', 'Production batches with approval before they post', '"Needs attention" queue: reorders, overdue dealers, unpaid weekly piecework (theka)', 'Guided sample workflow from purchase to P&L, plus dark mode'],
    stack: ['Next.js', 'React', 'TypeScript'], status: 'Delivered',
  },
  {
    slug: 'bugchase', name: 'BugChase.com', client: 'BugChase', kind: 'Security platform', image: '/work/bugchase.png',
    summary: 'Our own vulnerability-disclosure and bug-bounty platform. For GCCI it powers a private researcher program on staging, alongside an independent assessor.',
    highlights: ['Structured vulnerability reports and triage', 'Private programs with scoped access', 'Severity, fix status and retest evidence', 'Reward handling for invited researchers'],
    stack: ['Security', 'Platform'], status: 'Live',
  },
];

export const PORTFOLIO_NAMES = ['Nashad Metal · CopperSync', 'GMS Fans', 'Oscar', 'BugChase.com', 'GCCI'];
export const STACK_NAMES = ['.NET 10 LTS', 'ASP.NET Core', 'Blazor', 'SQL Server Ledger', 'EF Core', '1LINK 1Bill', 'JazzCash', 'Easypaisa', 'Card gateway', 'MT940 bank import', 'OCR & e-signature', 'Fingerprint SDK'];

export const DOCS = [
  { title: 'Discovery offer', description: '4 weeks · PKR 115,000', detail: 'Workshops with each GCCI desk, review of sample data and provider documents, a witnessed accounting proof, and the implementation decision package. GCCI can accept the package and stop. The fee is credited if GCCI awards implementation.' },
  { title: 'Accounting proof', description: 'Invoice → bank → statements', detail: 'On a named build: one invoice, one confirmed payment, one receipt and one balanced posting. A repeated confirmation creates nothing new. Bank matching, a reversal and a trial-balance drill-down complete the proof.' },
  { title: 'Integrity design', description: 'Ledger, digest, break-glass', detail: 'SQL Server Ledger for critical records, a nightly independent digest, daily verification with alerts to the President and Secretary General, two-officer production changes and restore rehearsals.' },
  { title: 'Ownership & exit', description: 'Your code, your data', detail: 'GCCI owns paid-for GCCI-specific code and documentation on full payment, and all of its data. Handover includes the source, schema, build and deployment instructions, configurations and export formats.' },
];

export const PHASES = [
  { name: 'Core', range: [1, 14], note: 'Membership, ledger, integrity' },
  { name: 'Office & online', range: [10, 24], note: 'Services, letters, portal payments' },
  { name: 'Governance', range: [14, 32], note: 'Elections, approvals, meetings' },
  { name: 'Operations & close', range: [22, 44], note: 'Procurement, payroll, parallel accounts' },
  { name: 'Completion', range: [41, 52], note: 'Acceptance and stabilization' },
];

export const MILESTONES = [
  { pct: 20, at: 'Core UAT and pilot acceptance' },
  { pct: 20, at: 'Office and Online UAT' },
  { pct: 20, at: 'Governance UAT and mock election' },
  { pct: 30, at: 'Operations UAT, parallel accounts, handover' },
  { pct: 10, at: '30-day stabilization acceptance' },
];

export const TEAM = [
  { name: 'Shahzaib Ahmed', role: 'Project Lead', body: 'Owns the schedule, scope decisions and acceptance readiness.' },
  { name: 'Shahzaib Azmat', role: 'Accounting Specialist', body: 'Leads the witnessed ledger proof and works with GCCI Finance on posting and reconciliation.' },
  { name: 'Muhammad Qasim', role: 'Cybersecurity Analyst', body: 'Coordinates internal assurance and verifies fixes, while the independent assessor reports to GCCI.' },
];
