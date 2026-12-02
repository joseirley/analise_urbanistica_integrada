/**
 * Indicativo de "mais conteúdo abaixo" nas áreas com rolagem (introdução, barra lateral, conteúdo do
 * painel e painel de análises ao lado do mapa). Aparece enquanto houver conteúdo abaixo da parte visível
 * e some ao chegar ao fim. Um clique rola a área para baixo.
 */
(function (root) {
  'use strict';
  const doc = root.document;
  const AREAS = ['#intro', '.sidebar', '.conteudo', '.analises'];
  const FOLGA = 12;   // px: considera "no fim" quando faltar menos que isso
  const itens = [];

  function criar(area) {
    const b = doc.createElement('button');
    b.type = 'button';
    b.className = 'mais-abaixo';
    b.setAttribute('aria-label', 'Há mais conteúdo abaixo. Clique para rolar.');
    b.title = 'Há mais conteúdo abaixo';
    b.innerHTML = '<span class="ma-longo">Mais conteúdo abaixo</span><span class="ma-curto">Mais abaixo</span><svg viewBox="0 0 20 20" width="14" height="14" aria-hidden="true">' +
      '<path d="M5 8l5 5 5-5" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/></svg>';
    b.hidden = true;
    b.addEventListener('click', () => area.scrollBy({ top: Math.round(area.clientHeight * 0.8), behavior: 'smooth' }));
    doc.body.appendChild(b);
    return b;
  }

  /** A área está na tela e não coberta por outra camada (ex.: introdução sobre o painel)? */
  function visivel(area, r) {
    if (!r.width || !r.height || r.bottom <= 0 || r.top >= root.innerHeight) return false;
    const x = Math.min(Math.max(r.left + r.width / 2, 0), root.innerWidth - 1);
    const y = Math.min(r.bottom, root.innerHeight) - 6;
    const el = doc.elementFromPoint(x, y);
    return !!el && (area.contains(el) || el.classList.contains('mais-abaixo'));
  }

  function atualizar() {
    itens.forEach(({ area, botao }) => {
      const falta = area.scrollHeight - area.clientHeight - area.scrollTop;
      const r = area.getBoundingClientRect();
      const mostrar = falta > FOLGA && visivel(area, r);
      if (mostrar) {
        const base = Math.min(r.bottom, root.innerHeight);
        botao.style.left = Math.round(r.left + r.width / 2) + 'px';
        botao.style.top = Math.round(base - 12) + 'px';
        if (botao.classList.contains('compacto') !== (r.width < 360)) botao.classList.toggle('compacto', r.width < 360);
      }
      // só altera quando muda (evita disparar o observador de mudanças à toa)
      if (botao.hidden === mostrar) botao.hidden = !mostrar;
      if (area.classList.contains('tem-mais-abaixo') !== mostrar) area.classList.toggle('tem-mais-abaixo', mostrar);
    });
  }

  let pendente = false;
  function agendar() {
    if (pendente) return;
    pendente = true;
    root.requestAnimationFrame(() => { pendente = false; atualizar(); });
  }

  function iniciar() {
    AREAS.forEach(sel => {
      const area = doc.querySelector(sel);
      if (!area) return;
      itens.push({ area, botao: criar(area) });
      area.addEventListener('scroll', agendar, { passive: true });
    });
    root.addEventListener('resize', agendar);
    root.addEventListener('hashchange', () => setTimeout(agendar, 50));
    if (root.ResizeObserver) {
      const ro = new ResizeObserver(agendar);
      itens.forEach(({ area }) => { ro.observe(area); [...area.children].forEach(c => ro.observe(c)); });
    }
    if (root.MutationObserver) {
      new MutationObserver(agendar).observe(doc.body, { childList: true, subtree: true, attributes: true, attributeFilter: ['hidden', 'class', 'open'] });
    }
    setInterval(agendar, 1000);   // garantia para mudanças de tamanho não observadas (gráficos, mapas)
    agendar();
  }

  root.ScrollHint = { atualizar };
  if (doc.readyState === 'loading') doc.addEventListener('DOMContentLoaded', iniciar);
  else iniciar();
})(window);
