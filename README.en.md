# coding-standards

[Português](README.md) | **English**

This repository holds the commit standard I use in my projects. It follows [Conventional Commits](https://www.conventionalcommits.org/en/v1.0.0/), a convention that gives messages a single format and makes clear, right in the title, what each commit did.

With an organized history, it is easier to review a change, find when something was altered and create releases. The repository includes the description of the format, a hook that validates messages and a skill that lets AI agents follow the same standard.

## Message format

```text
type(optional scope): description
```

- `type` - One of the [types](#commit-types) below, such as `feat` or `fix`.
- `(scope)` - Optional. Names the affected area, as in `feat(auth): ...`.
- `!` - Optional. Marks a breaking change, as in `feat(api)!: ...`.
- `description` - Short summary of what was done, in English and lowercase. The whole title has up to 72 characters.

Example: `feat(auth): add login page`

## Commit types

| Type | When to use it | Example |
|---|---|---|
| `feat` | New feature | `feat(auth): add login page` |
| `fix` | Bug fix | `fix(api): handle empty response` |
| `docs` | Documentation | `docs: update setup steps` |
| `test` | Adding or adjusting tests | `test(auth): cover expired token` |
| `refactor` | Code improvement with no change in behavior | `refactor(api): extract date helper` |
| `perf` | Performance improvement | `perf(db): add index to orders` |
| `style` | Code formatting | `style: sort imports` |
| `build` | Dependencies and packaging | `build: upgrade spring boot` |
| `ci` | Continuous integration | `ci: run tests on pull requests` |
| `chore` | Maintenance tasks | `chore: update .gitignore` |
| `revert` | Reverting an earlier commit | `revert: add login page` |

## Validation with the hook

The [`hooks/commit-msg`](hooks/commit-msg) script runs on every `git commit` and blocks messages outside the format. It only needs Git and Bash.

```bash
git clone https://github.com/pedroschell/coding-standards
cp coding-standards/hooks/commit-msg your-project/.git/hooks/commit-msg
```

Example of a blocked message (the hook replies in Portuguese):

```text
$ git commit -m "Redesign app"
Título fora do padrão: Redesign app
Use tipo(escopo): descrição, em minúsculo e sem ponto final.
Tipos: feat, fix, refactor, perf, docs, test, style, build, ci, chore, revert
```

The hook tests run on GitHub Actions on every push. To run them on your machine, with Node.js 22 or newer, use `npm test`.

## Skill for AI agents

The repository also works as a Claude Code skill. Once installed, the agent follows this commit standard and my [code guide](docs/code-style.en.md).

```bash
git clone https://github.com/pedroschell/coding-standards ~/.claude/skills/coding-standards
```

## Credits

Based on [padroes-de-commits](https://github.com/iuricode/padroes-de-commits) by Iuri Silva (MIT).

## License

[MIT](LICENSE)
