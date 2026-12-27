# Artis, home

Página estática em Next.js. Só a home, `/privacidade`, `/termos` e `/fontes`; o painel não começou.

```sh
nvm use          # ou: fnm use (Node 24)
npm ci
npm run build:local && npm run serve   # http://127.0.0.1:4173
```

- Testes: `npm test` e, depois do build, `npm run test:site`. Lint: `npm run lint`.
- Nome, telefone, responsável, cidade, e-mail, data da publicação, ícone e a opção de fotos: `src/config/site.ts`.
- `npm run build` (produção) falha de propósito se faltar responsável, e-mail ou data da publicação.
- Versão de fotos no build: `SITE_FOTOS=todas|sem-padeiro|nenhuma`.
- Publicar sempre com `npm run build` (ele copia só as fotos da versão escolhida); `next build` sozinho não copia.

Sem resolver: autorização das pessoas (só importa se ligar as fotos; o padrão é `nenhuma`), confirmação do telefone e do ícone, os 12 meses de guarda na política e o nome no INPI.
