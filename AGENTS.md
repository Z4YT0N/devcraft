<!-- BEGIN:nextjs-agent-rules -->
# This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` before writing any code. Heed deprecation notices.
<!-- END:nextjs-agent-rules -->

## Browser tool

Use the `agent-browser` CLI for every browser task: opening pages, snapshots, clicks, forms, screenshots. It is the only browser tool on this machine. Do not add or use Playwright MCP, Puppeteer, chrome-devtools-mcp, or Claude in Chrome. A repo test suite that already uses `@playwright/test` still runs as tests. Usage: `agent-browser skills get core`. Windows rules and details: `~/.claude/CLAUDE.md`, section 6.
