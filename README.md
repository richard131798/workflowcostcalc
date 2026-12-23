# WorkflowCostCalc

Calculate exact monthly and annual bills across Zapier, Make, n8n Cloud, self-hosted VPS, Activepieces, and Pabbly with polling-tax math.

**Live Web App:** [https://workflowcostcalc.com/](https://workflowcostcalc.com/)

## Key Highlights
- **Free & Browser-First**: Runs directly in the browser with zero signup required.
- **Fast Edge Delivery**: Built with Astro static generation and Cloudflare Workers.
- **Read-Only MCP Server**: Exposes a public Streamable HTTP Model Context Protocol endpoint at `https://workflowcostcalc.com/mcp` (server card: `https://workflowcostcalc.com/mcp/server-card`).

## Local Development
```bash
npm install
npm run dev
npm run build
```

## Configuration
Copy `wrangler.toml` / `wrangler.jsonc` placeholders (`YOUR_CLOUDFLARE_ACCOUNT_ID`, `YOUR_D1_DATABASE_ID`) to your own Cloudflare account before deploying.

---
Website: https://workflowcostcalc.com/
