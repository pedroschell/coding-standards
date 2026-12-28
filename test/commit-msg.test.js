import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { test } from 'node:test';

const HOOK = path.resolve('hooks/commit-msg');

/** Roda o hook com a mensagem informada, como o git faz, e devolve o código de saída e o texto. */
function rodarHook(mensagem) {
    const pasta = fs.mkdtempSync(path.join(os.tmpdir(), 'commit-msg-'));
    const arquivo = path.join(pasta, 'COMMIT_EDITMSG');
    fs.writeFileSync(arquivo, mensagem);

    const resultado = spawnSync('bash', [HOOK, arquivo], { encoding: 'utf8' });
    fs.rmSync(pasta, { recursive: true });

    return { codigo: resultado.status, texto: resultado.stdout };
}

const ACEITOS = [
    'chore: initial commit',
    'feat(api): add sync endpoint',
    'feat(api)!: rename sync fields',
    'fix(sync): keep edits made during upload',
    'docs: update README',
    'Merge pull request #1 from user/branch',
    'Revert "feat(api): add sync endpoint"',
];

const RECUSADOS = [
    ['sem tipo', 'Redesign app'],
    ['tipo fora da lista', 'init: start project'],
    ['tipo em maiúsculo', 'Feat: add login page'],
    ['descrição em maiúsculo', 'feat: Add login page'],
    ['sem espaço depois dos dois-pontos', 'feat:add login page'],
    ['escopo vazio', 'feat(): add login page'],
    ['ponto final', 'fix: reject expired token.'],
    ['sem descrição', 'feat: '],
    ['mensagem vazia', ''],
];

for (let i = 0; i < ACEITOS.length; i++) {
    const titulo = ACEITOS[i];

    test('aceita "' + titulo + '"', function () {
        const resultado = rodarHook(titulo + '\n');

        assert.equal(resultado.codigo, 0, resultado.texto);
    });
}

for (let i = 0; i < RECUSADOS.length; i++) {
    const motivo = RECUSADOS[i][0];
    const titulo = RECUSADOS[i][1];

    test('recusa título: ' + motivo, function () {
        const resultado = rodarHook(titulo + '\n');

        assert.equal(resultado.codigo, 1);
        assert.match(resultado.texto, /Título fora do padrão/);
    });
}

test('aceita 72 caracteres e recusa 73', function () {
    const inicio = 'feat: ';
    const noLimite = inicio + 'a'.repeat(72 - inicio.length);

    assert.equal(rodarHook(noLimite).codigo, 0);

    const resultado = rodarHook(noLimite + 'a');
    assert.equal(resultado.codigo, 1);
    assert.match(resultado.texto, /73 caracteres/);
});

test('ignora as linhas de comentário do git', function () {
    const resultado = rodarHook('# Escreva a mensagem\n\nfix: reject expired token\n');

    assert.equal(resultado.codigo, 0, resultado.texto);
});
