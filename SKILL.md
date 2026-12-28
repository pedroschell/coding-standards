---
name: coding-standards
description: Padrão de código e de commits. Use antes de escrever ou revisar código em JavaScript, TypeScript ou Java, e antes de escrever qualquer mensagem de commit ou título de pull request.
---

# coding-standards

Leia só o que a tarefa pede:

- Commit ou título de pull request: seções "Formato da mensagem" e "Tipos de commit" do [README.md](README.md)
- Código novo ou revisão de código: [docs/code-style.md](docs/code-style.md)

## Como aplicar

1. Se o projeto já tem um padrão próprio documentado, ele vale mais que este.
2. Em arquivo existente, siga o estilo do arquivo. Não reescreva código fora da tarefa para encaixar no padrão.
3. Antes de propor um commit, separe as mudanças por assunto e escreva um título para cada uma. Use o verbo no imperativo (`add`, não `added`) e diga o que mudou, não a ocasião.
4. Confira o título com o hook. Sem saída, está dentro do padrão:

```bash
printf 'feat(api): add sync endpoint\n' > /tmp/titulo && bash hooks/commit-msg /tmp/titulo
```

5. Ao revisar, cite a regra e mostre como o trecho ficaria. Preferência que não está escrita aqui não é defeito.
