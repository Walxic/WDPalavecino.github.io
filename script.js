const menuBtn = document.querySelector('.menu-toggle');
const nav = document.querySelector('#site-nav');
if (menuBtn && nav) {
  menuBtn.addEventListener('click', () => {
    const open = nav.classList.toggle('open');
    menuBtn.setAttribute('aria-expanded', open ? 'true' : 'false');
  });
}

//Destacar link ativo (quando sea possível)
const links = document.querySelectorAll('nav a[data-link]');
links.forEach(a => {
  // Se o href do link coincide com a página atual, aplica .active
  const samePage = a.getAttribute('href') === location.pathname.split('/').pop();
  if (samePage || (location.pathname.endsWith('/') && a.getAttribute('href') === 'index.html')) {
    a.classList.add('active');
  }
});
