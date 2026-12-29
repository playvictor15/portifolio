const EMAIL = 'playv290@gmail.com';
const $ = (s) => document.querySelector(s);
const navbar = $('#navbar'), menuBtn = $('#mobile-menu'), navLinks = $('#nav-links'), toast = $('#toast');

$('#footer-year').textContent = new Date().getFullYear();

/* Menu mobile */
function setMenu(open) {
    navLinks.classList.toggle('active', open);
    menuBtn.textContent = open ? '✕' : '☰';
    menuBtn.setAttribute('aria-expanded', open);
    menuBtn.setAttribute('aria-label', open ? 'Fechar menu' : 'Abrir menu');
}
menuBtn.addEventListener('click', () => setMenu(!navLinks.classList.contains('active')));
navLinks.addEventListener('click', (e) => { if (e.target.closest('a')) setMenu(false); });
document.addEventListener('click', (e) => { if (!navbar.contains(e.target)) setMenu(false); });
document.addEventListener('keydown', (e) => { if (e.key === 'Escape') setMenu(false); });

/* Navbar ao rolar */
const onScroll = () => navbar.classList.toggle('nav-scrolled', window.scrollY > 50);
onScroll();
window.addEventListener('scroll', onScroll, { passive: true });

/* Destaca no menu a seção visível */
const links = [...navLinks.querySelectorAll('a')];
const spy = new IntersectionObserver((entries) => {
    entries.forEach((en) => {
        if (!en.isIntersecting) return;
        links.forEach((a) => a.toggleAttribute('aria-current', a.getAttribute('href') === '#' + en.target.id));
    });
}, { rootMargin: '-45% 0px -50% 0px' });
document.querySelectorAll('main section[id]').forEach((s) => spy.observe(s));

/* Aviso rápido */
let t;
function notify(msg) {
    toast.textContent = msg;
    toast.classList.add('show');
    clearTimeout(t);
    t = setTimeout(() => toast.classList.remove('show'), 2400);
}

/* Copiar e-mail */
$('#copy-email').addEventListener('click', async () => {
    try { await navigator.clipboard.writeText(EMAIL); notify('E-mail copiado: ' + EMAIL); }
    catch { notify('Não deu para copiar. E-mail: ' + EMAIL); }
});

/* Formulário: abre o app de e-mail já preenchido */
$('#contact-form').addEventListener('submit', (e) => {
    e.preventDefault();
    const nome = e.target.nome.value.trim(), msg = e.target.mensagem.value.trim();
    const subject = encodeURIComponent('Contato pelo portfólio — ' + nome);
    const body = encodeURIComponent(msg + '\n\n' + nome);
    window.location.href = `mailto:${EMAIL}?subject=${subject}&body=${body}`;
    notify('Abrindo seu app de e-mail…');
});

/* Tema claro/escuro */
$('#theme').addEventListener('click', () => {
    const root = document.documentElement, light = root.dataset.theme !== 'light';
    root.dataset.theme = light ? 'light' : 'dark';
    try { localStorage.setItem('tema', root.dataset.theme); } catch {}
});

/* Barra de progresso e botão de topo */
const progress = $('#progress'), top_ = $('#top');
const onProgress = () => {
    const max = document.documentElement.scrollHeight - innerHeight;
    progress.style.transform = `scaleX(${max ? scrollY / max : 0})`;
    top_.classList.toggle('show', scrollY > 600);
};
onProgress();
addEventListener('scroll', onProgress, { passive: true });

/* Entrada suave dos blocos */
const reveal = new IntersectionObserver((es) => es.forEach((e) => {
    if (e.isIntersecting) { e.target.classList.add('in'); reveal.unobserve(e.target); }
}), { threshold: 0.12 });
document.querySelectorAll('.reveal').forEach((el) => reveal.observe(el));

/* Janelas de detalhes dos projetos */
document.querySelectorAll('[data-open]').forEach((b) => b.addEventListener('click', () => document.getElementById(b.dataset.open).showModal()));
document.querySelectorAll('dialog').forEach((d) => d.addEventListener('click', (e) => {
    if (e.target === d || e.target.closest('[data-close]')) d.close();
}));

/* Efeito de digitação no cargo */
if (!matchMedia('(prefers-reduced-motion: reduce)').matches) {
    const roles = ['Desenvolvedor web', 'Criador de lojas virtuais', 'Criador de jogos 2D'], el = $('#typed');
    let r = 0, n = roles[0].length, del = true;
    (function type() {
        n += del ? -1 : 1;
        el.textContent = roles[r].slice(0, n) || '\u00a0';
        let wait = del ? 40 : 80;
        if (del && n === 0) { del = false; r = (r + 1) % roles.length; }
        else if (!del && n === roles[r].length) { del = true; wait = 1800; }
        setTimeout(type, wait);
    })();
}
