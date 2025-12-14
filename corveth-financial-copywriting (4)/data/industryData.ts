
import { IndustryVertical } from '../types';

export const industryData: IndustryVertical[] = [
  {
    slug: 'payments',
    name: 'Payments',
    valueProposition: 'In payments, trust is the currency. We craft messaging that builds it at every touchpoint.',
    commonFailures: [
      'Over-reliance on jargon that alienates non-technical buyers.',
      'Failing to differentiate in a crowded, feature-driven market.',
      'Weak communication of security and compliance measures.',
    ],
    solution: 'Market–Message Fit clarifies your unique value in the payments ecosystem, translating complex features into clear commercial benefits. We focus on building trust, demonstrating reliability, and proving your value to partners, merchants, and end-users.',
    deliverables: ['API Documentation Messaging', 'Partner Onboarding Materials', 'Sales Enablement Decks', 'Website & Landing Page Copy'],
  },
  {
    slug: 'lending',
    name: 'Lending',
    valueProposition: 'For lenders, clarity shortens the path to funding. We build the messaging that closes deals faster.',
    commonFailures: [
      'Complex application processes that create friction and drop-off.',
      'Vague value propositions that don’t connect with specific borrower needs.',
      'Inconsistent messaging across borrower and investor communications.',
    ],
    solution: 'We refine your messaging to articulate value with precision for every stakeholder. By simplifying complexity and aligning your communication, we help you earn borrower trust, secure investor confidence, and increase decision velocity.',
    deliverables: ['Loan Product Pages', 'Investor Prospectuses', 'Borrower Communication Templates', 'Content Strategy'],
  },
  {
    slug: 'fintech',
    name: 'Fintech',
    valueProposition: 'Your innovation deserves a message as clear as its code. We position fintech disruptors for market leadership.',
    commonFailures: [
      '"Feature-speak" that fails to communicate the underlying customer benefit.',
      'Assuming market familiarity with a new technology or business model.',
      'A message that is too broad, failing to resonate with a specific target segment.',
    ],
    solution: 'Market–Message Fit cuts through the noise. We distill your technological advantage into a compelling narrative that investors, customers, and partners understand immediately, creating a direct line from innovation to revenue.',
    deliverables: ['Pitch Decks & Investor Memos', 'Product Launch Campaigns', 'White Papers & Research Reports', 'Executive Ghostwriting'],
  },
  {
    slug: 'banking',
    name: 'Banking',
    valueProposition: 'In a landscape of digital transformation, we craft the message of stability and innovation that modern banks need.',
    commonFailures: [
        'Legacy messaging that feels disconnected from new digital offerings.',
        'Difficulty communicating personalization and value in a regulated environment.',
        'Failing to articulate a clear path from tradition to technological leadership.'
    ],
    solution: 'We bridge the gap between your institution\'s heritage and its future. Our approach ensures your messaging conveys security, trust, and forward-thinking innovation, resonating with both existing and next-generation customers.',
    deliverables: ['Digital Banking Launch Communications', 'Customer Trust & Security Messaging', 'Annual Reports', 'Internal Communication Strategy']
  },
  {
    slug: 'crypto',
    name: 'Crypto',
    valueProposition: 'From protocols to platforms, we translate blockchain\'s complexity into the clear, credible message the market demands.',
    commonFailures: [
        'Deeply technical language that excludes mainstream and institutional audiences.',
        'Overstating potential without grounding claims in tangible use cases.',
        'Inconsistent narratives that erode trust and project credibility.'
    ],
    solution: 'Clarity is the catalyst for adoption. We specialize in building messaging systems for crypto projects that are technically accurate, commercially grounded, and strategically positioned to win the trust of builders, users, and investors.',
    deliverables: ['White Papers & Litepapers', 'Protocol & dApp Documentation', 'Investor Relations Content', 'Community & Ecosystem Messaging']
  },
  {
    slug: 'investments',
    name: 'Investments',
    valueProposition: 'For investment firms, a precise message is the foundation of AUM growth. We articulate the strategy that attracts and retains capital.',
    commonFailures: [
        'A generic investment thesis that fails to stand out.',
        'Performance data presented without a compelling narrative context.',
        'Messaging that doesn’t adapt to different LP segments (institutional, family office, etc.).'
    ],
    solution: 'We help you articulate your edge. By defining and communicating your investment philosophy with disciplined clarity, we create the conviction that shortens fundraising cycles and builds lasting limited partner relationships.',
    deliverables: ['Fundraising Decks', 'Limited Partner Communications', 'Market Commentary & Theses', 'Due Diligence Questionnaires']
  }
];
