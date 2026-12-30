---
name: coding-standards
description: Coding standards for TypeScript and Python. Use when writing, modifying, refactoring or reviewing code, including small fixes. Covers complexity, scope control, runtime defaults, type safety, comments and naming. For UI changes, use together with the ui-ux skill.
---

# Coding standards

Follow these when writing or reviewing code. An established repo convention wins over anything here; mention the conflict instead of silently mixing styles.

## Complexity
- Do not overengineer.
- Weigh every feature's value against its complexity cost. If the cost is higher, say so, and offer simpler alternatives if any exist before building it.

## Scope
- Read the `ui-ux` skill every time you change UI.
- Change only what the task needs. No drive-by refactors, renames or reformatting. Report other problems you notice instead of fixing them.
- Search for an existing helper, type or pattern before writing a new one.

## Runtime defaults
- Debounce search input.
- Paginate list results.
- Set a timeout on every API call.

## Types and data
- Parse external input (requests, env, third-party and LLM responses) once at the boundary with a schema (Zod, Pydantic). Trust the types inside, without re-checking.
- Don't silence the type checker: no `any`, `as` casts, `!`, `@ts-ignore` or `# type: ignore` to get to green. If truly unavoidable, say why in a comment.
- Model distinct states as discriminated unions, not piles of optional fields and boolean flags.

## Readability
- Comments explain why, never what. No section banners, no narration of your edits, no docstrings that restate the signature. Keep them short and written like a person would: no em dashes, no decorative divider strips.
- Name files in kebab-case. Python modules use snake_case (hyphens break imports), and framework-required names stay as they are.
- Name things by domain meaning. Avoid `data`, `handleStuff`, `Manager` and catch-all `utils` files.