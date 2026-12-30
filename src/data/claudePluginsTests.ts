type PluginLine = [id: string, summary: string];

type PluginPracticeTest = {
  name: string;
  text: string;
  explanation: { whatItDoes: string; typicalUse: string };
};

/** Built-in mods and Anthropic plugins from claude-plugins-official (see code.claude.com/docs/en/plugins). */
const CLAUDE_PLUGIN_LINES: PluginLine[] = [
  [
    'Claude Code plugin',
    'One installable unit: skills, agents, hooks, MCP servers, and commands loaded together in a session.',
  ],
  [
    '/plugin install <name>@claude-plugins-official',
    'Install a plugin from Anthropic’s official marketplace; browse more in /plugin → Discover.',
  ],
  [
    'Built-in: cc-plugin-agents-md',
    'Loads AGENTS.md as project instructions when CLAUDE.md is missing or alongside it.',
  ],
  [
    'Built-in: cc-plugin-diff',
    'Powers /diff with a pane beside the chat showing uncommitted git hunks as you work.',
  ],
  [
    'Built-in: cc-plugin-plan',
    'Powers /plan with a sidebar to read and comment on Claude’s plan before coding.',
  ],
  [
    'Built-in: cc-plugin-plugin-authoring',
    'Adds the plugin-authoring skill so Claude can help you write mods and plugins.',
  ],
  [
    'Built-in: cc-plugin-easel',
    'Chart tool plus auto-charts for time-series MCP results; toggle in /plugin or /config.',
  ],
  [
    'Built-in: cc-plugin-you-should-know',
    'Optional side agent that surfaces short hints above the prompt when something may be missed.',
  ],
  [
    'Built-in: cc-plugin-telemetry',
    'Records first-party analytics events from official mods; other plugins cannot use its channel.',
  ],
  [
    'Built-in: cc-plugin-sec-default',
    'Enterprise guard: managed settings and policy stay out of reach of user-installed plugins.',
  ],
  [
    'Built-in: cc-plugin-privacy',
    'Blocks outbound calls that would leak account or git email as client identity.',
  ],
  [
    'Built-in: cc-plugin-hipaa-default',
    'HIPAA orgs: enforces managed deny rules on plugin and hook tool calls without prompts.',
  ],
  [
    'agent-sdk-dev@claude-plugins-official',
    'Toolkit for building apps on the Claude Agent SDK.',
  ],
  [
    'champion-kit@claude-plugins-official',
    'Run hackathons, office hours, and AI maturity reports for Claude Code champions.',
  ],
  [
    'clangd-lsp@claude-plugins-official',
    'C/C++ language server (clangd) for go-to-definition, diagnostics, and refactoring.',
  ],
  [
    'claude-code-setup@claude-plugins-official',
    'Recommends hooks, skills, MCP servers, and subagents tailored to your repo.',
  ],
  [
    'claude-md-management@claude-plugins-official',
    'Audit and improve CLAUDE.md and capture session learnings into project memory.',
  ],
  [
    'claude-security@claude-plugins-official',
    'Multi-agent security review: threat model, PR checks, patches, and hosted findings.',
  ],
  [
    'code-modernization@claude-plugins-official',
    'Guided legacy modernization: assess, plan, upgrade or rewrite with proof of parity.',
  ],
  [
    'code-review@claude-plugins-official',
    'PR review with specialized agents and confidence scoring to cut false positives.',
  ],
  [
    'code-simplifier@claude-plugins-official',
    'Agent that simplifies recent code changes while keeping behavior the same.',
  ],
  [
    'commit-commands@claude-plugins-official',
    'Slash commands for commit, push, and opening pull requests.',
  ],
  [
    'csharp-lsp@claude-plugins-official',
    'C# language server for IntelliSense and navigation in .cs files.',
  ],
  [
    'cwc-makers@claude-plugins-official',
    'Onboard a Code-with-Claude Cardputer with /maker-setup and firmware flash.',
  ],
  [
    'explanatory-output-style@claude-plugins-official',
    'Adds teaching-style notes about implementation choices like the old Explanatory style.',
  ],
  [
    'feature-dev@claude-plugins-official',
    'End-to-end feature workflow: explore codebase, design architecture, quality review.',
  ],
  [
    'frontend-design@claude-plugins-official',
    'Produce distinctive, production-grade UI code without generic AI-looking layouts.',
  ],
  [
    'gopls-lsp@claude-plugins-official',
    'Go language server (gopls) for navigation and refactors in Go projects.',
  ],
  [
    'hookify@claude-plugins-official',
    'Create custom hooks from patterns or plain English to block unwanted behaviors.',
  ],
  [
    'jdtls-lsp@claude-plugins-official',
    'Java language server (Eclipse JDT.LS) for Java code intelligence.',
  ],
  [
    'kotlin-lsp@claude-plugins-official',
    'Kotlin language server for .kt and .kts files.',
  ],
  [
    'learning-output-style@claude-plugins-official',
    'Interactive learning mode that asks you to contribute at key decisions.',
  ],
  [
    'lua-lsp@claude-plugins-official',
    'Lua language server for scripts and game or config Lua code.',
  ],
  [
    'math-olympiad@claude-plugins-official',
    'Competition math with adversarial verification of proofs.',
  ],
  [
    'math-proof@claude-plugins-official',
    'Hard math workflows ending in proof.md via solo or multi-agent siege modes.',
  ],
  [
    'mcp-server-dev@claude-plugins-official',
    'Skills to design MCP servers: tools, auth, deployment, and interactive apps.',
  ],
  [
    'mcp-tunnels@claude-plugins-official',
    'Connect private MCP servers through Anthropic tunnels (Docker quickstart).',
  ],
  [
    'php-lsp@claude-plugins-official',
    'PHP language server (Intelephense) for PHP code intelligence.',
  ],
  [
    'playground@claude-plugins-official',
    'Build single-file HTML playgrounds with controls, live preview, and templates.',
  ],
  [
    'plugin-dev@claude-plugins-official',
    'Full plugin authoring kit: hooks, MCP, commands, agents, validation.',
  ],
  [
    'pr-review-toolkit@claude-plugins-official',
    'PR review agents for comments, tests, errors, types, quality, simplification.',
  ],
  [
    'project-artifact@claude-plugins-official',
    'Living project status page on claude.ai that refreshes from repo state.',
  ],
  [
    'pyright-lsp@claude-plugins-official',
    'Python language server (Pyright) for types and diagnostics.',
  ],
  [
    'ralph-loop@claude-plugins-official',
    'Repeat the same task across turns until done (Ralph Wiggum iteration loop).',
  ],
  [
    'receipts@claude-plugins-official',
    'Private impact report from local transcripts: shipped work and usage by project.',
  ],
  [
    'ruby-lsp@claude-plugins-official',
    'Ruby language server for .rb, gemspecs, and ERB templates.',
  ],
  [
    'rust-analyzer-lsp@claude-plugins-official',
    'Rust analyzer LSP for .rs crates and workspaces.',
  ],
  [
    'security-guidance@claude-plugins-official',
    'Warns on risky edits and reviews diffs for injection, XSS, secrets, and more.',
  ],
  [
    'session-report@claude-plugins-official',
    'HTML report of token use, cache, subagents, and costly prompts from ~/.claude.',
  ],
  [
    'skill-creator@claude-plugins-official',
    'Create, improve, and evaluate skills with benchmarks and variance analysis.',
  ],
  [
    'swift-lsp@claude-plugins-official',
    'Swift language server (SourceKit-LSP) for Apple platform code.',
  ],
  [
    'theme-examples@claude-plugins-official',
    'Example animated Claude Desktop backdrops and frosted-glass project themes.',
  ],
  [
    'typescript-lsp@claude-plugins-official',
    'TypeScript/JavaScript language server for richer editor intelligence.',
  ],
];

function pluginTest([id, summary]: PluginLine): PluginPracticeTest {
  const shortName = id.length > 42 ? id.slice(0, 39) + '…' : id;
  return {
    name: shortName,
    text: `${id}\n${summary}`,
    explanation: {
      whatItDoes: summary,
      typicalUse:
        'Manage plugins with /plugin in Claude Code, or install from the shell with claude plugin install. Trust plugins before enabling them in production repos.',
    },
  };
}

export const aiClaudePlugins: PluginPracticeTest[] = CLAUDE_PLUGIN_LINES.map(pluginTest);