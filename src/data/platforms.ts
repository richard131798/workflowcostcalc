export type PollingInterval = 'webhook' | '15m' | '5m' | '1m';
export type BillingCycle = 'monthly' | 'annual';
export type PlatformId =
  | 'zapier'
  | 'make'
  | 'n8n-cloud'
  | 'n8n-self-hosted'
  | 'activepieces'
  | 'pabbly'
  | 'pipedream'
  | 'workato';

export interface PricingTier {
  label: string;
  units: number; // included tasks, operations, executions, or credits per month
  monthlyUsd: number; // verified Dec 2026 monthly-billed USD rate
}

export interface AutomationPlatform {
  id: PlatformId;
  name: string;
  shortName: string;
  affiliateSlug: string | null;
  color: string;
  darkColor: string;
  billingUnit: 'Tasks' | 'Operations' | 'Executions' | 'Flat VPS' | 'Credits' | 'Enterprise Tasks';
  billingSummary: string;
  freeTier: string;
  minPolling: string;
  webhookSupport: boolean;
  selfHostable: boolean;
  soc2Type2: boolean;
  chargesForEmptyPolls: boolean;
  chargesPerStep: boolean;
  requiresDevOps: boolean;
  annualDiscountRate: number; // verified annual billing discount (e.g. 0.2 = 20% off; 0 = flat VPS/annual-only)
  officialPricingUrl: string;
  ctaTemplate: string; // {savings} replaced dynamically
  bestFor: string;
  walkAwayWhen: string;
  tiers: PricingTier[];
}

export const PRICING_VERIFIED_STAMP = 'Verified Dec 2026 Pricing Tiers';

export const POLLS_PER_MONTH: Record<PollingInterval, number> = {
  webhook: 0,
  '15m': 2880,
  '5m': 8640,
  '1m': 43200,
};

export const PLATFORMS: AutomationPlatform[] = [
  {
    id: 'zapier',
    name: 'Zapier',
    shortName: 'Zapier',
    affiliateSlug: null,
    color: '#FF3621',
    darkColor: '#FF5F46',
    billingUnit: 'Tasks',
    billingSummary: '1 successful action step = 1 Task. Trigger checks, Filters, and Paths are free on Pro+.',
    freeTier: '100 tasks/mo (15-min poll, 2-step Zaps)',
    minPolling: '1 min (Pro+)',
    webhookSupport: true,
    selfHostable: false,
    soc2Type2: true,
    chargesForEmptyPolls: false,
    chargesPerStep: true,
    requiresDevOps: false,
    annualDiscountRate: 0.2,
    officialPricingUrl: 'https://zapier.com/pricing',
    ctaTemplate: 'Inspect Zapier Plans',
    bestFor: 'Non-technical teams needing 7,000+ long-tail SaaS integrations with zero setup.',
    walkAwayWhen: 'Monthly task volume exceeds 10,000 tasks or multi-step Zaps push bills past $150/mo.',
    tiers: [
      { label: 'Free', units: 100, monthlyUsd: 0 },
      { label: 'Pro 750', units: 750, monthlyUsd: 29.99 },
      { label: 'Pro 2k', units: 2000, monthlyUsd: 49 },
      { label: 'Pro 5k', units: 5000, monthlyUsd: 103.5 },
      { label: 'Pro 10k', units: 10000, monthlyUsd: 154.5 },
      { label: 'Pro 20k', units: 20000, monthlyUsd: 283.5 },
      { label: 'Pro 50k', units: 50000, monthlyUsd: 433.5 },
      { label: 'Pro 100k', units: 100000, monthlyUsd: 733.5 },
      { label: 'Pro 250k', units: 250000, monthlyUsd: 1483.5 },
      { label: 'Pro 500k', units: 500000, monthlyUsd: 2983.5 },
      { label: 'Pro 1M', units: 1000000, monthlyUsd: 4483.5 },
      { label: 'Pro 2M', units: 2000000, monthlyUsd: 6999 },
    ],
  },
  {
    id: 'make',
    name: 'Make (Integromat)',
    shortName: 'Make',
    affiliateSlug: 'make',
    color: '#6D28D9',
    darkColor: '#A78BFA',
    billingUnit: 'Operations',
    billingSummary: '1 module run = 1 Operation, including empty scheduled polling checks and routers.',
    freeTier: '1,000 ops/mo (2 active scenarios, 15-min poll)',
    minPolling: '1 min (Core+)',
    webhookSupport: true,
    selfHostable: false,
    soc2Type2: true,
    chargesForEmptyPolls: true,
    chargesPerStep: true,
    requiresDevOps: false,
    annualDiscountRate: 0.2,
    officialPricingUrl: 'https://www.make.com/en/pricing',
    ctaTemplate: 'Start Free on Make (1,000 ops/mo) — Save {savings}/yr',
    bestFor: 'Visual data mapping, branching routers, and webhook pipelines under 150k ops/mo.',
    walkAwayWhen: 'You run dozens of 1-minute polling triggers (empty polls burn 43,200 ops/mo per workflow).',
    tiers: [
      { label: 'Free', units: 1000, monthlyUsd: 0 },
      { label: 'Core 10k', units: 10000, monthlyUsd: 10.59 },
      { label: 'Pro 10k', units: 10000, monthlyUsd: 18.82 },
      { label: 'Pro 20k', units: 20000, monthlyUsd: 34 },
      { label: 'Pro 40k', units: 40000, monthlyUsd: 64 },
      { label: 'Pro 80k', units: 80000, monthlyUsd: 118 },
      { label: 'Pro 150k', units: 150000, monthlyUsd: 205 },
      { label: 'Pro 300k', units: 300000, monthlyUsd: 375 },
      { label: 'Pro 500k', units: 500000, monthlyUsd: 595 },
      { label: 'Pro 1M', units: 1000000, monthlyUsd: 1080 },
      { label: 'Teams 2M', units: 2000000, monthlyUsd: 1980 },
      { label: 'Teams 4M', units: 4000000, monthlyUsd: 3650 },
    ],
  },
  {
    id: 'n8n-cloud',
    name: 'n8n Cloud',
    shortName: 'n8n Cloud',
    affiliateSlug: 'n8n',
    color: '#016BC1',
    darkColor: '#60A5FA',
    billingUnit: 'Executions',
    billingSummary: '1 full workflow run = 1 Execution, whether the flow contains 2 nodes or 25 nodes.',
    freeTier: '14-day free trial (no permanent free cloud tier)',
    minPolling: '1 min (all paid plans)',
    webhookSupport: true,
    selfHostable: true,
    soc2Type2: true,
    chargesForEmptyPolls: false,
    chargesPerStep: false,
    requiresDevOps: false,
    annualDiscountRate: 0.2,
    officialPricingUrl: 'https://n8n.io/pricing/',
    ctaTemplate: 'Try n8n Cloud Free — Save {savings}/yr',
    bestFor: 'Multi-step pipelines (6+ steps), AI agent loops, and teams avoiding Docker maintenance.',
    walkAwayWhen: 'Monthly volume passes 50,000 executions and you already run Docker or Kubernetes.',
    tiers: [
      { label: 'Starter 2.5k', units: 2500, monthlyUsd: 24 },
      { label: 'Pro 10k', units: 10000, monthlyUsd: 60 },
      { label: 'Pro 50k', units: 50000, monthlyUsd: 140 },
      { label: 'Business 150k', units: 150000, monthlyUsd: 400 },
      { label: 'Scale 400k', units: 400000, monthlyUsd: 800 },
    ],
  },
  {
    id: 'n8n-self-hosted',
    name: 'n8n Self-Hosted (VPS)',
    shortName: 'n8n VPS',
    affiliateSlug: 'cloudways',
    color: '#00875C',
    darkColor: '#34D399',
    billingUnit: 'Flat VPS',
    billingSummary: 'Community Edition license is $0. Unlimited executions and steps; pay only flat VPS RAM/CPU.',
    freeTier: 'Free forever (MIT/Sustainable Use license on own server)',
    minPolling: '1 sec / cron',
    webhookSupport: true,
    selfHostable: true,
    soc2Type2: false,
    chargesForEmptyPolls: false,
    chargesPerStep: false,
    requiresDevOps: true,
    annualDiscountRate: 0,
    officialPricingUrl: 'https://docs.n8n.io/hosting/',
    ctaTemplate: 'Deploy n8n on Cloudways — Save {savings}/yr',
    bestFor: 'High-volume workflows (25k–500k+ runs/mo), heavy JSON transforms, and strict data residency.',
    walkAwayWhen: 'Nobody on staff can apply Docker updates, configure SSL/backups, or monitor server RAM.',
    tiers: [
      { label: '2GB VPS (≤25k runs)', units: 25000, monthlyUsd: 14 },
      { label: '4GB VPS (≤100k runs)', units: 100000, monthlyUsd: 28 },
      { label: '8GB VPS + Redis (≤300k)', units: 300000, monthlyUsd: 56 },
      { label: '16GB Queue Cluster (1M+)', units: 1000000, monthlyUsd: 112 },
    ],
  },
  {
    id: 'activepieces',
    name: 'Activepieces',
    shortName: 'Activepieces',
    affiliateSlug: 'activepieces',
    color: '#D97706',
    darkColor: '#FBBF24',
    billingUnit: 'Tasks',
    billingSummary: 'Per-task cloud packs (MIT open-source core also self-hostable on Docker).',
    freeTier: '1,000 tasks/mo on Cloud (unlimited self-hosted)',
    minPolling: '1 min (paid) / 5 min (free)',
    webhookSupport: true,
    selfHostable: true,
    soc2Type2: true,
    chargesForEmptyPolls: false,
    chargesPerStep: true,
    requiresDevOps: false,
    annualDiscountRate: 0.2,
    officialPricingUrl: 'https://www.activepieces.com/pricing',
    ctaTemplate: 'Start Free on Activepieces — Save {savings}/yr',
    bestFor: 'Product teams wanting a clean Zapier-like UX with MIT open-source exit optionality.',
    walkAwayWhen: 'You need niche legacy enterprise connectors not yet covered in its ~250 piece catalog.',
    tiers: [
      { label: 'Free 1k', units: 1000, monthlyUsd: 0 },
      { label: 'Cloud 10k', units: 10000, monthlyUsd: 25 },
      { label: 'Cloud 50k', units: 50000, monthlyUsd: 65 },
      { label: 'Cloud 100k', units: 100000, monthlyUsd: 120 },
      { label: 'Cloud 250k', units: 250000, monthlyUsd: 260 },
      { label: 'Cloud 500k', units: 500000, monthlyUsd: 480 },
      { label: 'Cloud 1M', units: 1000000, monthlyUsd: 890 },
      { label: 'Cloud 2.5M', units: 2500000, monthlyUsd: 1850 },
    ],
  },
  {
    id: 'pabbly',
    name: 'Pabbly Connect',
    shortName: 'Pabbly',
    affiliateSlug: 'pabbly',
    color: '#0D9488',
    darkColor: '#2DD4BF',
    billingUnit: 'Tasks',
    billingSummary: 'Only external action steps consume tasks; triggers, routers, and filters are free.',
    freeTier: '100 tasks/mo free forever',
    minPolling: '10 min (Standard) / 1 min (Ultimate)',
    webhookSupport: true,
    selfHostable: false,
    soc2Type2: false,
    chargesForEmptyPolls: false,
    chargesPerStep: true,
    requiresDevOps: false,
    annualDiscountRate: 0.2,
    officialPricingUrl: 'https://www.pabbly.com/connect/',
    ctaTemplate: 'Check Pabbly Connect Plans — Save {savings}/yr',
    bestFor: 'Budget SMB lead routing, Stripe/WooCommerce order sync, and agencies avoiding Zapier overages.',
    walkAwayWhen: 'You need SOC2 Type II compliance, sub-minute error replay, or custom JavaScript transforms.',
    tiers: [
      { label: 'Free 100', units: 100, monthlyUsd: 0 },
      { label: 'Standard 12k', units: 12000, monthlyUsd: 19 },
      { label: 'Pro 24k', units: 24000, monthlyUsd: 39 },
      { label: 'Ultimate 50k', units: 50000, monthlyUsd: 79 },
      { label: 'Scale 100k', units: 100000, monthlyUsd: 159 },
      { label: 'Scale 250k', units: 250000, monthlyUsd: 349 },
      { label: 'Scale 500k', units: 500000, monthlyUsd: 649 },
      { label: 'Scale 1M', units: 1000000, monthlyUsd: 1199 },
      { label: 'Scale 2.5M', units: 2500000, monthlyUsd: 2499 },
    ],
  },
  {
    id: 'pipedream',
    name: 'Pipedream',
    shortName: 'Pipedream',
    affiliateSlug: null,
    color: '#2563EB',
    darkColor: '#93C5FD',
    billingUnit: 'Credits',
    billingSummary: '1 Credit per workflow invocation (up to 30s compute at 256MB RAM). Code-first Node/Python.',
    freeTier: '100 credits/day (3 active workflows)',
    minPolling: '1 min (Basic+)',
    webhookSupport: true,
    selfHostable: false,
    soc2Type2: true,
    chargesForEmptyPolls: false,
    chargesPerStep: false,
    requiresDevOps: false,
    annualDiscountRate: 0.2,
    officialPricingUrl: 'https://pipedream.com/pricing',
    ctaTemplate: 'Inspect Pipedream Pricing',
    bestFor: 'Developers writing Node.js/Python steps who want managed OAuth across 2,400+ APIs.',
    walkAwayWhen: 'Non-engineers own daily workflow edits or you want self-hosted flat-rate infrastructure.',
    tiers: [
      { label: 'Basic 2k', units: 2000, monthlyUsd: 29 },
      { label: 'Advanced 10k', units: 10000, monthlyUsd: 74 },
      { label: 'Business 50k', units: 50000, monthlyUsd: 199 },
      { label: 'Scale 150k', units: 150000, monthlyUsd: 399 },
      { label: 'Scale 400k', units: 400000, monthlyUsd: 799 },
    ],
  },
  {
    id: 'workato',
    name: 'Workato',
    shortName: 'Workato',
    affiliateSlug: null,
    color: '#475569',
    darkColor: '#CBD5E1',
    billingUnit: 'Enterprise Tasks',
    billingSummary: 'Annual base workspace ($10k/yr floor) plus enterprise task packs, SSO/RBAC, and on-prem agent.',
    freeTier: 'Enterprise sales demo only (no self-serve free tier)',
    minPolling: 'Real-time / 1 min',
    webhookSupport: true,
    selfHostable: false,
    soc2Type2: true,
    chargesForEmptyPolls: false,
    chargesPerStep: true,
    requiresDevOps: false,
    annualDiscountRate: 0,
    officialPricingUrl: 'https://www.workato.com/pricing',
    ctaTemplate: 'Review Enterprise iPaaS',
    bestFor: 'Mid-market & Fortune 500 IT teams requiring HIPAA, ERP connectors (NetSuite/SAP), and audit logs.',
    walkAwayWhen: 'Annual automation budget is under $15,000 or you only connect standard SMB SaaS tools.',
    tiers: [
      { label: 'Base + 100k', units: 100000, monthlyUsd: 1250 },
      { label: 'Growth 500k', units: 500000, monthlyUsd: 2500 },
      { label: 'Enterprise 1M', units: 1000000, monthlyUsd: 4500 },
      { label: 'Enterprise 3M', units: 3000000, monthlyUsd: 7500 },
    ],
  },
];

export const PLATFORM_MAP: Record<PlatformId, AutomationPlatform> = Object.fromEntries(
  PLATFORMS.map((p) => [p.id, p])
) as Record<PlatformId, AutomationPlatform>;

export interface CostInput {
  monthlyRuns: number; // 500 - 250000
  stepsPerRun: number; // 2 - 25
  polling: PollingInterval;
  activeWorkflows: number; // 3 - 100
  heavyPayload: boolean;
  canSelfHost: boolean;
  billingCycle?: BillingCycle;
}

export interface PlatformCostResult {
  platform: AutomationPlatform;
  billableUnits: number;
  pollingOverheadUnits: number;
  tierLabel: string;
  monthlyUsd: number;
  annualUsd: number;
  savingsVsZapierYr: number;
  eligible: boolean;
  note: string;
}

function pickTier(tiers: PricingTier[], needed: number): { label: string; monthlyUsd: number } {
  for (const t of tiers) {
    if (needed <= t.units) return { label: t.label, monthlyUsd: t.monthlyUsd };
  }
  const top = tiers[tiers.length - 1];
  const extraRatio = needed / top.units;
  return {
    label: `${top.label}+ (scaled)`,
    monthlyUsd: Math.round(top.monthlyUsd * extraRatio),
  };
}

export function calculatePlatformCost(platform: AutomationPlatform, input: CostInput): PlatformCostResult {
  const runs = Math.max(100, Math.round(input.monthlyRuns));
  const steps = Math.max(1, Math.round(input.stepsPerRun));
  const wf = Math.max(1, Math.round(input.activeWorkflows));
  const pollsPerWf = POLLS_PER_MONTH[input.polling] || 0;
  const totalEmptyPolls = wf * pollsPerWf;

  // Action steps exclude the trigger itself for task-based tools (Zapier/Pabbly/Activepieces)
  const actionSteps = Math.max(1, steps - 1);
  let billableUnits = 0;
  let pollingOverheadUnits = 0;
  let tierLabel = '';
  let monthlyUsd = 0;
  let note = '';

  if (platform.id === 'zapier') {
    billableUnits = runs * actionSteps;
    const picked = pickTier(platform.tiers, billableUnits);
    tierLabel = picked.label;
    monthlyUsd = picked.monthlyUsd;
    if (input.polling === '1m' && monthlyUsd < 29.99) {
      monthlyUsd = 29.99;
      tierLabel = 'Pro 750 (1-min poll floor)';
    }
    note = `${billableUnits.toLocaleString()} billable action tasks (${actionSteps} actions/run)`;
  } else if (platform.id === 'make') {
    pollingOverheadUnits = totalEmptyPolls;
    const payloadOps = input.heavyPayload ? Math.round(runs * 0.25) : 0;
    billableUnits = runs * steps + pollingOverheadUnits + payloadOps;
    const picked = pickTier(platform.tiers, billableUnits);
    tierLabel = picked.label;
    monthlyUsd = picked.monthlyUsd;
    if (input.polling !== 'webhook' && monthlyUsd === 0 && input.polling !== '15m') {
      monthlyUsd = 10.59;
      tierLabel = 'Core 10k (fast poll floor)';
    }
    note =
      pollingOverheadUnits > 0
        ? `${(runs * steps).toLocaleString()} run ops + ${pollingOverheadUnits.toLocaleString()} polling ops`
        : `${billableUnits.toLocaleString()} webhook module ops`;
  } else if (platform.id === 'n8n-cloud') {
    billableUnits = runs;
    const picked = pickTier(platform.tiers, billableUnits);
    tierLabel = picked.label;
    monthlyUsd = picked.monthlyUsd;
    if (input.heavyPayload && monthlyUsd < 60) {
      monthlyUsd = 60;
      tierLabel = 'Pro 10k (RAM headroom)';
    }
    note = `${runs.toLocaleString()} executions (all ${steps} steps bundled per run)`;
  } else if (platform.id === 'n8n-self-hosted') {
    billableUnits = runs;
    // Heavy payload or >40 workflows shifts recommended RAM tier up 1 notch
    const effectiveLoad = runs * (input.heavyPayload ? 2.2 : 1) + (wf > 40 ? 20000 : 0);
    const picked = pickTier(platform.tiers, effectiveLoad);
    tierLabel = picked.label;
    monthlyUsd = picked.monthlyUsd;
    note = input.canSelfHost
      ? `Flat VPS compute (${tierLabel}) — $0 per-task overage`
      : `Requires Docker/VPS ops (toggle Self-Host to include in winner)`;
  } else if (platform.id === 'activepieces') {
    billableUnits = runs * actionSteps;
    const picked = pickTier(platform.tiers, billableUnits);
    tierLabel = picked.label;
    monthlyUsd = picked.monthlyUsd;
    note = `${billableUnits.toLocaleString()} tasks (MIT self-host exit available)`;
  } else if (platform.id === 'pabbly') {
    billableUnits = runs * actionSteps;
    const picked = pickTier(platform.tiers, billableUnits);
    tierLabel = picked.label;
    monthlyUsd = picked.monthlyUsd;
    if (input.polling === '1m' && monthlyUsd < 79) {
      monthlyUsd = 79;
      tierLabel = 'Ultimate 50k (1-min poll floor)';
    }
    note = `${billableUnits.toLocaleString()} external action tasks (routers free)`;
  } else if (platform.id === 'pipedream') {
    const computeMultiplier = input.heavyPayload ? 1.5 : 1;
    billableUnits = Math.round(runs * computeMultiplier);
    const picked = pickTier(platform.tiers, billableUnits);
    tierLabel = picked.label;
    monthlyUsd = picked.monthlyUsd;
    note = `${billableUnits.toLocaleString()} compute credits (Node/Python native)`;
  } else {
    billableUnits = runs * actionSteps;
    const picked = pickTier(platform.tiers, billableUnits);
    tierLabel = picked.label;
    monthlyUsd = picked.monthlyUsd;
    note = `Enterprise iPaaS floor ($10k/yr base + task pack)`;
  }

  const isAnnual = input.billingCycle === 'annual';
  if (isAnnual && platform.annualDiscountRate > 0 && monthlyUsd > 0) {
    monthlyUsd = monthlyUsd * (1 - platform.annualDiscountRate);
  }

  return {
    platform,
    billableUnits,
    pollingOverheadUnits,
    tierLabel,
    monthlyUsd: Math.round(monthlyUsd * 100) / 100,
    annualUsd: Math.round(monthlyUsd * 12),
    savingsVsZapierYr: 0,
    eligible: platform.id !== 'n8n-self-hosted' || input.canSelfHost,
    note,
  };
}

export function calculateAllPlatforms(input: CostInput): {
  results: PlatformCostResult[];
  winner: PlatformCostResult;
  zapier: PlatformCostResult;
  bestCloud: PlatformCostResult;
} {
  const raw = PLATFORMS.map((p) => calculatePlatformCost(p, input));
  const zapier = raw.find((r) => r.platform.id === 'zapier')!;

  for (const r of raw) {
    r.savingsVsZapierYr = Math.max(0, Math.round((zapier.monthlyUsd - r.monthlyUsd) * 12));
  }

  const sorted = [...raw].sort((a, b) => a.monthlyUsd - b.monthlyUsd);
  const eligibleSorted = sorted.filter((r) => r.eligible);
  const winner = eligibleSorted[0] || sorted[0];
  const bestCloud = sorted.find((r) => !r.platform.requiresDevOps) || winner;

  return { results: sorted, winner, zapier, bestCloud };
}

export function formatUsd(n: number): string {
  if (n >= 1000) return `$${Math.round(n).toLocaleString('en-US')}`;
  if (Number.isInteger(n)) return `$${n}`;
  return `$${n.toFixed(2)}`;
}
