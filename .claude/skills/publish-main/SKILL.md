---
name: publish-main
description: Publish main website
user-invocable: true
disable-model-invocation: true
---

## Steps

1. Switch to branch `concept`. Check that it has no uncommitted changes and no untracked files. If it has, run the `/save-and-publish-concept` skill first, to commit and push them to `concept`.

2. Bring `concept` up to date: `git fetch origin`, then on `concept` run `git pull --rebase origin concept`. Esther commits to `concept` through Sveltia CMS; without this, the merge below would publish the local `concept` without her changes. If the rebase stops on a conflict, stop and explain.

3. Compare `concept` with `origin/main`. If `concept` has no commits that `main` lacks, inform the user "There are no changes to publish" and abort. If `main` has commits that `concept` lacks, inform the user "There is something wrong, inform Herman about this issue" and abort.

4. Switch to `main`, run `git pull origin main`, merge `concept` into `main`, and push `main`.

5. Switch back to `concept`.
