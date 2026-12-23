import type { McpToolDef } from '@mf/core/mcp';
import { SITE } from '../config/site';
import {
  PLATFORMS,
  PLATFORM_MAP,
  calculateAllPlatforms,
  formatUsd,
  type PlatformId,
  type PollingInterval,
} from '../data/platforms';

export const SITE_MCP_QUERIES: string[] = [
  `Calculate monthly and annual Zapier vs Make vs n8n costs for a given workflow run volume`,
  `Compare two workflow automation platforms on billing unit, polling overhead, and 2026 pricing`,
];

export const SITE_MCP_TOOLS: McpToolDef[] = [
  {
    name: 'calculate_workflow_cost',
    description:
      'Calculate verified Dec 2026 monthly and annual bills across Zapier, Make, n8n Cloud, n8n Self-Hosted VPS, Activepieces, Pabbly Connect, Pipedream, and Workato.',
    inputSchema: {
      type: 'object',
      properties: {
        monthlyRuns: { type: 'number', description: 'Monthly workflow executions (500 to 250000)' },
        stepsPerRun: { type: 'number', description: 'Average steps or modules per workflow run (2 to 25)' },
        polling: {
          type: 'string',
          enum: ['webhook', '15m', '5m', '1m'],
          description: 'Trigger polling interval (webhook, 15m, 5m, or 1m)',
        },
        activeWorkflows: { type: 'number', description: 'Number of active workflows (3 to 100)' },
        heavyPayload: { type: 'boolean', description: 'True if workflows process large JSON arrays or files' },
        canSelfHost: { type: 'boolean', description: 'True if team can run Docker on a managed VPS' },
      },
      required: ['monthlyRuns', 'stepsPerRun'],
    },
    handler: async (args: Record<string, unknown>) => {
      const monthlyRuns = Math.min(250000, Math.max(500, Number(args.monthlyRuns) || 10000));
      const stepsPerRun = Math.min(25, Math.max(2, Number(args.stepsPerRun) || 5));
      const polling = (['webhook', '15m', '5m', '1m'].includes(String(args.polling))
        ? String(args.polling)
        : 'webhook') as PollingInterval;
      const activeWorkflows = Math.min(100, Math.max(3, Number(args.activeWorkflows) || 12));
      const heavyPayload = Boolean(args.heavyPayload);
      const canSelfHost = Boolean(args.canSelfHost);

      const { results, winner, zapier } = calculateAllPlatforms({
        monthlyRuns,
        stepsPerRun,
        polling,
        activeWorkflows,
        heavyPayload,
        canSelfHost,
      });

      return {
        verified: 'Dec 2026 Pricing Tiers',
        workbenchUrl: `${SITE.url}/?runs=${monthlyRuns}&steps=${stepsPerRun}&poll=${polling}&wf=${activeWorkflows}&vps=${canSelfHost ? 1 : 0}`,
        recommended: {
          platform: winner.platform.name,
          monthlyUsd: winner.monthlyUsd,
          annualUsd: winner.annualUsd,
          savingsVsZapierYr: winner.savingsVsZapierYr,
          summary: `Switch from Zapier (${formatUsd(zapier.monthlyUsd)}/mo) to ${winner.platform.name} (${formatUsd(winner.monthlyUsd)}/mo) to save ${formatUsd(winner.savingsVsZapierYr)}/yr.`,
        },
        breakdown: results.map((r) => ({
          id: r.platform.id,
          name: r.platform.name,
          billingUnit: r.platform.billingUnit,
          billableUnits: r.billableUnits,
          pollingOverheadUnits: r.pollingOverheadUnits,
          tierLabel: r.tierLabel,
          monthlyUsd: r.monthlyUsd,
          annualUsd: r.annualUsd,
          savingsVsZapierYr: r.savingsVsZapierYr,
          eligible: r.eligible,
        })),
      };
    },
  },
  {
    name: 'compare_automation_platforms',
    description:
      'Compare two workflow automation platforms head-to-head across 2026 pricing tiers, billing units, polling charges, and self-hosting options.',
    inputSchema: {
      type: 'object',
      properties: {
        platformA: {
          type: 'string',
          enum: PLATFORMS.map((p) => p.id),
          description: 'First platform ID (e.g. zapier)',
        },
        platformB: {
          type: 'string',
          enum: PLATFORMS.map((p) => p.id),
          description: 'Second platform ID (e.g. make, n8n-cloud, n8n-self-hosted)',
        },
        monthlyRuns: { type: 'number', description: 'Optional monthly runs checkpoint (default 10000)' },
        stepsPerRun: { type: 'number', description: 'Optional steps per run checkpoint (default 6)' },
      },
      required: ['platformA', 'platformB'],
    },
    handler: async (args: Record<string, unknown>) => {
      const a = PLATFORM_MAP[String(args.platformA) as PlatformId] || PLATFORM_MAP.zapier;
      const b = PLATFORM_MAP[String(args.platformB) as PlatformId] || PLATFORM_MAP.make;
      const monthlyRuns = Math.min(250000, Math.max(500, Number(args.monthlyRuns) || 10000));
      const stepsPerRun = Math.min(25, Math.max(2, Number(args.stepsPerRun) || 6));

      const { results } = calculateAllPlatforms({
        monthlyRuns,
        stepsPerRun,
        polling: 'webhook',
        activeWorkflows: 12,
        heavyPayload: false,
        canSelfHost: true,
      });

      const costA = results.find((r) => r.platform.id === a.id)!;
      const costB = results.find((r) => r.platform.id === b.id)!;

      return {
        verified: 'Dec 2026 Pricing Tiers',
        checkpoint: { monthlyRuns, stepsPerRun },
        platformA: {
          name: a.name,
          billingUnit: a.billingUnit,
          monthlyUsd: costA.monthlyUsd,
          annualUsd: costA.annualUsd,
          chargesForEmptyPolls: a.chargesForEmptyPolls,
          chargesPerStep: a.chargesPerStep,
          selfHostable: a.selfHostable,
          bestFor: a.bestFor,
        },
        platformB: {
          name: b.name,
          billingUnit: b.billingUnit,
          monthlyUsd: costB.monthlyUsd,
          annualUsd: costB.annualUsd,
          chargesForEmptyPolls: b.chargesForEmptyPolls,
          chargesPerStep: b.chargesPerStep,
          selfHostable: b.selfHostable,
          bestFor: b.bestFor,
        },
        annualDifferenceUsd: Math.abs(costA.annualUsd - costB.annualUsd),
        cheaper: costA.monthlyUsd <= costB.monthlyUsd ? a.name : b.name,
      };
    },
  },
];
