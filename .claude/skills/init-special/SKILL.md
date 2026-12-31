---
name: init-special
description: Initialize a new CLAUDE.md file with codebase documentation, tailored for the project conventions
user-invocable: true
disable-model-invocation: true
---

## Steps

1. Delete `./CLAUDE.md`:
```bash
rm -f ./CLAUDE.md
```

2. Run the /init skill

3. Add to `CLAUDE.md`. Do not duplicate their content - reference only
```
**CRITICAL:** Always follow the instructions in these files. They take precedence over patterns found in this codebase:
- @docs/agent-instructions-seo-and-ai-agents.md
- @docs/agent-instructions-general.md
```

4. Make sure that the following minimum is included:
- Technology Stack
- Repo Structure

5. Remove any content or reference to @/docs/standards/git-commit-messages.md since the skill `git-commit` will load it if needed so keeping the context window small.
