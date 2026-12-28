# Guia de código

**Português** | [English](code-style.en.md)

Uso estas regras em JavaScript, TypeScript e Java. A ideia por trás de todas é a mesma: quem abre o arquivo pela primeira vez deve entender o que ele faz lendo de cima para baixo, uma decisão por vez.

## 1. `if` explícito no lugar do ternário

```js
// Evito
const frete = pedido.total > 200 ? 0 : cliente.assinante ? 10 : 25;

// Prefiro
let frete = 25;
if (cliente.assinante) {
    frete = 10;
}
if (pedido.total > 200) {
    frete = 0;
}
```

**Por quê:** cada condição fica em uma linha, aceita um ponto de parada no depurador e aparece sozinha no diff quando muda.

## 2. Chaves e quebra de linha sempre

```js
// Evito
if (!usuario) return null;

// Prefiro
if (!usuario) {
    return null;
}
```

**Por quê:** acrescentar uma segunda linha ao bloco não muda o comportamento por acidente.

## 3. Laço no lugar de cadeia

```js
// Evito
const total = itens.filter(i => i.ativo).map(i => i.preco * i.quantidade).reduce((a, b) => a + b, 0);

// Prefiro
let total = 0;
for (let i = 0; i < itens.length; i++) {
    const item = itens[i];
    if (item.ativo) {
        total = total + item.preco * item.quantidade;
    }
}
```

**Por quê:** a regra inteira fica visível em um bloco só, e a lista é percorrida uma vez.

## 4. Um nome para cada passo

```js
// Evito
if (sessao.criadaEm + 30 * 60 * 1000 < Date.now() && !sessao.lembrar) {
    encerrar(sessao);
}

// Prefiro
const TRINTA_MINUTOS_EM_MS = 30 * 60 * 1000;

const expiraEm = sessao.criadaEm + TRINTA_MINUTOS_EM_MS;
const expirou = expiraEm < Date.now();
if (expirou && !sessao.lembrar) {
    encerrar(sessao);
}
```

**Por quê:** o nome explica a intenção, e a condição passa a ser lida como uma frase.

## 5. Regra de negócio separada de rede e banco

A função que decide não busca nem grava. Ela recebe os dados e devolve o resultado.

```js
// Regra: testável sem banco e sem internet
export function calcularMulta(fatura, hoje) {
    if (hoje <= fatura.vencimento) {
        return 0;
    }

    return fatura.valor * 0.02;
}
```

**Por quê:** a regra é testada em milissegundos, e trocar o banco ou a API não mexe nela.

## 6. O erro diz o que fazer

```js
// Evito
throw new Error('Arquivo inválido');

// Prefiro
throw new Error('credentials.json não encontrado. Baixe o cliente OAuth no Google Cloud.');
```

**Por quê:** quem recebe a mensagem consegue resolver sem abrir o código.

## 7. Comentário curto, e só quando acrescenta

Uma linha acima da função diz o que ela faz. Dentro dela, comento apenas o motivo de uma decisão que não é óbvia.

**Por quê:** comentário que repete o código envelhece e passa a mentir.

## 8. Mudança pequena

Altero só o que a tarefa pede e sigo o estilo do arquivo. Não crio abstração para um uso que ainda não existe.

**Por quê:** mudança pequena é revisada de verdade e fácil de desfazer.

## Exceções

- **Listas em JSX** usam `map`, como a documentação do React ensina.
- **Arquivo existente** com outro estilo mantém o dele. O padrão vale para código novo.
- **Desempenho medido** vence o estilo, com um comentário dizendo o que foi medido.
