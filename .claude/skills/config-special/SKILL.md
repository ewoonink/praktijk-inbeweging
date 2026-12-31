---
name: config-special
description: Set up the default settings in the user-level settings
user-invocable: true
disable-model-invocation: true
---

CRITICAL: Use AskUserQuestion tool here only with labels, no descriptions and no extra options. An empty answer means nothing was checked. An empty answer is valid.

**Step 1.** Ask the user which of the following recommended settings they want (with checkboxes):
- model/effort opus high
- workflows disabled
- autoCompact enabled
- tui fullscreen

The question tool allows at most 4 options per question, so split the servers over multi-select questions.\
If all keys already have these values, do not ask and skip this step.

Add to `~/.claude/settings.json` if selected by user:
```json
{
  "model": "opus",
  "modelSettings": {
    "opus": {
      "effortLevel": "high"
    }
  },
  "enableWorkflows": false,
  "autoCompactEnabled": true,
  "tui": "fullscreen"
}
```
- If `~/.claude/settings.json` does not exist, create it.
- Leave all other keys unchanged. Merge nested objects such as `permissions` and `modelSettings` key by key.

**Step 2.** Ask the user in one multi-select question: `Which Claude Chat (claude.ai) features do you want to enable in Claude Code?`, with these options:
- Claude Chat (claude.ai) Skills
- Claude Chat (claude.ai) Plugins

Write each feature to `~/.claude/settings.json` as a boolean. `true` if it was checked, `false` if not. For example, with only skills checked:
```json
{
  "syncClaudeAiSkills": true,
  "syncClaudeAiPlugins": false
}
```
Leave all other keys unchanged.

**Step 3.** Tell the user which settings were added or changed, that they apply to every project because they are user-level, and that they take effect after 
restarting the Claude Code session. Keep it as short as possible.
