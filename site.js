const menu = document.querySelector('.menu');
const nav = document.querySelector('.nav');
function toggleMenu(open) {
  menu.setAttribute('aria-expanded', String(open));
  menu.setAttribute('aria-label', open ? 'Fechar menu' : 'Abrir menu');
  nav.classList.toggle('open', open);
}
menu.addEventListener('click', () => toggleMenu(menu.getAttribute('aria-expanded') !== 'true'));
nav.addEventListener('click', () => toggleMenu(false));
document.addEventListener('pointerdown', event => {
  if (nav.classList.contains('open') && !event.target.closest('.mast')) toggleMenu(false);
});
document.addEventListener('keydown', event => {
  if (event.key === 'Escape' && nav.classList.contains('open')) { toggleMenu(false); menu.focus(); }
});
document.querySelectorAll('.pager button').forEach(button => {
  button.addEventListener('click', () => {
    const image = document.querySelector('.hero-photo');
    const asset = new URL(image.getAttribute('src'), document.baseURI);
    const file = new URL(button.dataset.img + '.webp', asset);
    image.closest('picture').querySelector('source').srcset = new URL(button.dataset.img + '-capa.webp', asset).href;
    image.src = file.href;
    image.alt = button.dataset.alt;
    document.querySelector('#slide-label').textContent = button.dataset.label;
    document.querySelectorAll('.pager button').forEach(item => item.setAttribute('aria-pressed', String(item === button)));
  });
});
document.querySelectorAll('.swatch').forEach(button => {
  button.addEventListener('click', () => {
    document.querySelector('.color-note').textContent = button.dataset.color;
    const link = document.querySelector('#color-quote');
    const url = new URL(link.href);
    url.searchParams.set('cor', button.dataset.name);
    link.href = url;
    document.querySelectorAll('.swatch').forEach(item => item.setAttribute('aria-pressed', String(item === button)));
  });
});
const form = document.querySelector('#quote-form');
if (form) {
  const params = new URLSearchParams(location.search);
  if (params.has('servico')) form.elements.servico.value = params.get('servico');
  if (params.get('modelo') === 'meio-box') form.elements.detalhes.value = 'Tenho interesse em box meio com porta de correr e vão aberto acima do trilho.';
  if (params.get('cor')) form.elements.detalhes.value = 'Acabamento desejado: ' + params.get('cor').slice(0, 50) + '.';
  form.addEventListener('submit', event => {
    event.preventDefault();
    const service = form.elements.servico.selectedOptions[0].text;
    const region = form.elements.regiao.value.trim();
    const details = form.elements.detalhes.value.trim();
    const message = ['Olá, Mateus! Vim pelo site da MA Vidros.', 'Quero um orçamento para ' + service + '.', region && 'Local: ' + region, details].filter(Boolean).join('\n');
    location.href = 'https://wa.me/5531984537007?text=' + encodeURIComponent(message);
  });
}

// A capa já contém dois acessos ao WhatsApp. O atalho acompanha o restante da página.
const cover = document.querySelector('.hero');
const floatingContact = document.querySelector('.whats-float');
if (cover && floatingContact && 'IntersectionObserver' in window) {
  floatingContact.hidden = cover.getBoundingClientRect().bottom > 0;
  new IntersectionObserver(([entry]) => {
    floatingContact.hidden = entry.isIntersecting;
  }).observe(cover);
}
