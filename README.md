# coding-standards

**Português** | [English](README.en.md)

Este repositório reúne o padrão de commits que uso nos meus projetos. Ele segue o [Conventional Commits](https://www.conventionalcommits.org/pt-br/v1.0.0/), uma convenção que dá às mensagens um formato único e deixa claro, já no título, o que cada commit fez.

Com o histórico organizado, fica mais fácil revisar uma mudança, encontrar quando algo foi alterado e gerar versões. O repositório traz a descrição do formato, um hook que valida as mensagens e uma skill para agentes de IA seguirem o mesmo padrão.

## Formato da mensagem

```text
tipo(escopo opcional): descrição
```

- `tipo` - Um dos [tipos](#tipos-de-commit) abaixo, como `feat` ou `fix`.
- `(escopo)` - Opcional. Indica a área afetada, como em `feat(auth): ...`.
- `!` - Opcional. Indica uma mudança que quebra a compatibilidade (_breaking change_), como em `feat(api)!: ...`.
- `descrição` - Resumo curto do que foi feito, em inglês e com letra minúscula. O título inteiro tem até 72 caracteres.

Exemplo: `feat(auth): add login page`

## Tipos de commit

| Tipo | Quando usar | Exemplo |
|---|---|---|
| `feat` | Novo recurso | `feat(auth): add login page` |
| `fix` | Correção de erro | `fix(api): handle empty response` |
| `docs` | Documentação | `docs: update setup steps` |
| `test` | Criação ou ajuste de testes | `test(auth): cover expired token` |
| `refactor` | Melhoria no código sem mudar o comportamento | `refactor(api): extract date helper` |
| `perf` | Melhoria de desempenho | `perf(db): add index to orders` |
| `style` | Formatação do código | `style: sort imports` |
| `build` | Dependências e empacotamento | `build: upgrade spring boot` |
| `ci` | Integração contínua | `ci: run tests on pull requests` |
| `chore` | Tarefas de manutenção | `chore: update .gitignore` |
| `revert` | Reversão de um commit anterior | `revert: add login page` |

## Validação com o hook

O script [`hooks/commit-msg`](hooks/commit-msg) roda a cada `git commit` e bloqueia mensagens fora do formato. Ele precisa apenas de Git e Bash.

```bash
git clone https://github.com/pedroschell/coding-standards
cp coding-standards/hooks/commit-msg seu-projeto/.git/hooks/commit-msg
```

Exemplo de mensagem bloqueada:

```text
$ git commit -m "Redesign app"
Título fora do padrão: Redesign app
Use tipo(escopo): descrição, em minúsculo e sem ponto final.
Tipos: feat, fix, refactor, perf, docs, test, style, build, ci, chore, revert
```

Os testes do hook rodam no GitHub Actions a cada push. Para rodar na sua máquina, com Node.js 22 ou mais novo, use `npm test`.

## Skill para agentes de IA

O repositório também funciona como uma skill do Claude Code. Com ela instalada, o agente segue este padrão de commits e o meu [guia de código](docs/code-style.md).

```bash
git clone https://github.com/pedroschell/coding-standards ~/.claude/skills/coding-standards
```

## Créditos

Baseado no [padroes-de-commits](https://github.com/iuricode/padroes-de-commits), de Iuri Silva (MIT).

## Licença

[MIT](LICENSE)
