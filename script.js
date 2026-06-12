// ====== ELEMENTOS ======
const abertura  = document.getElementById('abertura');
const conteudo  = document.getElementById('conteudo');
const btnEntrar = document.getElementById('btn-entrar');
const musica    = document.getElementById('musica');
const controle  = document.getElementById('controle-musica');
const ceu       = document.getElementById('ceu');
const video     = document.getElementById('video-nos');

// ====== ABRIR (o toque libera o áudio no iPhone/Safari) ======
btnEntrar.addEventListener('click', () => {
  musica.volume = 1;
  const p = musica.play();
  if (p !== undefined) p.catch(() => {});

  abertura.style.transition = 'opacity .6s ease';
  abertura.style.opacity = '0';
  setTimeout(() => {
    abertura.classList.add('oculto');
    conteudo.classList.remove('oculto');
    controle.classList.remove('oculto');
    window.scrollTo(0, 0);
    iniciarReveal();
  }, 560);
});

// ====== BOTÃO DE MÚSICA ======
controle.addEventListener('click', () => {
  if (musica.paused) { musica.play(); controle.classList.remove('pausado'); }
  else { musica.pause(); controle.classList.add('pausado'); }
});

// ====== VÍDEO: ao dar play, a música para; ao acabar, volta ======
if (video){
  video.addEventListener('play', () => {
    musica.pause();
    controle.classList.add('pausado');
  });
  video.addEventListener('ended', () => {
    musica.play().catch(() => {});
    controle.classList.remove('pausado');
  });
}

// ====== CARTA FECHADA: abre com animação ao tocar ======
const envWrap  = document.getElementById('env-wrap');
const envelope = document.getElementById('envelope');
if (envelope && envWrap){
  envelope.addEventListener('click', () => {
    if (envWrap.classList.contains('aberta')) return;
    envWrap.classList.add('aberta');
    // coraçõezinhos subindo
    for (let i = 0; i < 9; i++){
      const c = document.createElement('span');
      c.className = 'env-coracao';
      c.textContent = ['♥', '🩷', '🤍'][i % 3];
      c.style.setProperty('--dx', (Math.random() * 120 - 60) + 'px');
      c.style.animationDelay = (Math.random() * 0.25) + 's';
      c.style.fontSize = (14 + Math.random() * 12) + 'px';
      envelope.appendChild(c);
      setTimeout(() => c.remove(), 1500);
    }
    // leva a carta pro centro da tela depois que abre
    setTimeout(() => {
      document.querySelector('.carta')?.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }, 700);
  });
}

// ====== PÉTALAS LEVES (emoji, baratinho) ======
const petalas = ['🌸', '🌷', '🤍', '🩷'];
function criarPetala(){
  const s = document.createElement('span');
  s.className = 'petala';
  s.textContent = petalas[Math.floor(Math.random() * petalas.length)];
  s.style.left = Math.random() * 100 + 'vw';
  s.style.fontSize = (12 + Math.random() * 12) + 'px';
  const d = 7 + Math.random() * 6;
  s.style.animationDuration = d + 's';
  s.style.opacity = (0.4 + Math.random() * 0.4).toString();
  ceu.appendChild(s);
  setTimeout(() => s.remove(), d * 1000);
}
setInterval(criarPetala, 1100);

// ====== CONTADOR ======
const inicio = new Date('2025-12-13T00:00:00');
function atualizar(){
  const diff = Math.max(0, new Date() - inicio);
  document.getElementById('dias').textContent     = Math.floor(diff / 864e5);
  document.getElementById('horas').textContent    = Math.floor(diff / 36e5) % 24;
  document.getElementById('minutos').textContent  = Math.floor(diff / 6e4) % 60;
  document.getElementById('segundos').textContent = Math.floor(diff / 1e3) % 60;
}
setInterval(atualizar, 1000);
atualizar();

// ====== MURAL DE FIGURINHAS (poucas, mesmo tamanho, moldura fofinha) ======
const figurinhas = ['kitty-13', 'cat-12', 'bunny-1', 'kitty-20', 'cat-6', 'bunny-2'];
const mural = document.getElementById('mural');
if (mural){
  figurinhas.forEach(nome => {
    const card = document.createElement('div');
    card.className = 'recorte';
    const img = document.createElement('img');
    img.src = 'gifs/' + nome + '.gif';
    img.alt = '';
    img.loading = 'lazy';
    card.appendChild(img);
    mural.appendChild(card);
  });
}

// ====== REVELAR SEÇÕES AO ROLAR ======
function iniciarReveal(){
  const alvos = document.querySelectorAll('.secao');
  alvos.forEach(el => el.classList.add('reveal'));
  const io = new IntersectionObserver((entradas) => {
    entradas.forEach(e => {
      if (e.isIntersecting){ e.target.classList.add('visivel'); io.unobserve(e.target); }
    });
  }, { threshold: 0.12 });
  alvos.forEach(el => io.observe(el));
}
