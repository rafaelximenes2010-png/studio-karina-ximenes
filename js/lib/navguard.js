// Guardião da barra de navegação — REGRA FIXA: a barra de baixo fica SEMPRE presa no rodapé da tela.
//
// Por que existe: no iPhone (iOS 26, app instalado na Tela de Início e também no Safari), depois que o
// teclado fecha a "janela" do site às vezes fica deslocada (visualViewport.offsetTop não volta a 0, ou a
// altura da tela fica menor do que é). Tudo que é position: fixed sobe junto, e a barra aparece no meio
// da tela com conteúdo por baixo. O CSS sozinho não resolve, porque o erro é do próprio iPhone.
//
// O guardião mede a barra contra a parte da tela que a pessoa vê e corrige na hora, quantas vezes for
// preciso: ao rolar, ao fechar o teclado, ao voltar ao app, ao trocar de tela e a cada segundo e meio.
// Também devolve a barra para dentro do <body> se algum código a tirar de lá.

const EDITABLE = 'input:not([type=button]):not([type=submit]):not([type=checkbox]):not([type=radio]):not([type=range]):not([type=color]):not([type=file]), textarea, select, [contenteditable=""], [contenteditable="true"]';

/**
 * Cálculo puro (testado em tests/lib.test.mjs).
 * natural: onde a barra termina só com o CSS (px, coordenadas da janela, sem a correção atual)
 * gap: distância do rodapé pedida pelo CSS (0 no celular, 14px no computador)
 * vv: { offsetTop, height, scale } da parte visível da tela
 * typing: há um campo de texto com o teclado aberto (o iPhone desloca a tela de propósito)
 * tallest: maior altura visível já vista nesta largura (só no iPhone com o app instalado)
 * Retorna { bottom, top }: quanto mover para baixo os itens presos embaixo e os presos em cima.
 */
export function navShift({ natural, gap = 0, vv, typing = false, tallest = 0 }) {
  if (!vv || typing || !Number.isFinite(natural)) return { bottom: 0, top: 0 };
  if (Math.abs((vv.scale || 1) - 1) > 0.01) return { bottom: 0, top: 0 }; // zoom com os dedos: não mexe
  const offsetTop = Math.max(0, vv.offsetTop || 0);
  let screenBottom = offsetTop + vv.height;
  // iPhone com app instalado: a tela não encolhe sem teclado; se encolheu, é o defeito do iOS
  if (tallest && tallest - screenBottom > 30) screenBottom = tallest;
  const bottom = Math.round(screenBottom - gap - natural);
  const top = Math.round(offsetTop);
  return { bottom: Math.abs(bottom) <= 1 ? 0 : bottom, top: top <= 1 ? 0 : top };
}

export function startNavGuard({ win = window, doc = document } = {}) {
  const root = doc.documentElement;
  const state = { checks: 0, fixes: 0, last: { bottom: 0, top: 0 }, reattached: 0 };
  win.__kxNavGuard = state;
  let nav = doc.querySelector('.bottomnav');
  let applied = { bottom: 0, top: 0 };
  const tallestByWidth = new Map();
  const ios = /iPhone|iPod/.test(win.navigator.userAgent || '');
  const standalone = () => win.navigator.standalone === true || win.matchMedia?.('(display-mode: standalone)').matches;

  const typing = () => { const a = doc.activeElement; return !!(a && a !== doc.body && a.matches?.(EDITABLE)); };

  function apply(shift) {
    if (shift.bottom === applied.bottom && shift.top === applied.top) return;
    root.style.setProperty('--kx-dy-bottom', shift.bottom + 'px');
    root.style.setProperty('--kx-dy-top', shift.top + 'px');
    if (shift.bottom || shift.top) state.fixes++;
    applied = shift; state.last = shift;
  }

  function check() {
    state.checks++;
    if (!nav || !nav.isConnected) nav = doc.querySelector('.bottomnav') || nav;
    if (!nav) return;
    // A barra é filha direta do <body>: dentro de outro bloco ela pode rolar junto com a página
    if (nav.parentElement !== doc.body) { doc.body.appendChild(nav); state.reattached++; }
    // Nenhum código pode trocar a posição da barra pelo atributo style
    for (const p of ['position', 'top', 'bottom', 'transform', 'translate']) if (nav.style.getPropertyValue(p)) nav.style.removeProperty(p);
    const cs = win.getComputedStyle(nav);
    if (cs.display === 'none') return apply({ bottom: 0, top: 0 });
    const vv = win.visualViewport || { offsetTop: 0, height: win.innerHeight, scale: 1 };
    const r = nav.getBoundingClientRect();
    const natural = r.bottom - applied.bottom;
    const gap = parseFloat(cs.bottom) || 0;
    const isTyping = typing();
    let tallest = 0;
    if (ios && standalone() && !isTyping) {
      const key = Math.round(vv.width || win.innerWidth);
      const seen = Math.max(tallestByWidth.get(key) || 0, (vv.offsetTop || 0) + vv.height);
      tallestByWidth.set(key, seen); tallest = seen;
    }
    apply(navShift({ natural, gap, vv, typing: isTyping, tallest }));
  }

  let queued = false;
  const soon = () => { if (queued) return; queued = true; win.requestAnimationFrame(() => { queued = false; check(); }); };
  const later = () => { for (const ms of [60, 350, 900]) win.setTimeout(check, ms); };
  // Depois que o teclado fecha, um pequeno empurrão faz o iPhone recalcular a tela; o guardião confere em seguida
  const afterKeyboard = () => win.setTimeout(() => {
    if (typing()) return;
    const vv = win.visualViewport;
    if (vv && vv.offsetTop > 1) win.scrollTo(win.scrollX, win.scrollY);
    later();
  }, 120);

  const vv = win.visualViewport;
  vv?.addEventListener('resize', soon);
  vv?.addEventListener('scroll', soon);
  win.addEventListener('scroll', soon, { passive: true });
  win.addEventListener('resize', soon);
  win.addEventListener('orientationchange', later);
  win.addEventListener('pageshow', later);
  win.addEventListener('hashchange', later);
  doc.addEventListener('visibilitychange', () => { if (doc.visibilityState === 'visible') later(); });
  doc.addEventListener('focusin', soon);
  doc.addEventListener('focusout', afterKeyboard);
  doc.addEventListener('touchend', soon, { passive: true });
  win.setInterval(check, 1500); // rede de segurança: confere sempre, mesmo sem nenhum evento
  check(); later();
  return { check, state };
}
