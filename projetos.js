const GITHUB_URL = 'https://github.com/Coelho-dev99';

function escapar(texto) {
  return String(texto == null ? '' : texto)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function linkSeguro(url) {
  const u = String(url == null ? '' : url).trim();
  return /^https?:\/\//i.test(u) ? escapar(u) : '';
}

// Aceita http(s) ou caminho relativo simples (ex.: imagens/dash.png), sem "..".
function imagemSegura(src) {
  const u = String(src == null ? '' : src).trim();
  if (/^https?:\/\//i.test(u)) return escapar(u);
  return /^[\w\-./]+$/.test(u) && !u.includes('..') && !u.startsWith('/') ? escapar(u) : '';
}

function renderProjeto(p) {
  const imagem = imagemSegura(p.imagem);
  const tecnologias = Array.isArray(p.tecnologias) ? p.tecnologias : [];
  const chips = tecnologias.map(t => `<span class="chip">${escapar(t)}</span>`).join('');
  const repo = linkSeguro(p.repo);
  const demo = linkSeguro(p.demo);
  const links = [
    repo ? `<a class="btn" href="${repo}" target="_blank" rel="noopener">Repositório</a>` : '',
    demo ? `<a class="btn primary" href="${demo}" target="_blank" rel="noopener">Demo</a>` : ''
  ].join('');
  return `<article class="card">
  ${imagem ? `<img class="projeto-img" src="${imagem}" alt="${escapar(p.nome)}" loading="lazy">` : ''}
  <h3>${escapar(p.nome)}</h3>
  <p>${escapar(p.descricao)}</p>
  ${chips ? `<div class="chips">${chips}</div>` : ''}
  ${links ? `<div class="links" style="margin-top:14px">${links}</div>` : ''}
</article>`;
}

function renderProjetos(projetos) {
  const lista = Array.isArray(projetos) ? projetos : [];
  const corpo = lista.length
    ? `<div class="grid">${lista.map(renderProjeto).join('')}</div>`
    : `<div class="card"><h3>Projetos em andamento</h3><p>Estou desenvolvendo projetos de dados e Python. Acompanhe no GitHub.</p></div>`;
  return `${corpo}
<p style="margin-top:8px"><a href="${GITHUB_URL}" target="_blank" rel="noopener">Ver todos no GitHub →</a></p>`;
}

async function carregarProjetos(url, alvo) {
  let lista = [];
  try {
    const resposta = await fetch(url);
    const dados = await resposta.json();
    if (Array.isArray(dados)) lista = dados;
  } catch (e) {
    lista = [];
  }
  alvo.innerHTML = renderProjetos(lista);
}

if (typeof module !== 'undefined') module.exports = { renderProjetos };
