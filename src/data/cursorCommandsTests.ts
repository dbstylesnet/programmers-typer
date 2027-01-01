type CommandLine = [command: string, summary: string];

type CommandPracticeTest = {
  name: string;
  text: string;
  explanation: { whatItDoes: string; typicalUse: string };
};

/** Cursor Agent / CLI slash commands (docs.cursor.com, Cursor 1.6+). */
const CURSOR_COMMAND_LINES: CommandLine[] = [
  ['/help', 'Show help and available slash commands in Cursor.'],
  ['/ask', 'Switch to Ask mode for read-only questions without editing files.'],
  ['/plan [description]', 'Enter Plan mode: Claude drafts a step-by-step plan before coding.'],
  ['/summarize', 'Summarize the chat to free context (alias: /compress).'],
  ['/clear', 'Start a new chat with empty context (aliases: /new, /reset).'],
  ['/resume [session]', 'Resume a past chat or open the session picker (alias: /continue).'],
  ['/branch [name]', 'Branch the conversation to try another direction (alias: /fork).'],
  ['/rewind', 'Rewind chat and/or code to a checkpoint (aliases: /checkpoint, /undo).'],
  ['/rename [name]', 'Rename the current Agent session shown on the prompt bar.'],
  ['/side [question]', 'Open a side chat in the IDE without replacing the main thread.'],
  ['/in-cloud', 'Hand the current task to a Cloud Agent from the Agents window.'],
  ['/model [model]', 'Pick the AI model; arrow keys adjust effort when supported.'],
  ['/effort [level]', 'Set reasoning effort from low through max or auto.'],
  ['/fast [on|off]', 'Toggle fast mode for quicker responses.'],
  ['/run-everything [on|off]', 'Toggle Run Everything / auto-run for tool calls (alias: /auto-run).'],
  ['/compact [instructions]', 'Compact conversation history with optional focus hints.'],
  ['/context [all]', 'Show context usage as a colored grid and optimization hints.'],
  ['/diff', 'Review uncommitted changes, including edits the Agent made.'],
  ['/copy [N]', 'Copy the Nth-latest assistant reply; picker for blocks.'],
  ['/export [filename]', 'Export the conversation to clipboard or a file.'],
  ['/config', 'Open Settings or set preferences inline (alias: /settings).'],
  ['/mcp', 'Manage MCP servers, reconnect, OAuth, enable, and disable.'],
  ['/plugin', 'Install and manage Cursor Marketplace and team plugins.'],
  ['/skills', 'List skills; filter, toggle visibility, sort by token cost.'],
  ['/reload-plugins', 'Reload plugins to pick up changes without restarting.'],
  ['/memory', 'Edit CURSOR.md / project memory and auto-memory settings.'],
  ['/init', 'Initialize project guidance (CURSOR.md / AGENTS.md flow).'],
  ['/permissions', 'Manage allow, ask, and deny rules for tools (alias: /allowed-tools).'],
  ['/hooks', 'View and edit hook configurations for agent events.'],
  ['/sandbox', 'Toggle sandboxed terminal and network isolation.'],
  ['/security-review', 'Scan branch diff for common security vulnerabilities.'],
  ['/doctor', 'Health check install, extensions, and configuration.'],
  ['/debug [description]', 'Enable session debug logging to troubleshoot issues.'],
  ['/tasks', 'View and manage background subagents and jobs.'],
  ['/schedule [description]', 'Create or manage scheduled cloud agent tasks.'],
  ['/stats', 'Daily usage, sessions, streaks, and model preferences.'],
  ['/cost', 'Token usage and plan limits (often aliases /usage).'],
  ['/status', 'Version, model, account, and connectivity summary.'],
  ['/statusline', 'Configure the customizable status line.'],
  ['/remote-control', 'Enable control from cursor.com (alias: /rc).'],
  ['/desktop', 'Continue this session in Cursor Desktop (alias: /app).'],
  ['/login', 'Sign in to your Cursor account.'],
  ['/logout', 'Sign out from your Cursor account.'],
  ['/feedback', 'Send product feedback (alias: /bug).'],
  ['/release-notes', 'Browse Cursor changelog (alias: /changelog).'],
  ['/theme', 'Change UI color theme, including auto and custom themes.'],
  ['/keybindings', 'Open keyboard shortcuts for editing.'],
  ['/terminal-setup', 'Bind Shift+Enter for newlines in supported terminals.'],
  ['/vim', 'Toggle Vim insert/command editing modes.'],
  ['/voice', 'Toggle push-to-talk voice dictation.'],
  ['/chrome', 'Configure Cursor in Chrome browser integration.'],
  ['/add-dir <path>', 'Add another working directory the Agent can access.'],
  ['/agents', 'Create or manage custom subagent configurations.'],
  ['/btw <question>', 'Ask a side question without adding to chat history.'],
  ['/color [color]', 'Set the Agent prompt bar color for this session.'],
  ['/mobile', 'QR code for Cursor mobile app (aliases: /ios, /android).'],
  ['/insights', 'Generate a local HTML report of recent session usage.'],
  ['/install-github-app', 'Install Cursor GitHub App and optional Actions setup.'],
  ['/install-slack-app', 'Install the Cursor Slack integration.'],
  ['/pr-comments [PR]', 'Fetch comments from a GitHub pull request.'],
  ['/privacy-settings', 'View or update privacy settings on cursor.com.'],
  ['/passes', 'Share a free week of Cursor when your account is eligible.'],
  ['/extra-usage', 'Configure extra usage when rate limits block requests.'],
  ['/open', 'Open the repo Git root in Cursor (CLI alias: /cursor).'],
  ['/about', 'CLI: version, system, and account info copied to clipboard.'],
  ['/shell [command]', 'Enter shell mode in CLI (aliases: /sh, /run).'],
  ['/line-numbers', 'Toggle line numbers in code blocks in the transcript.'],
  ['/show-thinking', 'Toggle visibility of extended thinking blocks.'],
  ['/batch <instruction>', 'Bundled skill: parallel work across worktrees for large refactors.'],
  ['/cursor-api', 'Bundled skill: Cursor API reference for your project language.'],
  ['/simplify [focus]', 'Bundled skill: review recent edits for cleanup and simplification.'],
  ['/loop [interval] [prompt]', 'Bundled skill: repeat a prompt on an interval while the session is open.'],
  ['.cursor/skills/<name>/SKILL.md', 'Recommended custom slash command: skill with frontmatter and instructions.'],
  ['.cursor/commands/<name>.md', 'Legacy custom command file; skills take precedence if names collide.'],
  ['/plugin-name:command', 'Run a command contributed by an installed Cursor plugin.'],
  ['/mcp__server__prompt', 'Invoke an MCP server prompt exposed as a slash command.'],
  ['@filename', 'Attach file context in Agent input (@-mentions).'],
  ['@Docs', 'Attach indexed documentation or rules from Cursor Docs context.'],
];

function cursorCommandTest([command, summary]: CommandLine): CommandPracticeTest {
  return {
    name: command.length > 42 ? command.slice(0, 39) + '…' : command,
    text: `${command}\n${summary}`,
    explanation: {
      whatItDoes: summary,
      typicalUse:
        'Type at the start of a Cursor Agent message (IDE chat or CLI). Skills and plugin commands also appear when you type /.',
    },
  };
}

export const aiCursorCommands: CommandPracticeTest[] = CURSOR_COMMAND_LINES.map(cursorCommandTest);