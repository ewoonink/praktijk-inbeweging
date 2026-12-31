# shadcn-svelte customizations

**There are currently no customizations. Every component in \
`src/lib/components/ui/` is vanilla shadcn-svelte.**

This document is the register of deliberate patches on top of the \
shadcn-svelte registry. It is empty on purpose — add an entry only \
when a component is actually changed.

---

## Why this register exists

shadcn-svelte components are vendored into `src/lib/components/ui/` — \
they live in the repo, not in `node_modules`. Running \
`npx shadcn-svelte@latest add <component> --overwrite` (or a future \
`update` command) replaces those files with the registry version, \
and any local patch is silently lost.

So every change to a file under `src/lib/components/ui/` carries a \
cost that is paid later, by whoever next regenerates that component. \
This register is what makes that cost payable: it records what was \
changed, why, and exactly how to put it back.

## Before you patch a UI component

1. Check whether the change can live in a wrapper component in \
   `src/lib/components/` instead. A wrapper survives regeneration; a \
   patch does not. This is almost always the better option.
2. If it genuinely has to go into `src/lib/components/ui/`, tell the \
   user first: explain that it is a customization, that it costs an \
   extra step on the next shadcn-svelte update (re-apply the patch, \
   or accept the registry default), and ask for explicit permission.
3. Only after permission is given, make the change and add an entry \
   below.

## Entry format

Number entries sequentially and never renumber existing ones. \
Each entry uses this structure:

````markdown
## <n>. <short imperative header>

**File:** `src/lib/components/ui/<component>/<file>.svelte`

**Why:** what forced the patch — the concrete requirement it serves,
and why a wrapper could not solve it.

### Before (vanilla)

```svelte
<!-- the registry version of the changed fragment -->
```

### After (with patch)

```svelte
<!-- the patched version -->
```

**Diff summary:** one or two lines naming what actually moved, so the
patch can be recognised without reading both blocks.
````

Keep the **Before (vanilla)** snippet limited to the fragment that \
changes — not the whole file. It is there to be diffed against a \
freshly generated component, so it has to match the registry exactly \
at the time of writing.

## Keeping this file honest

When a component is regenerated and a patch is deliberately dropped \
rather than re-applied, remove its entry instead of leaving it in \
place. An entry that describes a patch which is no longer in the code \
is worse than no entry at all: it tells the next reader to preserve \
something that isn't there.

Record the date and registry state you last verified against at the \
top of this section when the first entry is added.

---

## Customizations

_None yet._
