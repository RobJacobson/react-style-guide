# React project style guides

These guides define shared conventions for first-party React, React Native, and TypeScript projects:

- [Coding style](coding-style.md) covers source, tests, examples, comments, and review.
- [Markdown and project documentation style](documentation-style.md) covers source layout and a curated directory tree. The [technical-writing skill](https://github.com/riekelt/technical-writer/blob/main/plugins/technical-writer/skills/technical-writing/SKILL.md) owns substantive technical prose.
- [Default architecture](default-architecture.md) covers stack choices for new apps and requested architecture changes.

## Project structure

```text
react-style-guide/            # Repository root (0)
├── coding-style.md           # First-party code conventions (1)
├── default-architecture.md   # Default project stack (1)
├── documentation-style.md   # Markdown conventions (1)
├── oxlint-config.mjs         # Shared Vite+ lint preset and custom rules (1)
├── tests/                    # Lint policy fixtures (1)
│   └── lint-policy.test.mjs   # Runs Vite+ against passing and failing examples (2)
└── vite.config.mjs           # Loads the preset for this repository (1)
```

## Lint preset

Add the tagged release as a dev dependency in a project that uses Vite+ 1.10 or later in the Vite+ 1.x series.

```sh
bun add --dev 'github:RobJacobson/react-style-guide#v0.2.0'
```

Import `oxlintConfig` from `@robjacobson/react-style-guide/oxlint` and add it to `lint.extends`. Set `lint.env` and `lint.ignorePatterns` from the preset, then add any local settings and file overrides. Use this repository's [Vite+ config](vite.config.mjs) as an example.

Run `bun install --frozen-lockfile`, `bun run lint`, and `bun run test` in this repository when you change the preset. Tag the verified commit with the version in [package.json](package.json), then update the Git tag and lockfile in each consumer.

## Project instructions

Projects adopt a tagged release by linking the applicable guides from their `AGENTS.md`. Local instructions may add domain rules, framework-required exceptions, and scoped migration notes.

Projects should reference the [Ponytail skill](https://github.com/DietrichGebert/ponytail/blob/main/skills/ponytail/SKILL.md) separately in `AGENTS.md` for task scope and verification. Where its advice about comments or small helpers differs, follow this guide for code style.
