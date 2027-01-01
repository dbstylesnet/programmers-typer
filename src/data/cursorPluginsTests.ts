type PluginLine = [id: string, summary: string];

type PluginPracticeTest = {
  name: string;
  text: string;
  explanation: { whatItDoes: string; typicalUse: string };
};

/** Official Cursor Marketplace plugins (github.com/cursor/plugins, cursor.com/marketplace). */
const CURSOR_PLUGIN_LINES: PluginLine[] = [
  [
    'Cursor plugin',
    'Bundle of rules, skills, subagents, MCP servers, hooks, and commands for the Agent.',
  ],
  [
    'Customize → Install (cursor.com/marketplace)',
    'Install featured or team plugins from the sidebar Customize page into user or project scope.',
  ],
  [
    'cursor-team-kit',
    'Cursor-built CI, code review, shipping, and local verification workflows for teams.',
  ],
  [
    'create-plugin',
    'Scaffold and validate new Cursor agent plugins and marketplace manifests.',
  ],
  [
    'cursor-sdk',
    'Build automations and apps with the Cursor TypeScript SDK.',
  ],
  [
    'teaching',
    'Skill mapping, practice plans, and learning retrospectives for growing with the Agent.',
  ],
  [
    'continual-learning',
    'Incrementally update AGENTS.md from transcripts with high-signal bullets only.',
  ],
  [
    'ralph-loop',
    'Self-referential iteration loops until a task is complete (Ralph Wiggum technique).',
  ],
  [
    'thermos',
    'Deep branch review: security, correctness, harsh quality rubric, parallel subagents.',
  ],
  [
    'advisor',
    'Consult a stronger model before big decisions, when stuck, or before marking done.',
  ],
  [
    'orchestrate',
    'Fan large tasks across parallel cloud agents with planners, workers, and verifiers.',
  ],
  [
    'pstack',
    'Rigorous parallel agent workflows: go deep on design before shipping less code.',
  ],
  [
    'dyl-stack',
    'Agent style on pstack: root-cause fixes, terse delivery, PR review, Figma-to-UI judge.',
  ],
  [
    'agent-compatibility',
    'CLI scans repos for agent startup, validation, and docs drift vs reality.',
  ],
  [
    'cli-for-agent',
    'Patterns for CLIs agents can run reliably: flags, help, pipelines, idempotency.',
  ],
  [
    'pr-review-canvas',
    'Render pull request diffs as review canvases grouped by importance.',
  ],
  [
    'docs-canvas',
    'Render documentation as a navigable canvas beside the Agent.',
  ],
  [
    'origin-apps',
    'Skills for Cursor Origin API apps: auth, scopes, webhooks, and GitHub App ports.',
  ],
  [
    'grok-voice',
    'Add realtime voice, dictation, and TTS patterns to apps using Grok voice APIs.',
  ],
  [
    'github',
    'Official GitHub plugin: repos, issues, pull requests, and Actions from the Agent.',
  ],
  [
    'playwright',
    'Official Playwright plugin: navigate, click, screenshot, and test in a real browser.',
  ],
  [
    'google-drive',
    'Search, read, create, and share Google Drive files from chat.',
  ],
  [
    'figma',
    'Design-to-code, push UI to Figma, create Design, FigJam, and Slides files.',
  ],
  [
    'linear',
    'Manage Linear issues, projects, documents, and team workflows.',
  ],
  [
    'slack',
    'Slack MCP plus skills to read channels and build Slack apps.',
  ],
  [
    'notion',
    'Search Notion, update databases, and publish workspace content.',
  ],
  [
    'atlassian',
    'Jira and Confluence MCP and skills: triage, backlogs, and status reports.',
  ],
  [
    'datadog',
    'Query Datadog logs, metrics, traces, and dashboards from the Agent.',
  ],
  [
    'sentry',
    'Debug with Sentry issues, stack traces, and release context via MCP.',
  ],
  [
    'supabase',
    'Supabase MCP and skills for DB, auth, storage, and Postgres best practices.',
  ],
  [
    'stripe',
    'Payments, billing, and Stripe Docs help; Atlas and integration debugging.',
  ],
  [
    'todoist',
    'Create, find, and complete Todoist tasks and projects from the Agent.',
  ],
  [
    'excalidraw',
    'Draw hand-drawn diagrams in chat and export them from the Agent.',
  ],
  [
    'mixpanel',
    'Query funnels, retention, experiments, and feature flags in Mixpanel.',
  ],
  [
    'semrush',
    'Keyword, backlink, traffic, and competitor research via Semrush integration.',
  ],
  [
    'google-cloud-bigquery',
    'Explore BigQuery datasets and run SQL from the Agent.',
  ],
  [
    'clipy',
    'Watch screen recordings: transcripts, frames, bug reports from Clipy links.',
  ],
  [
    'hex (canvas)',
    'Plugin canvas: shared Hex workspace template for data visualizations.',
  ],
  [
    'atlassian (canvas)',
    'Plugin canvas: live view of Jira, Confluence issues, and docs.',
  ],
];

function cursorPluginTest([id, summary]: PluginLine): PluginPracticeTest {
  const shortName = id.length > 42 ? id.slice(0, 39) + '…' : id;
  return {
    name: shortName,
    text: `${id}\n${summary}`,
    explanation: {
      whatItDoes: summary,
      typicalUse:
        'Install from Customize or cursor.com/marketplace. OAuth MCP plugins need sign-in on first use.',
    },
  };
}

export const aiCursorPlugins: PluginPracticeTest[] = CURSOR_PLUGIN_LINES.map(cursorPluginTest);