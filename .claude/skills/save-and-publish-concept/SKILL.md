---
name: save-and-publish-concept
description: git commit current changes using commit standards and push to remote
user-invocable: true
disable-model-invocation: false
---

## Steps

1. Make sure you are on the `concept` branch and that there are changes to commit. If there are no changes, inform the user and abort. If you are not on the `concept` branch, switch to the `concept` branch first and check for changes. If there are no changes, inform the user and abort.

2. **Analyze Changes Thoroughly**:

- Execute `git status` to identify all modified, untracked, added, and deleted files
- Run `git diff` to understand the nature and scope of changes

3. **Apply Commit Standards**: see the section **Commit Standards** below

4. **Create Meaningful Commit Messages**

- The message should clearly describe WHAT changed and WHY (if not obvious)
- Be specific enough that someone reading the git log understands the change
- NEVER add "Generated with Claude Code"
- NEVER add "Co-Authored-By: Claude"

5. **Execute Commits Properly**:

- Stage all changes including untracked files: `git add -A`
- Commit using a heredoc to preserve multi-line messages:
  ```
  git commit -m "$(cat <<'EOF'
  scope(type): subject

  optional body
  EOF
  )"
  ```
- Confirm successful commit execution including the commit hash and seperate show the full commit message
- Before pushing, run `git pull --rebase origin concept`. Esther commits to `concept` too, through Sveltia CMS (`content, cms(feat): …`), so the remote branch can have commits the local one lacks, and the push would be refused. If the rebase stops on a conflict, stop, show the conflicting files and explain; do not resolve a conflict in her text on your own.
- If successful push to remote with `--set-upstream`
- If commit fails, explain the error and suggest solutions
- If no changes are staged/modified, inform the user clearly

## Commit Standards

When creating commits, follow these conventions for how commit messages are written.

The **purpose** is to facilitate good communication between team members, making code reviews and searching for specific commits easier. A derived goal is to promote consistency in commit history.

A commit message generally looks like:

```
<scope [, optional subscope, optional wip]>(type): message

[optional: body with more information]...
...
```

### Scope

For `scope`, we use the domain or feature area of the application (e.g., `auth`, `billing`, `users`, `orders`, `reports`, `api`). For cross-cutting changes, use infrastructure scopes like `deps`, `ci`, `docker`, or `config`.

### Subscope

If it's useful for your commit, you can optionally narrow the scope with a more specific area within the domain (e.g., `billing, invoices` or `users, roles`).

_Specifying a scope is mandatory. Using a subscope is optional._

### WIP (Work in Progress)

In practice, it often happens that you need to switch branches for a review or to 'work on something else temporarily'. At the same time, there may already be changes in your current branch. Git offers two ways to solve this:

- `git stash` - to temporarily 'park' your changes, work elsewhere, and then un-stash later. See the [git stash documentation](https://git-scm.com/docs/git-stash) if needed. Not everyone likes working with stashes.
- `wip` - perform a commit where you place `wip` in the commit message. Then at least your changes are safely stored centrally and you can switch branches. After you return, you can continue where you left off. Advantage: your work is safe. Disadvantage: you get a series of extra commits.
  For those performing a Code Review, or later searching for a specific change in the commits, `wip` is an indication that the commit can be ignored because there are no 'important' changes in it.

Some prefer working with stashes, others prefer extra commits. This is personal preference. If you want to save a temporary change in git, at least use the `wip` designation in the commit message.

### Type

For `type`, we use:

- `(fix)` - a bugfix in the code compared to earlier versions.
- `(refactor)` - an improvement in the code compared to earlier versions.
- `(feat)` - a feature as described in the ticket has been implemented.
- `(chore)` - a maintenance task that is otherwise irrelevant to the code's functionality (such as removing comments or blank lines).
- `(test)` - if the commit is (primarily) about unit tests for a ticket/issue.

_Specifying a type is mandatory._

If you want to use a type designation that is NOT mentioned above, discuss this with the team first. This can be done online. This skill can then be expanded.

The purpose is to prevent a proliferation of types, which would undermine the consistency achieved with conventional commits.

### Message

After the scope and type comes a colon and a message. The message describes in a few words what the fix, feature, maintenance, or other was about:

`: this is the message`

_Specifying a message is mandatory._

Write commit messages in present tense. Not past tense. So:

`: update to current version`

And not:

`: updated to current version`

### Body

Below `message` you can insert a blank line with 2 x Enter. After that, you write any details for this commit. This is not mandatory, but often clarifying. Both for your colleagues and for yourself in the future ("What did I do back then?").

This is the body of your commit message. It is always optional.

### Order

By maintaining the order `scope, subscope, (type): ...`, the structure of the repo is followed. After all, you often look at changes in a folder.

For consistency, preferably write everything in lowercase. You don't need to place a period at the end of the sentence.

### Finally

We have been inspired by [Conventional Commits 1.0.0](https://www.conventionalcommits.org/en/v1.0.0/). We use a subset of these guidelines.
