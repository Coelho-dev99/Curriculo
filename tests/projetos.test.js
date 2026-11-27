const test = require('node:test');
const assert = require('node:assert');
const { renderProjetos } = require('../projetos.js');

const GITHUB = 'https://github.com/Coelho-dev99';

test('lista vazia mostra mensagem de andamento', () => {
  const html = renderProjetos([]);
  assert.ok(html.includes('Projetos em andamento'));
  assert.ok(html.includes(GITHUB));
  assert.ok(!html.includes('<article'));
});

test('projeto completo vira card', () => {
  const html = renderProjetos([{
    nome: 'Portal Lab',
    descricao: 'Loja virtual',
    tecnologias: ['Flask', 'PostgreSQL'],
    repo: 'https://github.com/Coelho-dev99/Portallab',
    demo: 'https://exemplo.com'
  }]);
  for (const trecho of [
    'Portal Lab', 'Loja virtual', 'Flask', 'PostgreSQL',
    'href="https://github.com/Coelho-dev99/Portallab"',
    'href="https://exemplo.com"'
  ]) {
    assert.ok(html.includes(trecho), `faltou: ${trecho}`);
  }
});

test('campos opcionais ausentes', () => {
  let html;
  assert.doesNotThrow(() => {
    html = renderProjetos([{
      nome: 'Só o básico',
      descricao: 'Sem extras',
      repo: 'https://github.com/Coelho-dev99/basico'
    }]);
  });
  assert.ok(!html.includes('undefined'));
});

test('escapa HTML', () => {
  const html = renderProjetos([{
    nome: '<script>x</script>',
    descricao: 'a & b "c"',
    repo: 'https://github.com/Coelho-dev99/x'
  }]);
  assert.ok(html.includes('&lt;script&gt;'));
  assert.ok(html.includes('a &amp; b'));
  assert.ok(!html.includes('<script>'));
});

test('rejeita link não http(s)', () => {
  const html = renderProjetos([{
    nome: 'Malicioso',
    descricao: 'teste',
    repo: 'javascript:alert(1)'
  }]);
  assert.ok(!html.includes('javascript:'));
});

test('imagem local aparece com texto alternativo', () => {
  const html = renderProjetos([{
    nome: 'Dash', descricao: 'd', repo: 'https://github.com/a/b',
    imagem: 'imagens/dash.png'
  }]);
  assert.ok(html.includes('src="imagens/dash.png"'));
  assert.ok(html.includes('alt="Dash"'));
});

test('rejeita imagem insegura', () => {
  for (const imagem of ['javascript:alert(1)', '../segredo.png', '/etc/passwd', 'x" onerror="alert(1)']) {
    const html = renderProjetos([{ nome: 'X', descricao: 'Y', repo: 'https://github.com/a/b', imagem }]);
    assert.ok(!html.includes('<img'), imagem);
  }
});

test('lista com projetos também traz link para todos os repositórios', () => {
  const html = renderProjetos([{
    nome: 'A',
    descricao: 'b',
    repo: 'https://github.com/Coelho-dev99/a'
  }]);
  assert.ok(html.includes(GITHUB));
});
