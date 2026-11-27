# Currículo online – Marcio Eduardo

Página única com currículo e portfólio de projetos, hospedada no GitHub Pages.

## Publicar no GitHub Pages

1. No GitHub, crie um repositório **público** (sugestão: `curriculo`).
2. Envie os arquivos: `index.html`, `projetos.js`, `projetos.json`, `foto.jpg` e este `README.md`. (No site do GitHub: **Add file → Upload files**.)
3. Vá em **Settings → Pages**. Em *Build and deployment*, escolha **Deploy from a branch**, branch `main` e pasta `/ (root)`, e salve.
4. Em um ou dois minutos o site fica em `https://coelho-dev99.github.io/curriculo/` (troque `curriculo` pelo nome do seu repositório).

## Fixar o link no seu GitHub

- Na página do repositório, clique na engrenagem ao lado de **About** e cole o endereço do site em **Website**.
- No seu perfil, use **Customize your pins** para fixar o repositório.
- Opcional: coloque o mesmo endereço no campo **Website** do seu perfil.

## Editar a página

- **Direto no GitHub:** abra o arquivo, clique no lápis (Edit this file), altere e clique em **Commit changes**. O site atualiza sozinho.
- **Textos do currículo:** `index.html`.
- **Cor de destaque:** no começo do `index.html`, troque o valor de `--accent`.
- **Foto:** substitua `foto.jpg` mantendo o nome.

## Adicionar um projeto

Abra `projetos.json` e acrescente um bloco como este (separe os projetos por vírgula; `tecnologias`, `demo` e `imagem` são opcionais):

```json
[
  {
    "nome": "Portal Lab",
    "descricao": "Loja virtual feita com Flask e PostgreSQL.",
    "tecnologias": ["Python", "Flask", "PostgreSQL"],
    "imagem": "imagens/portal-lab.png",
    "repo": "https://github.com/Coelho-dev99/Portallab",
    "demo": "https://exemplo.com"
  }
]
```

Para a `imagem`, coloque o print na pasta `imagens/` e use o caminho `imagens/nome-do-arquivo.png`.

Enquanto a lista estiver vazia (`[]`), a página mostra "Projetos em andamento".

## Ver no computador antes de publicar

Abrir o `index.html` com dois cliques mostra o currículo, mas **não carrega os projetos** (o navegador bloqueia a leitura do `projetos.json` nesse modo). Para ver tudo:

```bash
python3 -m http.server
```

e abra `http://localhost:8000`.

## Testes

```bash
node --test
```
