# Regras fixas do Studio Karina Ximenes

Valem para **qualquer** mudança no app, feita por pessoa ou por IA. Se uma mudança quebrar uma regra, o GitHub Actions reprova e o app **não é publicado**.

## 1. A barra de navegação fica SEMPRE presa embaixo

A barra de baixo (Início, Criar, Biblioteca, Agenda, Perfil) fica sempre encostada no rodapé da tela, em todas as telas, ao rolar, na primeira abertura e no app instalado no iPhone. Nunca no meio da tela, nunca com conteúdo por baixo dela.

Como isso é garantido:

- **Estrutura:** `<nav class="bottomnav">` é filha direta do `<body>` em `index.html`. Nada de colocá-la dentro do `<main>` ou de outro bloco.
- **CSS:** `.bottomnav` tem `position: fixed; bottom: 0; left: 0; right: 0`, espaço da área segura do iPhone (`env(safe-area-inset-bottom)`) e `translate: 0 var(--kx-dy-bottom)`. Nenhuma regra de `html`, `body` ou `:root` pode usar `transform`, `filter`, `backdrop-filter`, `perspective`, `contain`, `will-change` ou `zoom`, porque isso faz a barra rolar junto com a página. O `main#view` reserva embaixo a altura da barra mais a área segura.
- **Guardião (`js/lib/navguard.js`):** o iPhone (iOS 26) às vezes deixa a tela deslocada depois que o teclado fecha, e tudo que é fixo sobe junto. O guardião mede a barra contra a parte visível da tela e corrige na hora, ao rolar, ao fechar o teclado, ao voltar ao app, ao trocar de tela e a cada 1,5 s. Se algum código tirar a barra do `<body>`, ele a devolve. É ligado em `js/app.js` com `startNavGuard()` e não pode ser removido.
- **Auditor (roda a cada push):**
  1. `node scripts/check-nav.mjs` confere estrutura, CSS e JavaScript.
  2. `npm test` testa o cálculo do guardião (`tests/navguard.test.mjs`), inclusive o defeito do print de 27/12/2026 (barra 334 px acima do rodapé).
  3. `npm run audit:barra` abre o app como iPhone 13 (390 px de largura) no Chromium e no WebKit (motor do Safari), entra em cada tela, rola até o fim e confere a cada passo que a barra termina no rodapé, que nada a cobre e que ela continua no `<body>`. Depois simula o defeito do iPhone e confere a correção. Prints ficam nas evidências do Actions (`barra-*.png`).

Ao criar uma tela nova, acrescente o endereço dela em `SCREENS` de `tests/e2e/nav-audit.mjs`.

## 2. Frases automáticas passam pelo filtro dos pensadores

Toda frase que o app gera ou programa sozinho (banco de frases, programação dos meses, semana temática, lote de segunda-feira, modo sem IA e Frankie) passa pelo filtro de Schaeffer, Heschel, Frankl e Van Til descrito em [FILTRO.md](FILTRO.md). `npm test` roda `tests/filtro.test.mjs` e reprova autoajuda vazia, positividade tóxica, relativismo, culto ao eu, promessas terapêuticas, citações inventadas e frases repetidas.
