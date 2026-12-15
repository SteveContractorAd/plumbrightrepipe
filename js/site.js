/* PlumbRight concept: shared behaviour. Nothing here animates; every change follows a click or tap. */

/* mobile menu */
(() => {
  const burger = document.getElementById('burger'), mm = document.getElementById('mmenu');
  if (!burger) return;
  burger.onclick = () => { const o = mm.classList.toggle('open'); burger.setAttribute('aria-expanded', o); };
  mm.querySelectorAll('a').forEach(a => a.addEventListener('click', () => { mm.classList.remove('open'); burger.setAttribute('aria-expanded', false); }));
})();

/* desktop dropdowns: tap/click support for touch screens, Esc to close */
document.querySelectorAll('nav.menu .dd > a').forEach(a => a.addEventListener('click', e => {
  if (matchMedia('(hover: none)').matches) {
    const dd = a.parentElement;
    if (!dd.classList.contains('open')) { e.preventDefault(); document.querySelectorAll('.dd.open').forEach(x => x.classList.remove('open')); dd.classList.add('open'); }
  }
}));
document.addEventListener('click', e => { if (!e.target.closest('.dd')) document.querySelectorAll('.dd.open').forEach(x => x.classList.remove('open')); });
document.addEventListener('keydown', e => { if (e.key === 'Escape') { document.querySelectorAll('.dd.open').forEach(x => x.classList.remove('open')); document.activeElement && document.activeElement.blur(); } });

/* chip groups (single or multi select); pages listen for "chipchange" */
document.querySelectorAll('.chips[data-group]').forEach(group => {
  group.addEventListener('click', e => {
    const c = e.target.closest('button.chip'); if (!c) return;
    if (group.hasAttribute('data-single')) {
      group.querySelectorAll('.chip').forEach(x => x.setAttribute('aria-pressed', 'false'));
      c.setAttribute('aria-pressed', 'true');
    } else {
      c.setAttribute('aria-pressed', c.getAttribute('aria-pressed') !== 'true');
    }
    document.dispatchEvent(new CustomEvent('chipchange', { detail: group.dataset.group }));
  });
});

/* tabs: each .tabs switches the .tpanel elements in its own section */
document.querySelectorAll('.tabs').forEach(bar => {
  const sec = bar.closest('section'), btns = [...bar.querySelectorAll('button')];
  btns.forEach(t => t.addEventListener('click', () => {
    btns.forEach(x => x.setAttribute('aria-selected', x === t));
    sec.querySelectorAll('.tpanel').forEach(p => p.classList.toggle('on', p.id === 'tab-' + t.dataset.tab));
  }));
});

/* opening a menu link to a service card on the same page */
if (location.hash) { const t = document.getElementById(location.hash.slice(1)); if (t && t.tagName === 'DETAILS') t.open = true; }
