# Artis, site

Site estático em duas partes, publicadas juntas na pasta `out/`:

- Next.js (`src/`): home, `/como-funciona`, `/planos`, `/contato`, `/privacidade`, `/termos` e `/fontes`.
- Astro (`conteudo/`): `/blog` e `/documentacao`. Os textos são arquivos `.md` em `conteudo/src/content/`.

O `build` gera o Next, depois o Astro, e `scripts/juntar.ts` copia o segundo para `out/`. O painel não começou.
`npm run dev` sobe só o Next; blog e documentação rodam com `npm run dev:conteudo`.

```sh
nvm use          # ou: fnm use (Node 24)
npm ci
npm run build:local && npm run serve   # http://127.0.0.1:4173
```

- Testes: `npm test` e, depois do build, `npm run test:site`. Lint: `npm run lint`.
- Responsável, e-mail, telefone, cidade, data da publicação e ícone: `src/config/site.ts`.
- Preços, limites e nomes dos planos: `src/config/planos.ts`. Enquanto `confirmados` for `false`, a tela mostra "Valores em estudo".
- `npm run build` (produção) falha de propósito se faltar responsável, e-mail, data da publicação ou a confirmação dos preços.

Antes de publicar: confirmar os preços; confirmar "Uma rotina comum" (é suposição) e "Salvar em PDF" (ainda não existe); revisar os termos com o Jurídico; pôr a data da publicação.
