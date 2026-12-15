import { textos } from '../../conteudo/textos.js';
import { spriteSVG } from '../../pixel/sprites.js';
import { criar, preencher } from '../utils.js';

const LADO = 9;
const QUADRO = 3;
const MASCARA_COMPLETA = (1 << LADO) - 1;
export const NIVEIS_SUDOKU = [
  { id: '1', pistas: 50 },
  { id: '2', pistas: 45 },
  { id: '3', pistas: 40 },
  { id: '4', pistas: 35 },
  { id: '5', pistas: 30 },
  { id: '6', pistas: 27 }
];

function embaralhar(lista, aleatorio) {
  const resultado = [...lista];
  for (let i = resultado.length - 1; i > 0; i--) {
    const j = Math.floor(aleatorio() * (i + 1));
    [resultado[i], resultado[j]] = [resultado[j], resultado[i]];
  }
  return resultado;
}

function criarSolucao(aleatorio) {
  const grupos = [0, 1, 2];
  const linhas = embaralhar(grupos, aleatorio).flatMap(grupo =>
    embaralhar(grupos, aleatorio).map(linha => grupo * QUADRO + linha)
  );
  const colunas = embaralhar(grupos, aleatorio).flatMap(grupo =>
    embaralhar(grupos, aleatorio).map(coluna => grupo * QUADRO + coluna)
  );
  const digitos = embaralhar([1, 2, 3, 4, 5, 6, 7, 8, 9], aleatorio);
  const transposta = aleatorio() < 0.5;
  const padrao = (linha, coluna) => (QUADRO * (linha % QUADRO) + Math.floor(linha / QUADRO) + coluna) % LADO;
  return linhas.flatMap(linha => colunas.map(coluna =>
    digitos[padrao(transposta ? coluna : linha, transposta ? linha : coluna)]
  ));
}

function contarBits(mascara) {
  let quantidade = 0;
  while (mascara) {
    mascara &= mascara - 1;
    quantidade++;
  }
  return quantidade;
}

export function contarSolucoes(tabuleiro, limite = 2) {
  const linhas = Array(LADO).fill(0);
  const colunas = Array(LADO).fill(0);
  const quadros = Array(LADO).fill(0);
  for (let indice = 0; indice < tabuleiro.length; indice++) {
    const valor = tabuleiro[indice];
    if (!valor) continue;
    const linha = Math.floor(indice / LADO);
    const coluna = indice % LADO;
    const quadro = Math.floor(linha / QUADRO) * QUADRO + Math.floor(coluna / QUADRO);
    const bit = 1 << (valor - 1);
    if ((linhas[linha] | colunas[coluna] | quadros[quadro]) & bit) return 0;
    linhas[linha] |= bit;
    colunas[coluna] |= bit;
    quadros[quadro] |= bit;
  }

  function buscar() {
    let melhorIndice = -1;
    let melhoresOpcoes = 0;
    let menorQuantidade = LADO + 1;
    for (let indice = 0; indice < tabuleiro.length; indice++) {
      if (tabuleiro[indice]) continue;
      const linha = Math.floor(indice / LADO);
      const coluna = indice % LADO;
      const quadro = Math.floor(linha / QUADRO) * QUADRO + Math.floor(coluna / QUADRO);
      const opcoes = MASCARA_COMPLETA & ~(linhas[linha] | colunas[coluna] | quadros[quadro]);
      const quantidade = contarBits(opcoes);
      if (!quantidade) return 0;
      if (quantidade < menorQuantidade) {
        melhorIndice = indice;
        melhoresOpcoes = opcoes;
        menorQuantidade = quantidade;
        if (quantidade === 1) break;
      }
    }
    if (melhorIndice < 0) return 1;

    const linha = Math.floor(melhorIndice / LADO);
    const coluna = melhorIndice % LADO;
    const quadro = Math.floor(linha / QUADRO) * QUADRO + Math.floor(coluna / QUADRO);
    let solucoes = 0;
    while (melhoresOpcoes) {
      const bit = melhoresOpcoes & -melhoresOpcoes;
      melhoresOpcoes ^= bit;
      tabuleiro[melhorIndice] = Math.log2(bit) + 1;
      linhas[linha] |= bit;
      colunas[coluna] |= bit;
      quadros[quadro] |= bit;
      solucoes += buscar();
      linhas[linha] ^= bit;
      colunas[coluna] ^= bit;
      quadros[quadro] ^= bit;
      tabuleiro[melhorIndice] = 0;
      if (solucoes >= limite) return solucoes;
    }
    return solucoes;
  }

  return buscar();
}

function chaveTabuleiro(tabuleiro) {
  return tabuleiro.join('');
}

export function criarSudoku(nivel = '1', aleatorio = Math.random, anterior = '') {
  const configuracao = NIVEIS_SUDOKU.find(item => item.id === String(nivel));
  if (!configuracao) throw new RangeError(`Nível de Sudoku inválido: ${nivel}`);

  let melhor;
  for (let tentativa = 0; tentativa < 8; tentativa++) {
    const solucao = criarSolucao(aleatorio);
    const tabuleiro = [...solucao];
    let pistas = LADO * LADO;
    for (const indice of embaralhar(Array.from({ length: LADO * LADO }, (_, i) => i), aleatorio)) {
      if (pistas <= configuracao.pistas) break;
      const valor = tabuleiro[indice];
      tabuleiro[indice] = 0;
      if (contarSolucoes([...tabuleiro]) !== 1) tabuleiro[indice] = valor;
      else pistas--;
    }
    if (!melhor || pistas < melhor.pistas) melhor = { tabuleiro, solucao, pistas };
    if (pistas <= configuracao.pistas) break;
  }

  if (anterior && chaveTabuleiro(melhor.tabuleiro) === anterior) {
    const converter = valor => valor ? valor % LADO + 1 : 0;
    melhor = {
      ...melhor,
      tabuleiro: melhor.tabuleiro.map(converter),
      solucao: melhor.solucao.map(converter)
    };
  }
  return { ...melhor, nivel: configuracao.id };
}

export function iniciarSudoku() {
  const grade = document.querySelector('#sudoku-grade');
  const status = document.querySelector('#sudoku-status');
  const nivel = document.querySelector('#sudoku-nivel');
  const numeros = document.querySelector('#sudoku-numeros');
  const botoes = [];
  let partida;
  let anterior = '';
  let selecionada = -1;
  let concluida = false;

  function atualizarGrade() {
    const conflitos = new Set();
    for (let i = 0; i < partida.tabuleiro.length; i++) {
      const valor = partida.tabuleiro[i];
      if (!valor) continue;
      const linha = Math.floor(i / LADO);
      const coluna = i % LADO;
      for (let j = i + 1; j < partida.tabuleiro.length; j++) {
        if (partida.tabuleiro[j] !== valor) continue;
        const outraLinha = Math.floor(j / LADO);
        const outraColuna = j % LADO;
        if (linha === outraLinha || coluna === outraColuna
          || (Math.floor(linha / QUADRO) === Math.floor(outraLinha / QUADRO)
            && Math.floor(coluna / QUADRO) === Math.floor(outraColuna / QUADRO))) {
          conflitos.add(i);
          conflitos.add(j);
        }
      }
    }

    botoes.forEach((botao, indice) => {
      const valor = partida.tabuleiro[indice];
      const fixa = partida.tabuleiroInicial[indice] !== 0;
      botao.textContent = valor || '';
      botao.disabled = fixa || concluida;
      botao.tabIndex = indice === selecionada && !fixa ? 0 : -1;
      botao.classList.toggle('sudoku-fixa', fixa);
      botao.classList.toggle('sudoku-selecionada', indice === selecionada);
      botao.classList.toggle('sudoku-relacionada', Boolean(selecionada >= 0 && valor && valor === partida.tabuleiro[selecionada]));
      botao.classList.toggle('sudoku-conflito', conflitos.has(indice));
      botao.setAttribute('aria-label', preencher(textos.sudoku.celula, {
        linha: Math.floor(indice / LADO) + 1,
        coluna: indice % LADO + 1,
        valor: valor ? String(valor) : textos.sudoku.vazia,
        fixa: fixa ? `, ${textos.sudoku.fixa}` : ''
      }));
      botao.setAttribute('aria-pressed', String(indice === selecionada));
    });
  }

  function selecionar(indice, focar = false) {
    if (partida.tabuleiroInicial[indice]) return;
    selecionada = indice;
    atualizarGrade();
    if (focar) botoes[indice].focus({ preventScroll: true });
  }

  function preencherCelula(valor) {
    if (concluida || selecionada < 0 || partida.tabuleiroInicial[selecionada]) return;
    partida.tabuleiro[selecionada] = valor;
    atualizarGrade();
    if (partida.tabuleiro.every((celula, indice) => celula === partida.solucao[indice])) {
      concluida = true;
      atualizarGrade();
      status.textContent = textos.sudoku.vitoria;
    } else if (partida.tabuleiro.some((celula, indice) => celula && celula !== partida.solucao[indice])) {
      status.textContent = textos.sudoku.conflito;
    } else {
      status.textContent = textos.sudoku.progresso;
    }
  }

  function novaPartida() {
    partida = criarSudoku(nivel.value, Math.random, anterior);
    anterior = chaveTabuleiro(partida.tabuleiro);
    partida.tabuleiroInicial = [...partida.tabuleiro];
    selecionada = partida.tabuleiro.findIndex(valor => !valor);
    concluida = false;
    status.textContent = preencher(textos.sudoku.comeco, {
      nivel: textos.sudoku.niveis[Number(partida.nivel) - 1],
      pistas: partida.pistas
    });
    atualizarGrade();
  }

  NIVEIS_SUDOKU.forEach(item => {
    const opcao = criar('option', '', textos.sudoku.niveis[Number(item.id) - 1]);
    opcao.value = item.id;
    nivel.append(opcao);
  });
  for (let indice = 0; indice < LADO * LADO; indice++) {
    const botao = criar('button', 'sudoku-celula');
    botao.type = 'button';
    botao.addEventListener('click', () => selecionar(indice));
    botao.addEventListener('keydown', evento => {
      const linha = Math.floor(indice / LADO);
      const coluna = indice % LADO;
      const movimentos = {
        ArrowUp: (linha + LADO - 1) % LADO * LADO + coluna,
        ArrowDown: (linha + 1) % LADO * LADO + coluna,
        ArrowLeft: linha * LADO + (coluna + LADO - 1) % LADO,
        ArrowRight: linha * LADO + (coluna + 1) % LADO
      };
      if (movimentos[evento.key] !== undefined) {
        evento.preventDefault();
        let proximo = movimentos[evento.key];
        for (let tentativas = 0; tentativas < LADO * LADO; tentativas++) {
          if (!partida.tabuleiroInicial[proximo]) { selecionar(proximo, true); break; }
          const proximaLinha = Math.floor(proximo / LADO);
          const proximaColuna = proximo % LADO;
          proximo = evento.key === 'ArrowUp'
            ? (proximaLinha + LADO - 1) % LADO * LADO + proximaColuna
            : evento.key === 'ArrowDown'
              ? (proximaLinha + 1) % LADO * LADO + proximaColuna
              : evento.key === 'ArrowLeft'
                ? proximaLinha * LADO + (proximaColuna + LADO - 1) % LADO
                : proximaLinha * LADO + (proximaColuna + 1) % LADO;
        }
      } else if (/^[1-9]$/.test(evento.key)) {
        preencherCelula(Number(evento.key));
      } else if (evento.key === 'Backspace' || evento.key === 'Delete') {
        preencherCelula(0);
      }
    });
    botoes.push(botao);
    grade.append(botao);
  }
  for (let valor = 1; valor <= LADO; valor++) {
    const botao = criar('button', 'sudoku-numero', String(valor));
    botao.type = 'button';
    botao.setAttribute('aria-label', preencher(textos.sudoku.usarNumero, { numero: valor }));
    botao.addEventListener('click', () => preencherCelula(valor));
    numeros.append(botao);
  }
  document.querySelector('#sudoku-apagar').addEventListener('click', () => preencherCelula(0));
  document.querySelector('#sudoku-novo').addEventListener('click', novaPartida);
  nivel.addEventListener('change', novaPartida);
  novaPartida();
}
