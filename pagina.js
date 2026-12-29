const $ = (id) => document.getElementById(id), raiz = document.documentElement;
const calmo = matchMedia('(prefers-reduced-motion: reduce)').matches;

const rotular = () => $('tema').setAttribute('aria-label', raiz.dataset.tema === 'escuro' ? 'Usar tema claro' : 'Usar tema escuro');
rotular();
$('tema').onclick = () => {
  raiz.dataset.tema = raiz.dataset.tema === 'escuro' ? 'claro' : 'escuro';
  try { localStorage.tema = raiz.dataset.tema; } catch {}
  rotular();
};

// Simulação do fluxo: anda sozinha até a aprovação e só segue com a decisão da pessoa.
const VERSOES = [
  ['Post', 'Deu pênalti na final do regional. Quem você chamaria pra bater o último?', 'Portal Exemplo'],
  ['Enquete', 'Final nos pênaltis: o que decide?\n1. Frieza de quem bate\n2. Goleiro\n3. Torcida', 'Portal Exemplo'],
  ['Post', 'Goleiro novo na cidade. Ele chega na semana em que todo mundo só fala de pênalti.', 'Rádio Exemplo'],
];
const passos = [...$('fluxo').children], fontes = [...$('fontes').children].map((li) => [li, li.querySelector('small').textContent]);
const espera = (ms) => new Promise((r) => setTimeout(r, ms));
const marcar = (n) => passos.forEach((p, i) => { p.className = (p.matches('.pessoa') ? 'pessoa ' : '') + (i < n ? 'feito' : i === n ? 'roda' : ''); });
const mostrar = (titulo, texto, fonte = '') => { $('r-titulo').textContent = titulo; $('r-texto').textContent = texto; $('r-fonte').textContent = fonte; };
let versao = 0;

function pedirDecisao() {
  const [tipo, texto, fonte] = VERSOES[versao % VERSOES.length];
  marcar(3);
  mostrar(`${tipo} esperando a sua aprovação`, texto, `Fonte: ${fonte}`);
  $('rascunho').classList.add('espera');
  $('acoes').hidden = false;
}
async function rodar() {
  $('denovo').hidden = true;
  mostrar('Rascunho', 'O texto aparece aqui quando a IA terminar.');
  fontes.forEach(([li, nome]) => { li.className = ''; li.querySelector('small').textContent = nome; });
  marcar(0);
  for (const [li] of fontes) { await espera(450); li.className = 'on'; }
  await espera(700); marcar(1);
  for (const [li] of fontes) if (li.dataset.fora) { await espera(600); li.classList.add('fora'); li.querySelector('small').textContent = li.dataset.fora; }
  await espera(700); marcar(2); mostrar('Rascunho', 'Escrevendo…');
  await espera(1300); pedirDecisao();
}
$('acoes').onclick = async (e) => {
  const a = e.target.dataset.a;
  if (!a) return;
  $('acoes').hidden = true;
  $('rascunho').classList.remove('espera');
  if (a === 'outra') {
    versao++; marcar(2); mostrar('Rascunho', 'Escrevendo outra versão…');
    await espera(1100); pedirDecisao(); $('acoes').querySelector('.sim').focus({ preventScroll: true });
    return;
  }
  marcar(4); await espera(500); marcar(5);
  if (a === 'sim') mostrar('Aprovado por você', $('r-texto').textContent, 'Texto liberado para a equipe postar. O tema ficou registrado e não se repete amanhã.');
  else mostrar('Descartado por você', 'Nada foi publicado.', 'O tema ficou registrado como recusado.');
  versao++;
  $('denovo').hidden = false;
  $('denovo').focus({ preventScroll: true });
};
$('denovo').onclick = rodar;
new IntersectionObserver(([e], o) => { if (e.isIntersecting) { o.disconnect(); setTimeout(rodar, 4000); } }, { threshold: .15 }).observe($('quadro'));

// Vídeos: tocam só na tela; clique pausa. Com movimento reduzido, ou se o Safari barrar (Pouca Energia), esperam o clique.
const olho = new IntersectionObserver((es) => es.forEach(({ target: v, isIntersecting }) => {
  if (!isIntersecting) v.pause(); else if (!('parado' in v.parentNode.dataset)) tocar(v);
}), { threshold: .35 });
const tocar = (v) => v.play().catch((e) => { if (e.name === 'NotAllowedError') v.parentNode.dataset.parado = ''; });
document.querySelectorAll('video').forEach((v) => {
  const quadro = v.parentNode;
  v.tabIndex = 0;
  if (calmo) quadro.dataset.parado = '';
  const alternar = () => { if (v.paused) { delete quadro.dataset.parado; tocar(v); } else { quadro.dataset.parado = ''; v.pause(); } };
  v.onclick = alternar;
  v.onkeydown = (e) => { if (e.key === ' ' || e.key === 'Enter') { e.preventDefault(); alternar(); } };
  olho.observe(v);
});
