# Artis, site

Site estático em duas partes, publicadas juntas na pasta `out/`:

- Next.js (`src/`): home, `/como-funciona`, `/planos`, `/contato` e `/fontes`.
- Astro (`conteudo/`): `/blog`, os artigos, `/documentacao`, `/privacidade` e `/termos`. Os textos são arquivos `.md` em `conteudo/src/content/`.

O `build` gera o Next, depois o Astro, e `scripts/juntar.ts` copia o segundo para `out/`. O painel não começou.
`npm run dev` sobe só o Next; as páginas do Astro rodam com `npm run dev:conteudo`.

```sh
nvm use          # ou: fnm use (Node 24)
npm ci
npm run build:local && npm run serve   # http://127.0.0.1:4173
```

- Testes: `npm test` e, depois do `build:local`, `npm run test:site` (na produção o blog fica de fora, e esse teste espera por ele). Lint: `npm run lint`.
- Responsável, e-mail, cidade, data da publicação e ícone: `src/config/site.ts`.
- Preços, limites e nomes dos planos: `src/config/planos.ts`. Enquanto `confirmados` for `false`, nenhum valor aparece: a tela mostra "Valores em estudo" (o `npm run test:site` confere). Para publicar os preços, ajuste os valores e mude para `true`.
- `npm run build` (produção) falha de propósito se faltar responsável, e-mail ou data da publicação, se houver `[CONFIRMAR]` nos textos legais ou preço sem confirmação.
- O blog só sai na prévia: os artigos são textos de exemplo (`src/config/publicacao.ts`).
- Capas do blog e telas do painel: `src/config/midia.ts`.

Pendências: confirmar os preços; confirmar "Uma rotina comum" (é suposição) e "Salvar em PDF" (ainda não existe); resolver os `[CONFIRMAR]` de privacidade e termos (`conteudo/src/content/legal/`).
