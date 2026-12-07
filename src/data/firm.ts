export const firm = {
  name: 'Meridian Legal Partners',
  shortName: 'MLP',
  tagline: 'Clear Counsel.',
  subtitle: 'Corporate & Business Advisory • Real Estate Closings & Notarial Services',
  heroEyebrow: 'BOSTON CORPORATE & REAL ESTATE COUNSEL',
  heroHeadlineMain: 'Practical legal counsel,',
  heroHeadlineAccent: 'built for clarity.',
  heroDescription:
    'Meridian Legal Partners delivers clear, responsive guidance across business advisory, real estate closings, and notarial services — guided by Clarity, Loyalty, Execution, Accountability, and Results.',
  address: '125 High Street, Suite 1400, Boston, MA 02110',
  addressShort: '125 High Street, Suite 1400, Boston, MA',
  cityRegion: 'Downtown Boston, MA',
  zipCode: 'BOSTON 02110',
  coordinates: '42.3554, -71.0531',
  googleMapsUrl: 'https://www.google.com/maps/search/?api=1&query=42.3554,-71.0531',
  phone: '+1 (617) 555-0194',
  phoneLocal: '(617) 555-0194',
  phoneHref: 'tel:+16175550194',
  email: 'hello@example-legal.com',
  socialUrl: '#contact',
  messengerUrl: '#contact',
  whatsappUrl: '#contact',
  hours: 'Mon – Fri, 9:00 AM – 5:30 PM EST',
  hoursNote: 'Saturday & Sunday: Closed (Urgent appointments by prior arrangement)',
  solveValues: [
    { letter: 'C', word: 'Clarity', desc: 'Plain-English legal explanations and transparent scope before you commit.' },
    { letter: 'L', word: 'Loyalty', desc: 'Unwavering advocacy and strict attorney-client confidentiality on every matter.' },
    { letter: 'E', word: 'Execution', desc: 'Thorough documentation, statutory diligence, and senior partner oversight.' },
    { letter: 'A', word: 'Accountability', desc: 'Responsive, client-first representation from initial call to closing.' },
    { letter: 'R', word: 'Results', desc: 'Preventive counsel designed to avoid costly disputes down the road.' },
  ],
};

export const quickTopics = [
  'Property title review',
  'Business compliance',
  'Contract review',
  'Document notarization',
  'Purchase agreement',
];

export const reviewTabs = [
  {
    id: 'property',
    step: '01 / 03',
    title: 'Checks every title & deed',
    description:
      'Before you buy or sell real estate, we examine the title commitment, confirm record ownership, and verify municipal tax and lien clearances.',
    docRef: 'MLP-RE-2026 • REAL ESTATE DUE DILIGENCE',
    docDate: 'SUFFOLK COUNTY REGISTRY CHECK',
    docTitle: 'Property Acquisition & Title Review Memo',
    badge: 'VERIFIED BY SENIOR COUNSEL',
    clauses: [
      {
        code: '01.1 TITLE COMMITMENT AUDIT',
        status: 'VERIFIED',
        tone: 'blue',
        text: 'Confirmed clean chain of title at the County Registry of Deeds; zero undisclosed easements, lis pendens, or unreleased mortgage liens.',
      },
      {
        code: '01.2 OWNERSHIP & SPOUSAL RELEASE',
        status: 'FLAGGED',
        tone: 'amber',
        text: 'Homestead release and co-owner joinder required prior to executing the Warranty Deed. Closing addendum drafted for seller sign-off.',
      },
      {
        code: '01.3 MUNICIPAL LIENS & ESCROW',
        status: 'CLEARED',
        tone: 'emerald',
        text: 'Municipal Lien Certificate verified with City Collector; transfer tax and closing disclosure schedule prepared for clean settlement.',
      },
    ],
  },
  {
    id: 'business',
    step: '02 / 03',
    title: 'Flags risks before they cost you',
    description:
      'For any growing company, most legal problems are easier to prevent than to fix. We review commercial agreements, corporate filings, and regulatory compliance.',
    docRef: 'MLP-BC-2026 • BUSINESS & CONTRACT REVIEW',
    docDate: 'COMMERCIAL ADVISORY',
    docTitle: 'Master Service & Supply Agreement Review',
    badge: '3 RISK CLAUSES REVISED',
    clauses: [
      {
        code: '02.1 INDEMNITY & LIABILITY CAP',
        status: 'REVISED',
        tone: 'amber',
        text: 'Uncapped unilateral indemnity replaced with a balanced 12-month fee cap and mutual fault-based liability allocation.',
      },
      {
        code: '02.2 CORPORATE GOOD STANDING',
        status: 'VERIFIED',
        tone: 'blue',
        text: 'Annual Secretary of the Commonwealth filing, registered agent record, and operating agreement alignment confirmed.',
      },
      {
        code: '02.3 TERMINATION & RENEWAL',
        status: 'CLEARED',
        tone: 'emerald',
        text: 'Removed silent 24-month auto-renewal lock-in; inserted a 30-day written notice and cure period protecting operational flexibility.',
      },
    ],
  },
  {
    id: 'notarial',
    step: '03 / 03',
    title: 'A lawyer signs, seals & protects it',
    description:
      'Notarization is more than just a stamp. It verifies signer identity, confirms willing execution, and ensures deeds and affidavits stand up to scrutiny.',
    docRef: 'MLP-NT-2026 • NOTARIAL EXECUTION',
    docDate: '125 HIGH ST, SUITE 1400',
    docTitle: 'Notarial Acknowledgment & Jurat Protocol',
    badge: 'COMMISSIONED NOTARY PUBLIC',
    clauses: [
      {
        code: '03.1 IDENTITY & VOLUNTARINESS',
        status: 'VERIFIED',
        tone: 'blue',
        text: 'Government-issued photo identification verified in person; personal appearance confirmed in compliance with state notarial standards.',
      },
      {
        code: '03.2 PUBLIC RECORD READINESS',
        status: 'CLEARED',
        tone: 'emerald',
        text: 'Affidavit, power of attorney, or deed duly logged in the Notarial Journal — properly executed for recording or apostille certification.',
      },
      {
        code: '03.3 SEAL & ARCHIVE RETENTION',
        status: 'SEALED',
        tone: 'blue',
        text: 'Embossed, stamped, and archived with full statutory journal compliance for lasting legal enforceability.',
      },
    ],
  },
];

export const metrics = [
  {
    label: 'MATTERS RESOLVED',
    value: '420+',
    note: 'Real estate, corporate, and notarial matters handled across Greater Boston.',
  },
  {
    label: 'SAME-DAY RESPONSE',
    value: '<24h',
    note: 'Direct reply from a senior partner on every new consultation inquiry.',
  },
  {
    label: 'CLEAR STANDARD',
    value: '5/5',
    note: 'Clarity, Loyalty, Execution, Accountability, and Results in every engagement.',
  },
];

export const sectors = [
  { name: 'Growth-Stage Startups', tag: 'CORPORATE' },
  { name: 'Homebuyers & Sellers', tag: 'REAL ESTATE' },
  { name: 'Commercial Landlords', tag: 'LEASING' },
  { name: 'Family Enterprises', tag: 'GOVERNANCE' },
  { name: 'Developers & Brokers', tag: 'CLOSINGS' },
  { name: 'Executives & Founders', tag: 'ADVISORY' },
  { name: 'Retail & Hospitality', tag: 'COMPLIANCE' },
  { name: 'Private Investors', tag: 'DUE DILIGENCE' },
];

export const practices = [
  {
    id: 'business-consultancy',
    title: 'Corporate & Business Advisory',
    meta: 'CONTRACTS • COMPLIANCE • RETAINERS',
    summary:
      'Proactive legal guidance for founders, mid-market businesses, and organizations — preventing costly disputes before they arise.',
    deliverables: [
      'Entity formation (LLC & C-Corp), bylaws, and operating agreements',
      'Commercial contract drafting, vendor agreements, and office lease reviews',
      'State compliance audits and predictable monthly outside-counsel retainers',
      'Employment handbooks, executive agreements, and advisory memos',
    ],
  },
  {
    id: 'real-estate',
    title: 'Real Estate & Closing Services',
    meta: 'TITLE CHECKS • DEEDS • CLOSINGS',
    summary:
      'End-to-end legal protection for homebuyers, sellers, brokers, and developers — from purchase agreement review to closing table.',
    deliverables: [
      'Title examination, title insurance review, and lien clearance verification',
      'Purchase & Sale (P&S) agreement drafting and contingency negotiation',
      'Deed preparation, commercial lease structuring, and escrow coordination',
      'County Registry of Deeds recording and estate property transfers',
    ],
  },
  {
    id: 'notarial',
    title: 'Notarial & Execution Services',
    meta: 'AFFIDAVITS • DEEDS • APOSTILLES',
    summary:
      'Accurate, confidential, and compliant notarization that ensures your critical personal and corporate instruments are properly executed.',
    deliverables: [
      'Acknowledgments for Deeds, Mortgages, Commercial Leases, and Trusts',
      'Jurats for Sworn Statements, Affidavits, and Certified Declarations',
      'Durable Powers of Attorney, Corporate Resolutions, and Incumbency Certificates',
      'In-office execution and state apostille preparation at our High Street suite',
    ],
  },
  {
    id: 'contracts-commercial',
    title: 'Contract Drafting & Review',
    meta: 'RISK AUDIT • NEGOTIATION • SIGN-OFF',
    summary:
      'Line-by-line legal review that flags hidden liabilities, unbalanced indemnities, and ambiguous obligations in plain English.',
    deliverables: [
      'Commercial leases, construction contracts, and joint venture agreements',
      'Shareholder agreements, MSAs, NDAs, and distribution contracts',
      'Redline markup with practical commercial fallback clauses',
      'Pre-signing risk briefings directly with a Senior Partner',
    ],
  },
  {
    id: 'dispute-advisory',
    title: 'Pre-Litigation & Civil Counsel',
    meta: 'DEMAND LETTERS • SETTLEMENT • STRATEGY',
    summary:
      'Measured, strategic representation to resolve contract breaches, property boundary issues, and civil claims efficiently.',
    deliverables: [
      'Formal demand letters, cease-and-desist notices, and legal opinions',
      'Negotiated settlements, release agreements, and mediation support',
      'Commercial lease enforcement, collections, and contract dispute strategy',
      'Clear cost-benefit assessments before escalating to court',
    ],
  },
];

export const processSteps = [
  {
    number: '1',
    title: 'You brief us',
    description:
      'Share your matter by phone, email, or at our downtown Boston office. Send any contracts, title commitments, or documents that matter.',
    footer: 'DAY 1 • INTAKE',
    highlighted: false,
  },
  {
    number: '2',
    title: 'We audit every detail',
    description:
      'A senior attorney reviews your documents, verifies title or compliance requirements, and flags every risk before you sign.',
    footer: 'THOROUGH DILIGENCE',
    highlighted: true,
  },
  {
    number: '3',
    title: 'Clear legal strategy',
    description:
      'We walk you through your options in plain English — no confusing legalese — with transparent scope and fees upfront.',
    footer: 'PLAIN ENGLISH',
    highlighted: false,
  },
  {
    number: '4',
    title: 'Executed & closed',
    description:
      'From redlined agreements and notarized deeds to compliant filings, we see your transaction through to a clean finish.',
    footer: 'CLEAR COUNSEL',
    highlighted: false,
  },
];

export const caseOutcomes = [
  {
    tag: 'REAL ESTATE • BACK BAY, BOSTON',
    metric: 'Clean Title Closing',
    summary: 'Flagged an unreleased prior equity lien and resolved municipal tax arrears before the buyer wired a $2.4M closing balance.',
    caption: 'PRE-CLOSING TITLE AUDIT • 5 DAYS',
    image: '/images/mockup/outcome-realestate.jpg',
  },
  {
    tag: 'CORPORATE ADVISORY',
    metric: 'Zero Compliance Penalties',
    summary: 'Restructured vendor agreements, retail lease terms, and state corporate filings for a multi-location New England hospitality group.',
    caption: 'OUTSIDE COUNSEL RETAINER • ONGOING',
    image: '/images/mockup/outcome-corporate.jpg',
  },
  {
    tag: 'NOTARIAL & DEEDS',
    metric: 'Same-Day Execution',
    summary: 'Reviewed, drafted, and notarized a full suite of Powers of Attorney, deeds, and board resolutions with zero recording defects.',
    caption: 'PUBLIC INSTRUMENT • VERIFIED',
    image: '/images/mockup/outcome-notarial.jpg',
  },
];

export const testimonials = [
  {
    id: 'realestate',
    index: '01',
    category: 'REAL ESTATE & CLOSINGS',
    quote:
      'Before we closed on our Back Bay townhouse, the team audited the title commitment, verified the HOA disclosures, and caught an unreleased contractor lien that would have delayed our transfer.',
    highlight: 'Arthur walked us through every line of the closing packet before we signed.',
    author: 'David & Claire Thornton',
    role: 'Homebuyers • Back Bay, Boston',
    initials: 'DT',
  },
  {
    id: 'business',
    index: '02',
    category: 'CORPORATE ADVISORY',
    quote:
      'Having a dedicated legal partner completely changed how we negotiate vendor and commercial lease agreements. They explain exposure in plain English and help us prevent problems early.',
    highlight: 'Direct access to senior partners whenever a commercial question comes up.',
    author: 'Marcus Vance',
    role: 'Managing Director • Northstar Logistics LLC',
    initials: 'MV',
  },
  {
    id: 'notarial',
    index: '03',
    category: 'NOTARIAL SERVICES',
    quote:
      'Fast, thorough, and genuinely careful. They didn’t just stamp our closing deed — they spotted an error in the metes-and-bounds description that would have caused a rejection at the Registry.',
    highlight: 'More than a stamp — real legal attention at every step.',
    author: 'Hannah Lindqvist',
    role: 'Managing Broker • Harborview Realty',
    initials: 'HL',
  },
];

export const teamMembers = [
  {
    name: 'Arthur J. Caldwell, Esq.',
    role: 'Managing Partner / Co-Founder',
    specialty: 'CORPORATE • BUSINESS • REAL ESTATE',
    image: '/images/mockup/partner-1.jpg',
    bio: 'Co-founder advising mid-market businesses, founders, and property buyers across commercial contracts, corporate governance, and residential and commercial real estate closings.',
    pillars: ['Business & Corporate Advisory', 'Real Estate Due Diligence', 'Commercial Contracts'],
    verified: true,
  },
  {
    name: 'Eleanor M. Sterling, Esq.',
    role: 'Senior Partner / Co-Founder',
    specialty: 'NOTARIAL • RISK & COUNSEL',
    image: '/images/mockup/partner-2.jpg',
    bio: 'Co-founder focused on preventive legal counsel, commissioned notarial practice, complex legal documentation, and practical pre-litigation dispute resolution.',
    pillars: ['Commissioned Notarial Practice', 'Legal Risk & Prevention', 'Deeds, Trusts & Agreements'],
    verified: true,
  },
];

export const practiceDesks = [
  {
    code: 'DESK 01',
    name: 'Real Estate & Title Desk',
    focus: 'County Registry of Deeds searches, Municipal Lien Certificates, P&S agreements, and closings across Greater Boston.',
  },
  {
    code: 'DESK 02',
    name: 'Notarial & Execution Desk',
    focus: 'Scheduled and walk-in notarization for affidavits, Powers of Attorney, deeds, and corporate instruments.',
  },
];

export const featuredInsight = {
  category: 'REAL ESTATE LAW',
  readTime: '4 MIN READ',
  date: 'NOV 26',
  title: 'Before you buy property: the 3 legal checks you must never skip',
  excerpt:
    'Buying or selling real estate is a major commitment, and the paperwork has to be airtight. Verify the title chain, confirm record ownership, and clear municipal liens before closing.',
  image: '/images/mockup/insight-property.jpg',
  articleUrl: '#contact',
};

export const insightsList = [
  {
    category: 'NOTARIAL SERVICES',
    date: 'NOV 3',
    title: 'Why notarize? It’s more than just a stamp.',
    excerpt:
      'Proper notarization verifies signer identity, confirms willing execution, and ensures private documents hold up in public records and court.',
    image: '/images/mockup/insight-notarial.jpg',
    articleUrl: '#contact',
  },
  {
    category: 'BUSINESS LAW',
    date: 'OCT 12',
    title: 'Why your business needs a proactive legal partner',
    excerpt:
      'For any company, most legal issues are far less expensive to prevent than to litigate. Practical guidance across contracts and compliance.',
    image: '/images/mockup/insight-business.jpg',
    articleUrl: '#contact',
  },
  {
    category: 'FIRM OVERVIEW',
    date: 'SEP 2',
    title: 'One Practice. Integrated Solutions.',
    excerpt:
      'How bringing corporate advisory, real estate closings, and notarial services under one roof streamlines complex transactions.',
    image: '/images/mockup/insight-firm.jpg',
    articleUrl: '#contact',
  },
];

export const faqs = [
  {
    question: 'How do I book an initial legal consultation?',
    answer:
      'You can submit the consultation form below, call us directly at (617) 555-0194, or email hello@example-legal.com. We respond within one business day and can meet in person at our downtown Boston office or via video conference.',
  },
  {
    question: 'What documents do I need to bring for notarization?',
    answer:
      'Bring the complete unsigned document ready for signature, at least one valid government-issued photo ID (such as a Driver’s License, Passport, or State ID) for each signatory, and ensure all signing parties appear personally before our notary public.',
  },
  {
    question: 'Can you review a property title and purchase agreement before I close?',
    answer:
      'Yes. Our Real Estate Services cover title commitment audits with the County Registry of Deeds, verifying record ownership, reviewing Municipal Lien Certificates, and negotiating Purchase & Sale agreements prior to closing.',
  },
  {
    question: 'Do you work on fixed fees or monthly retainers for businesses?',
    answer:
      'We offer transparent, upfront fee structures tailored to your matter — including flat fees for notarial services, contract reviews, and residential closings, as well as monthly outside-counsel retainers for growing companies.',
  },
  {
    question: 'Is everything I share during a consultation confidential?',
    answer:
      'Strictly yes. All consultations, documents, and inquiries shared with our attorneys are treated with full confidentiality in accordance with applicable bar ethics rules and attorney-client privilege.',
  },
  {
    question: 'Where is your office located and what are your hours?',
    answer:
      'We are located at 125 High Street, Suite 1400, Boston, MA 02110 in the Financial District (steps from South Station and the Harborwalk). Our office is open Monday through Friday, 9:00 AM to 5:30 PM EST.',
  },
];
