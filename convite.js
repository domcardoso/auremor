'use strict';
// O convite vem depois do #, que o navegador não envia a ninguém.
// Só o formato inteiro passa, e o link do jogo é montado com as partes conferidas.
function ler(texto) {
  const p = /^#([a-z0-9](?:[a-z0-9.-]{0,198}[a-z0-9])?):(\d{1,5})\/([pd])\/([A-Za-z0-9_-]{2,400})$/i.exec(texto);
  if (!p || p[1].includes('..') || +p[2] < 1 || +p[2] > 65535) return null;
  return {
    link: `auremor://${p[1]}:${+p[2]}/${p[3].toLowerCase()}/${p[4]}`,
    casa: /^(10\.|127\.|192\.168\.|172\.(1[6-9]|2\d|3[01])\.)\d+(\.\d+)*$/.test(p[1])
  };
}

function mostrar() {
  const id = nome => document.getElementById(nome);
  const convite = ler(location.hash);
  const quebrado = !convite && location.hash.length > 1;
  const windows = /Windows NT/.test(navigator.userAgent);
  id('acoes').hidden = !windows;
  id('jogar').hidden = !convite;
  if (convite) id('jogar').setAttribute('href', convite.link); else id('jogar').removeAttribute('href');
  id('primeira').hidden = !windows;
  id('rede').hidden = !convite || !convite.casa;
  id('recado').textContent =
    quebrado ? 'Este convite está incompleto. Peça o link de novo.' :
    !windows ? 'Abra este link no PC com Windows.' :
    convite ? 'Você foi convidado. O convite vale por 60 minutos.' :
    'Baixe o jogo para entrar no mundo dos amigos.';
}

// Sem o jogo registrado, o navegador não faz nada, e calado. Se a página segue na frente, o jogo não abriu.
document.getElementById('jogar').addEventListener('click', () => {
  const nada = document.getElementById('nada');
  nada.hidden = true;
  let saiu = false;
  const sair = () => { saiu = true; };
  addEventListener('blur', sair, { once: true });
  setTimeout(() => { removeEventListener('blur', sair); nada.hidden = saiu; }, 4000);
});

addEventListener('hashchange', mostrar);
mostrar();
