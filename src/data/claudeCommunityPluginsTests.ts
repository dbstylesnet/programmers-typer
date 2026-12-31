type PluginLine = [id: string, summary: string];

type PluginPracticeTest = {
  name: string;
  text: string;
  explanation: { whatItDoes: string; typicalUse: string };
};

/** Popular third-party Claude Code plugins, skills, and gateways (not Anthropic first-party). */
const CLAUDE_COMMUNITY_PLUGIN_LINES: PluginLine[] = [
  [
    'Community Claude Code plugin',
    'Extension from partners or open source; review hooks and permissions before you enable it.',
  ],
  [
    '/plugin marketplace add <owner>/<repo>',
    'Register a custom catalog, then install with /plugin install <name>@<marketplace>.',
  ],
  [
    'superpowers@claude-plugins-official',
    'obra/superpowers: brainstorm, spec, plan, TDD, subagents, and self-review workflows.',
  ],
  [
    '/plugin install superpowers@superpowers-marketplace',
    'Same Superpowers plugin from obra’s own marketplace if the official listing is unavailable.',
  ],
  [
    'omniroute (community gateway)',
    'Local MIT gateway (~port 20128) routing Claude Code across many AI providers with fallback.',
  ],
  [
    'npm install -g omniroute',
    'Install OmniRoute CLI; keep on localhost, use API keys, and read provider terms before connecting.',
  ],
  [
    'omniroute run claude --model auto',
    'Launch Claude Code through OmniRoute so quotas can fail over to another connected model.',
  ],
  [
    'graphify (Graphify-Labs)',
    'Maps the repo to a local tree-sitter knowledge graph Claude queries instead of re-reading files.',
  ],
  [
    '/graphify .',
    'Index the current project for Graphify after installing the graphifyy CLI and graphify install.',
  ],
  [
    'uv tool install graphifyy',
    'Install Graphify CLI (two y’s); then run graphify install to register the /graphify skill.',
  ],
  [
    'mattpocock-skills@claude-plugins-official',
    'Matt Pocock engineering skills: grill-me, to-spec, TDD, bug diagnosis, and code review.',
  ],
  [
    'context7@claude-plugins-official',
    'Upstash Context7 MCP: version-specific docs and examples from source repos (community-managed).',
  ],
  [
    'serena@claude-plugins-official',
    'Semantic codebase analysis MCP with LSP-backed navigation and refactoring hints.',
  ],
  [
    'github@claude-plugins-official',
    'Official GitHub MCP: issues, PRs, reviews, and repo search from Claude Code.',
  ],
  [
    'gitlab@claude-plugins-official',
    'GitLab MCP: merge requests, CI/CD pipelines, issues, and wikis in the session.',
  ],
  [
    'playwright@claude-plugins-official',
    'Microsoft Playwright MCP: drive a real browser for E2E checks and screenshots.',
  ],
  [
    'chrome-devtools-mcp@claude-plugins-official',
    'Google Chrome DevTools MCP: console, network, performance traces, and page inspection.',
  ],
  [
    'firecrawl@claude-plugins-official',
    'Scrape, crawl, and search the web; returns clean markdown for research and extraction.',
  ],
  [
    'remember@claude-plugins-official',
    'Tiered daily memory logs from sessions so Claude retains recent project context locally.',
  ],
  [
    'lumen@claude-plugins-official',
    'Ory Lumen: local semantic code search via MCP with AST indexing and local embeddings.',
  ],
  [
    'coderabbit@claude-plugins-official',
    'External AI code review with static analyzers; second opinion before commit or PR.',
  ],
  [
    'atomic-agents@claude-plugins-official',
    'Atomic Agents framework workflow: schemas, architecture, review, and tool-building skills.',
  ],
  [
    'posthog@claude-plugins-official',
    'Posthog analytics, feature flags, experiments, and error data inside Claude Code.',
  ],
  [
    'figma@claude-plugins-official',
    'Figma integration: designs, tokens, and design-to-code context in the agent loop.',
  ],
  [
    'ponytail (DietrichGebert/ponytail)',
    '“Write less code” ladder: reuse, stdlib, native, dependency, then build; token-saving reviews.',
  ],
  [
    'npx skills add addyosmani/agent-skills',
    'Install Addy Osmani’s 24 workflow skills (/spec, /plan, /build, /test, /review, /ship).',
  ],
  [
    'thedotmack/claude-mem',
    'Cross-session memory plugin: compact index on start, fetch details when questions need history.',
  ],
  [
    'Egonex-AI/Understand-Anything',
    'Repo knowledge graph with /understand and a local dashboard for exploration and Q&A.',
  ],
  [
    'cathrynlavery/diagram-design',
    'Community marketplace plugin: editorial SVG/HTML diagrams and Mermaid export.',
  ],
  [
    'npx cc-safety-net@latest install',
    'kenryu42 hook pack: blocks destructive rm/git and reads of .env or SSH paths before run.',
  ],
  [
    'AgriciDaniel/claude-seo',
    'Community SEO plugin: technical SEO, schema, audits, and drift checks (install from GitHub).',
  ],
  [
    'HKUDS/CLI-Anything',
    'Generates a CLI + SKILL.md so agents can drive desktop apps without bespoke MCP servers.',
  ],
  [
    'headroomlabs-ai/headroom',
    'Local proxy that compresses tool output to cut tokens; opt in knowing traffic is proxied.',
  ],
  [
    'blader/humanizer (skill)',
    'Strips common AI-writing tells from prose; install via npx skills add for drafts and posts.',
  ],
  [
    'shadcn/improve (skill)',
    'Deep repo audit writes plans to plans/; use a cheaper model to execute in a git worktree.',
  ],
  [
    'cloudflare/security-audit-skill',
    'Multi-phase security audit skill with local validators that refuse unverified findings.',
  ],
];

function communityPluginTest([id, summary]: PluginLine): PluginPracticeTest {
  const shortName = id.length > 42 ? id.slice(0, 39) + '…' : id;
  return {
    name: shortName,
    text: `${id}\n${summary}`,
    explanation: {
      whatItDoes: summary,
      typicalUse:
        'Third-party plugins are not maintained by Anthropic. Read the README, inspect hooks, and prefer scoped installs (project vs user) on sensitive repos.',
    },
  };
}

export const aiClaudeCommunityPlugins: PluginPracticeTest[] =
  CLAUDE_COMMUNITY_PLUGIN_LINES.map(communityPluginTest);