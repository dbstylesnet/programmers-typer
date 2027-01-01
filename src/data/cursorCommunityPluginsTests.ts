type PluginLine = [id: string, summary: string];

type PluginPracticeTest = {
  name: string;
  text: string;
  explanation: { whatItDoes: string; typicalUse: string };
};

/** Community and third-party plugins, skills, and gateways for Cursor. */
const CURSOR_COMMUNITY_PLUGIN_LINES: PluginLine[] = [
  [
    'Community Cursor extension',
    'Third-party skills, MCP servers, or plugins—review source and permissions before enabling.',
  ],
  [
    'cursor.directory',
    'Browse community MCP servers and plugins submitted by developers (not Anthropic-reviewed).',
  ],
  [
    'agent-plugins.org',
    'Open Agent Plugins spec: portable plugin.json with skills and MCP for multiple agents.',
  ],
  [
    'npx skills add <owner/repo> -a cursor',
    'Install markdown skills from skills.sh into Cursor (same format as Claude Code).',
  ],
  [
    'superpowers (obra/superpowers)',
    'Brainstorm → plan → TDD → review workflow; install from marketplace or obra’s catalog.',
  ],
  [
    'graphify (Graphify-Labs)',
    'Local tree-sitter knowledge graph; /graphify . after graphifyy CLI + graphify install.',
  ],
  [
    'omniroute (community gateway)',
    'Self-hosted router on localhost for multi-provider quotas; use only with hardened localhost setup.',
  ],
  [
    '/import cursor',
    'Claude Code CLI: import Cursor config (rules, MCP, skills) into a Claude session when available.',
  ],
  [
    'addyosmani/agent-skills',
    'Senior-engineer workflow skills: spec, plan, build, test, review, and ship.',
  ],
  [
    'vercel-labs/agent-skills',
    'web-design-guidelines and react-best-practices skills for UI review in the Agent.',
  ],
  [
    'mattpocock/skills',
    '/grill-me, /to-spec, /TDD, and code-review skills for disciplined delivery.',
  ],
  [
    'shadcn/improve',
    'Deep repo audit writes fix plans to plans/ for a cheaper model to execute in a worktree.',
  ],
  [
    'pbakaus/impeccable',
    'Anti-generic-UI rules and post-edit slop detection for front-end polish.',
  ],
  [
    'Nutlope/hallmark',
    'Design skill with themes and sloplint to avoid beige AI landing pages.',
  ],
  [
    'blader/humanizer',
    'Remove AI-writing tells from prose before you publish or send copy.',
  ],
  [
    'context7 (Upstash)',
    'Hosted MCP for version-specific library docs pulled from source repositories.',
  ],
  [
    'ChromeDevTools/chrome-devtools-mcp',
    'Console, network waterfall, and performance traces—pair with one browser MCP per project.',
  ],
  [
    'microsoft/playwright-mcp',
    'Official browser automation MCP; use playwright CLI path for lower token use when possible.',
  ],
  [
    'firecrawl',
    'Scrape and crawl sites to markdown for research inside the Agent.',
  ],
  [
    'cathrynlavery/diagram-design',
    'Community plugin: editorial SVG/HTML diagrams and Mermaid export.',
  ],
  [
    'DietrichGebert/ponytail',
    '“Write less code” decision ladder and /ponytail-review for token-aware changes.',
  ],
  [
    'thedotmack/claude-mem',
    'Cross-session memory index from local transcripts (works where Agent stores ~/.cursor).',
  ],
  [
    'Egonex-AI/Understand-Anything',
    'Repo knowledge graph with /understand and a local exploration dashboard.',
  ],
  [
    'kenryu42/cc-safety-net',
    'Hook pack blocking destructive git/shell and reads of secrets paths.',
  ],
  [
    'AgriciDaniel/claude-seo',
    'Technical SEO, schema, and audit skills installable as a plugin or skill pack.',
  ],
  [
    'cloudflare/security-audit-skill',
    'Multi-phase security audit with local validators for unverified findings.',
  ],
  [
    'trailofbits/skills',
    'Security research skills: semgrep, CodeQL, and audit workflows for reviewing code.',
  ],
  [
    'coderabbit',
    'Second-opinion PR review with many static analyzers; optional after local review.',
  ],
  [
    'serena',
    'Semantic analysis MCP using LSP integration for navigation and refactors.',
  ],
  [
    'lumen (Ory)',
    'Local vector semantic search over your codebase via MCP and local embeddings.',
  ],
  [
    'remember (claude-remember)',
    'Tiered daily conversation logs for continuity across sessions.',
  ],
  [
    'Team marketplace (Cursor Teams)',
    'Private plugin catalog from GitLab, Bitbucket, or Azure DevOps for your org.',
  ],
  [
    'cursor:// MCP install deeplink',
    'Share base64 MCP config so teammates one-click install the same server.',
  ],
  [
    '~/.cursor/plugins/local',
    'Develop and test plugin.json or .cursor-plugin manifests locally before publishing.',
  ],
  [
    'cursor.com/marketplace/publish',
    'Submit a plugin for manual security review before public marketplace listing.',
  ],
];

function cursorCommunityPluginTest([id, summary]: PluginLine): PluginPracticeTest {
  const shortName = id.length > 42 ? id.slice(0, 39) + '…' : id;
  return {
    name: shortName,
    text: `${id}\n${summary}`,
    explanation: {
      whatItDoes: summary,
      typicalUse:
        'Prefer scoped project installs on shared repos. Community MCP servers send data off-machine—check privacy and OAuth scopes.',
    },
  };
}

export const aiCursorCommunityPlugins: PluginPracticeTest[] =
  CURSOR_COMMUNITY_PLUGIN_LINES.map(cursorCommunityPluginTest);