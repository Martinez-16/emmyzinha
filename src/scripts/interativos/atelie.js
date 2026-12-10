import { textos } from '../../conteudo/textos.js';
import { coracao } from '../../pixel/sprites.js';
import { criar, preencher, avisar } from '../utils.js';

const CHAVE = 'emmy-pixel-art-v2';
const CHAVE_ANTIGA = 'emmy-pixel-art-v1';
const TAMANHOS = [16, 32];
const CANVAS_PX = 512;

// Interpola pontos rápidos: o traço não fica com buracos entre eventos do mouse.
export function pontosDoTraco(a, b) {
  const passos = Math.max(Math.abs(b.x - a.x), Math.abs(b.y - a.y));
  if (!passos) return [a];
  return Array.from({ length: passos + 1 }, (_, i) => ({ x: Math.round(a.x + (b.x - a.x) * i / passos), y: Math.round(a.y + (b.y - a.y) * i / passos) }));
}

function gradeVazia(tamanho) {
  return Array(tamanho * tamanho).fill(null);
}

function desenhoInicial(tamanho) {
  const pixels = gradeVazia(tamanho);
  const offset = Math.floor((tamanho - 8) / 2);
  coracao.linhas.forEach((linha, y) => [...linha].forEach((letra, x) => {
    if (coracao.paleta[letra]) pixels[(y + offset) * tamanho + x + offset] = coracao.paleta[letra];
  }));
  return pixels;
}

function validarPixels(lista, tamanho) {
  return Array.isArray(lista)
    && lista.length === tamanho * tamanho
    && lista.every(c => c === null || /^#[0-9a-f]{6}$/i.test(c));
}

function carregarEstado(paletas) {
  const padrao = {
    tamanho: 16,
    paletaId: paletas[0]?.id ?? 'emmy',
    desenhos: { 16: desenhoInicial(16), 32: gradeVazia(32) }
  };
  try {
    const bruto = localStorage.getItem(CHAVE);
    if (bruto) {
      const salvo = JSON.parse(bruto);
      const tamanho = TAMANHOS.includes(salvo.tamanho) ? salvo.tamanho : 16;
      const paletaId = paletas.some(p => p.id === salvo.paletaId) ? salvo.paletaId : padrao.paletaId;
      const desenhos = { ...padrao.desenhos };
      for (const t of TAMANHOS) {
        if (validarPixels(salvo.desenhos?.[t], t)) desenhos[t] = salvo.desenhos[t];
      }
      return { tamanho, paletaId, desenhos };
    }
    const antigo = JSON.parse(localStorage.getItem(CHAVE_ANTIGA));
    if (validarPixels(antigo, 16)) {
      padrao.desenhos[16] = antigo;
    }
  } catch { /* Desenhar não depende do armazenamento estar disponível. */ }
  return padrao;
}

export function iniciarAtelie() {
  const canvas = document.querySelector('#pixel-canvas');
  const ctx = canvas.getContext('2d');
  const paletaEl = document.querySelector('#paleta');
  const borracha = document.querySelector('#borracha');
  const status = document.querySelector('#canvas-status');
  const confirmacao = document.querySelector('#limpar-dialogo');
  const etiqueta = document.querySelector('#atelie-etiqueta');
  const listaPaletas = document.querySelector('#atelie-paletas');
  const botoesTamanho = [...document.querySelectorAll('#atelie-tamanhos [data-tamanho]')];
  const paletas = textos.atelie.paletas;
  const PREVIEW_CORES = 10;

  const estado = carregarEstado(paletas);
  let tamanho = estado.tamanho;
  let paletaId = estado.paletaId;
  let desenhos = estado.desenhos;
  let pixels = desenhos[tamanho];
  let cor = paletas.find(p => p.id === paletaId)?.cores[0]?.valor ?? '#ff5fa2';
  let apagando = false;
  let desenhando = false;
  let ponteiro = null;
  let ultimo = null;
  let cursor = { x: Math.floor(tamanho / 2) - 1, y: Math.floor(tamanho / 2) - 1 };
  let cursorVisivel = false;

  function salvar() {
    desenhos[tamanho] = pixels;
    try {
      localStorage.setItem(CHAVE, JSON.stringify({ tamanho, paletaId, desenhos }));
    } catch { /* Exportar continua disponível. */ }
  }

  function paletaAtual() {
    return paletas.find(p => p.id === paletaId) ?? paletas[0];
  }

  function atualizarEtiqueta() {
    etiqueta.textContent = `${tamanho} × ${tamanho}`;
    canvas.setAttribute('aria-label', preencher(textos.atelie.grade, { tamanho }));
  }

  function renderizar() {
    const p = canvas.width / tamanho;
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    for (let y = 0; y < tamanho; y++) for (let x = 0; x < tamanho; x++) {
      ctx.fillStyle = pixels[y * tamanho + x] || ((x + y) % 2 ? '#e5dbe9' : '#eee7f0');
      ctx.fillRect(x * p, y * p, p, p);
    }
    ctx.strokeStyle = '#6a4fa31c';
    ctx.lineWidth = 1;
    for (let i = 1; i < tamanho; i++) {
      ctx.beginPath(); ctx.moveTo(i * p + .5, 0); ctx.lineTo(i * p + .5, canvas.height); ctx.stroke();
      ctx.beginPath(); ctx.moveTo(0, i * p + .5); ctx.lineTo(canvas.width, i * p + .5); ctx.stroke();
    }
    if (cursorVisivel) {
      ctx.strokeStyle = '#1b1030'; ctx.lineWidth = 4;
      ctx.strokeRect(cursor.x * p + 2, cursor.y * p + 2, p - 4, p - 4);
      ctx.strokeStyle = '#ffffff'; ctx.lineWidth = 2;
      ctx.strokeRect(cursor.x * p + 5, cursor.y * p + 5, p - 10, p - 10);
    }
  }

  function atualizarSelecaoCor() {
    paletaEl.querySelectorAll('button').forEach(b => b.setAttribute('aria-pressed', String(!apagando && b.dataset.cor === cor)));
    borracha.setAttribute('aria-pressed', String(apagando));
  }

  function montarCores() {
    const { cores } = paletaAtual();
    paletaEl.replaceChildren();
    paletaEl.classList.toggle('paleta-compacta', cores.length > 16);
    cores.forEach(item => {
      const botao = criar('button', 'cor');
      botao.type = 'button';
      botao.dataset.cor = item.valor;
      botao.style.setProperty('--cor', item.valor);
      botao.setAttribute('aria-label', preencher(textos.atelie.corEscolhida, { cor: item.nome }));
      botao.title = item.nome;
      botao.addEventListener('click', () => { cor = item.valor; apagando = false; atualizarSelecaoCor(); });
      paletaEl.append(botao);
    });
    if (!cores.some(c => c.valor === cor)) cor = cores[0]?.valor ?? cor;
    atualizarSelecaoCor();
  }

  function atualizarSelecaoPaleta() {
    listaPaletas.querySelectorAll('.atelie-paleta-opcao').forEach(botao => {
      const ativa = botao.dataset.paleta === paletaId;
      botao.setAttribute('aria-selected', String(ativa));
      botao.setAttribute('aria-pressed', String(ativa));
    });
  }

  function montarListaPaletas() {
    listaPaletas.replaceChildren();
    paletas.forEach(p => {
      const botao = criar('button', 'atelie-paleta-opcao');
      botao.type = 'button';
      botao.setAttribute('role', 'option');
      botao.dataset.paleta = p.id;
      botao.setAttribute('aria-label', p.nome);

      const nome = criar('span', 'atelie-paleta-nome', p.nome);
      const faixa = criar('span', 'atelie-paleta-previa');
      faixa.setAttribute('aria-hidden', 'true');
      const amostra = p.cores.length <= PREVIEW_CORES
        ? p.cores
        : p.cores.filter((_, i) => i % Math.ceil(p.cores.length / PREVIEW_CORES) === 0).slice(0, PREVIEW_CORES);
      amostra.forEach(item => {
        const swatch = criar('i', 'atelie-paleta-swatch');
        swatch.style.background = item.valor;
        faixa.append(swatch);
      });

      botao.append(nome, faixa);
      botao.addEventListener('click', () => definirPaleta(p.id));
      listaPaletas.append(botao);
    });
    atualizarSelecaoPaleta();
  }

  function atualizarBotoesTamanho() {
    botoesTamanho.forEach(botao => {
      botao.setAttribute('aria-pressed', String(Number(botao.dataset.tamanho) === tamanho));
    });
  }

  function definirTamanho(novo) {
    if (!TAMANHOS.includes(novo) || novo === tamanho) return;
    desenhos[tamanho] = pixels;
    tamanho = novo;
    pixels = desenhos[tamanho] ?? gradeVazia(tamanho);
    if (!desenhos[tamanho]) desenhos[tamanho] = pixels;
    cursor = {
      x: Math.min(cursor.x, tamanho - 1),
      y: Math.min(cursor.y, tamanho - 1)
    };
    atualizarBotoesTamanho();
    atualizarEtiqueta();
    salvar();
    renderizar();
  }

  function definirPaleta(id) {
    if (!paletas.some(p => p.id === id) || id === paletaId) return;
    paletaId = id;
    atualizarSelecaoPaleta();
    montarCores();
    salvar();
  }

  function coordenada(evento) {
    const r = canvas.getBoundingClientRect();
    const max = tamanho - 1;
    return {
      x: Math.max(0, Math.min(max, Math.floor((evento.clientX - r.left) / r.width * tamanho))),
      y: Math.max(0, Math.min(max, Math.floor((evento.clientY - r.top) / r.height * tamanho)))
    };
  }

  function pintar(ponto) { pixels[ponto.y * tamanho + ponto.x] = apagando ? null : cor; }

  montarListaPaletas();
  montarCores();
  atualizarBotoesTamanho();
  atualizarEtiqueta();

  botoesTamanho.forEach(botao => {
    botao.addEventListener('click', () => definirTamanho(Number(botao.dataset.tamanho)));
  });
  borracha.addEventListener('click', () => { apagando = !apagando; atualizarSelecaoCor(); });

  canvas.addEventListener('pointerdown', evento => {
    if (!evento.isPrimary || (evento.pointerType === 'mouse' && evento.button !== 0)) return;
    evento.preventDefault();
    canvas.focus({ preventScroll: true });
    cursorVisivel = false;
    desenhando = true;
    ponteiro = evento.pointerId;
    canvas.setPointerCapture(ponteiro);
    ultimo = coordenada(evento); cursor = ultimo;
    pintar(ultimo); renderizar();
  });
  canvas.addEventListener('pointermove', evento => {
    if (!desenhando || evento.pointerId !== ponteiro) return;
    const ponto = coordenada(evento);
    pontosDoTraco(ultimo, ponto).forEach(pintar);
    ultimo = ponto; cursor = ponto; renderizar();
  });
  function terminar(evento) {
    if (evento.pointerId !== ponteiro) return;
    desenhando = false; ultimo = null; ponteiro = null; salvar();
  }
  canvas.addEventListener('pointerup', terminar);
  canvas.addEventListener('pointercancel', terminar);
  canvas.addEventListener('lostpointercapture', terminar);
  canvas.addEventListener('focus', () => { cursorVisivel = true; renderizar(); });
  canvas.addEventListener('blur', () => { cursorVisivel = false; renderizar(); });
  canvas.addEventListener('keydown', evento => {
    const movimentos = { ArrowUp: [0, -1], ArrowDown: [0, 1], ArrowLeft: [-1, 0], ArrowRight: [1, 0] };
    if (movimentos[evento.key]) {
      evento.preventDefault();
      cursorVisivel = true;
      const [dx, dy] = movimentos[evento.key];
      const max = tamanho - 1;
      cursor = { x: Math.max(0, Math.min(max, cursor.x + dx)), y: Math.max(0, Math.min(max, cursor.y + dy)) };
      if (evento.shiftKey) { pintar(cursor); salvar(); }
      status.textContent = preencher(textos.atelie.cursor, { linha: cursor.y + 1, coluna: cursor.x + 1 });
      renderizar();
    } else if (evento.key === ' ' || evento.key === 'Enter') {
      evento.preventDefault(); pintar(cursor); salvar(); renderizar();
    }
  });
  document.querySelector('#limpar').addEventListener('click', () => { confirmacao.showModal(); document.querySelector('#cancelar-limpar').focus(); });
  document.querySelector('#cancelar-limpar').addEventListener('click', () => confirmacao.close());
  document.querySelector('#confirmar-limpar').addEventListener('click', () => {
    pixels.fill(null); salvar(); renderizar(); confirmacao.close(); avisar(textos.atelie.limpo);
  });
  document.querySelector('#baixar').addEventListener('click', () => {
    const imagem = document.createElement('canvas');
    imagem.width = imagem.height = CANVAS_PX;
    const imagemCtx = imagem.getContext('2d');
    const passo = CANVAS_PX / tamanho;
    pixels.forEach((c, i) => {
      if (c) {
        imagemCtx.fillStyle = c;
        imagemCtx.fillRect((i % tamanho) * passo, Math.floor(i / tamanho) * passo, passo, passo);
      }
    });
    imagem.toBlob(blob => {
      if (!blob) { avisar(textos.atelie.erro); return; }
      const url = URL.createObjectURL(blob);
      const link = document.createElement('a');
      link.href = url; link.download = textos.atelie.arquivo;
      document.body.append(link); link.click(); link.remove();
      setTimeout(() => URL.revokeObjectURL(url), 10000);
      avisar(textos.atelie.salvo);
    }, 'image/png');
  });
  renderizar();
}
