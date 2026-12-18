'use strict';


const ITUNES_ENDPOINT = 'https://itunes.apple.com/search';
const ITUNES_LOOKUP = 'https://itunes.apple.com/lookup';
const WHATSAPP_NUMERO = '5581999999999'; 
const TEMPO_LIMITE_MS = 8000;
const DURACAO_PREVIA_PADRAO = 30;
const LIMITE_RESULTADOS_BUSCA = 12;

const CHAVES_STORAGE = {
  tema: 'onda90:tema',
  contraste: 'onda90:alto-contraste'
};

const ROTULOS_GENERO = {
  rock: 'Rock',
  pop: 'Pop',
  indie: 'Indie',
  outros: 'Outros'
};

const ROTULOS_TURNO = {
  manha: 'Manhã',
  tarde: 'Tarde',
  noite: 'Noite'
};

const PLAYLIST_INICIAL = [
  { id: 693154909, genero: 'pop' }, // Roxette — The Look
  { id: 1030706544, genero: 'rock' }, // The Cult — Coming Down (Drug Tongue)
  { id: 1109658204, genero: 'rock' }, // The Goo Goo Dolls — Iris
  { id: 1440783636, genero: 'rock' }, // Nirvana — Come As You Are
  { id: 302788219, genero: 'pop' }, // Seal — Kiss from a Rose
  { id: 1589192192, genero: 'indie' }, // Belle and Sebastian — The State I Am In
  { id: 948460560, genero: 'rock' }, // Red Hot Chili Peppers — Under the Bridge
  { id: 976541447, genero: 'pop' }, // Roxette — It Must Have Been Love
  { id: 1263219812, genero: 'rock' }, // Stone Temple Pilots — Plush
  { id: 1031419968, genero: 'pop' }, // Alanis Morissette — Ironic
  { id: 1136817795, genero: 'rock' }, // The Cult — Wild Hearted Son
  { id: 1479062292, genero: 'pop' }, // Jamiroquai — Virtual Insanity
  { id: 1828830887, genero: 'indie' }, // The Cranberries — Zombie
  { id: 1765550586, genero: 'indie' }, // Dinosaur Jr. — Feel the Pain
  { id: 1450141548, genero: 'indie' }, // The Cardigans — Lovefool
  { id: 1684684193, genero: 'pop' }, // Ace of Base — The Sign
  { id: 283567164, genero: 'pop' }, // Backstreet Boys — I Want It That Way
  { id: 1440798133, genero: 'indie' }, // Weezer — Buddy Holly
  { id: 479204873, genero: 'pop' }, // Céline Dion — My Heart Will Go On
  { id: 157485088, genero: 'pop' }, // Savage Garden — Truly Madly Deeply
  { id: 721224400, genero: 'rock' }, // The Smashing Pumpkins — Bullet With Butterfly Wings
  { id: 190175231, genero: 'pop' }, // Mariah Carey — Fantasy
  { id: 1440905808, genero: 'rock' }, // Hole — Celebrity Skin
  { id: 1590540256, genero: 'pop' }, // Roxette — Spending My Time
  { id: 721224621, genero: 'indie' }, // The Smashing Pumpkins — 1979
  { id: 286006524, genero: 'pop' }, // *NSYNC — Tearin' Up My Heart
  { id: 1437459338, genero: 'indie' }, // Ash — Girl from Mars
  { id: 193875592, genero: 'indie' }, // Manic Street Preachers — A Design for Life
  { id: 1270065322, genero: 'pop' }, // Lisa Loeb — Stay (I Missed You)
  { id: 211427536, genero: 'pop' }, // Des'ree — You Gotta Be
  { id: 1839077573, genero: 'indie' }, // Neutral Milk Hotel — In the Aeroplane Over the Sea
  { id: 1445668856, genero: 'pop' }, // Shania Twain — Man! I Feel Like a Woman!
  { id: 1440653206, genero: 'indie' }, // Portishead — Glory Box
  { id: 693154909, genero: 'pop' }, // Roxette — The Look
  { id: 1891438108, genero: 'rock' }, // ISIS — Red Sea
  { id: 1160082180, genero: 'rock' }, // Green Day — Basket Case
  { id: 1443258189, genero: 'indie' }, // The Verve — Bitter Sweet Symphony
  { id: 724466700, genero: 'indie' }, // Massive Attack — Teardrop
  { id: 724932681, genero: 'rock' }, // Everclear — Santa Monica
  { id: 580695853, genero: 'rock' }, // Matchbox Twenty — Push
  { id: 1485034811, genero: 'rock' }, // The Offspring — Self Esteem
  { id: 1573849255, genero: 'pop' }, // Spice Girls — Wannabe
  { id: 1731384547, genero: 'pop' }, // Haddaway — What Is Love
  { id: 961067388, genero: 'indie' }, // Placebo — Pure Morning
  { id: 1308542773, genero: 'pop' }, // Christina Aguilera — Genie in a Bottle
  { id: 388151901, genero: 'pop' }, // Whitney Houston — I Will Always Love You
  { id: 1517447333, genero: 'indie' }, // Oasis — Wonderwall
  { id: 1440946422, genero: 'rock' }, // Bush — Glycerine
  { id: 1440919037, genero: 'pop' }, // Sheryl Crow — All I Wanna Do
  { id: 977670976, genero: 'rock' }, // Silverchair — Tomorrow
  { id: 1440871734, genero: 'indie' }, // The Stone Roses — Love Spreads
  { id: 1440735263, genero: 'indie' }, // The Cranberries — Linger
  { id: 425465319, genero: 'rock' }, // Pearl Jam — Alive
  { id: 1525933492, genero: 'indie' }, // Oasis — Don't
];


// 2. ESTADO DA APLICAÇÃO
const estado = {
  musicas: [],
  idsCarregados: new Set(),
  filtro: 'todos',
  faixaAtualId: null
};

const audio = new Audio();
audio.preload = 'none';

const prefereMenosMovimento = window.matchMedia('(prefers-reduced-motion: reduce)');
const prefereEscuro = window.matchMedia('(prefers-color-scheme: dark)');


// 3. SELETORES DO DOM
const raiz = document.documentElement;
const metaCorTema = document.querySelector('meta[name="theme-color"]');

const btnMenu = document.getElementById('btn-menu');
const menuLista = document.getElementById('menu-lista');
const btnTema = document.getElementById('btn-tema');
const btnContraste = document.getElementById('btn-contraste');

const radioEl = document.getElementById('radio');
const displayFaixaEl = document.getElementById('display-faixa');
const displayArtistaEl = document.getElementById('display-artista');
const progressoEl = document.getElementById('progresso');
const tempoAtualEl = document.getElementById('tempo-atual');
const tempoTotalEl = document.getElementById('tempo-total');
const dialAgulhaEl = document.getElementById('dial-agulha');
const btnPlay = document.getElementById('btn-play');
const btnAnterior = document.getElementById('btn-anterior');
const btnProxima = document.getElementById('btn-proxima');
const inputVolume = document.getElementById('volume');
const statusPlayerEl = document.getElementById('status-player');

const listaMusicasEl = document.getElementById('lista-musicas');
const statusDiscotecaEl = document.getElementById('status-discoteca');
const avisoDiscotecaEl = document.getElementById('aviso-discoteca');
const templateCard = document.getElementById('template-card');
const botoesFiltro = document.querySelectorAll('.btn-filtro');
const formBusca = document.getElementById('form-busca');
const inputBusca = document.getElementById('termo-busca');
const btnBuscar = document.getElementById('btn-buscar');
const btnCarrosselAnterior = document.getElementById('btn-carrossel-anterior');
const btnCarrosselProximo = document.getElementById('btn-carrossel-proximo');
const carrosselPosicaoEl = document.getElementById('carrossel-posicao');

const formPedido = document.getElementById('form-pedido');
const feedbackPedido = document.getElementById('feedback-pedido');
const inputDedicatoria = document.getElementById('dedicatoria');
const contadorDedicatoria = document.getElementById('contador-dedicatoria');
const erroTurno = document.getElementById('erro-turno');
const radiosTurno = formPedido.querySelectorAll('input[name="turno"]');


// 4. UTILITÁRIOS
function formatarTempo(segundos) {
  const total = Math.max(0, Math.floor(segundos || 0));
  const minutos = Math.floor(total / 60);
  const resto = String(total % 60).padStart(2, '0');
  return `${minutos}:${resto}`;
}

// Limpa e repõe o texto para que leitores de tela anunciem mesmo mensagens repetidas
function anunciar(regiaoViva, mensagem) {
  regiaoViva.textContent = '';
  window.setTimeout(() => {
    regiaoViva.textContent = mensagem;
  }, 100);
}

function lerPreferencia(chave) {
  try {
    return localStorage.getItem(chave);
  } catch {
    return null;
  }
}

function salvarPreferencia(chave, valor) {
  try {
    localStorage.setItem(chave, valor);
  } catch {
    // Storage bloqueado (modo privado, iframe): a preferência vale só nesta visita
  }
}

function comportamentoRolagem() {
  return prefereMenosMovimento.matches ? 'auto' : 'smooth';
}


// 5. TEMA CLARO/ESCURO E ALTO CONTRASTE
function aplicarTema(tema) {
  raiz.dataset.tema = tema;
  btnTema.setAttribute('aria-pressed', String(tema === 'escuro'));
  metaCorTema?.setAttribute('content', tema === 'escuro' ? '#17110C' : '#F3E9D2');
}

function aplicarContraste(ativo) {
  raiz.classList.toggle('alto-contraste', ativo);
  btnContraste.setAttribute('aria-pressed', String(ativo));
}

btnTema.addEventListener('click', () => {
  const novoTema = raiz.dataset.tema === 'escuro' ? 'claro' : 'escuro';
  aplicarTema(novoTema);
  salvarPreferencia(CHAVES_STORAGE.tema, novoTema);
});

btnContraste.addEventListener('click', () => {
  const ativo = !raiz.classList.contains('alto-contraste');
  aplicarContraste(ativo);
  salvarPreferencia(CHAVES_STORAGE.contraste, String(ativo));
});

// Acompanha o sistema operacional enquanto o usuário não escolher um tema manualmente
prefereEscuro.addEventListener('change', (evento) => {
  if (lerPreferencia(CHAVES_STORAGE.tema)) return;
  aplicarTema(evento.matches ? 'escuro' : 'claro');
});


// 6. CONSUMO DA API (iTunes Search API, assíncrono)
function montarUrlItunes(parametros, endpoint = ITUNES_ENDPOINT) {
  const url = new URL(endpoint);
  const padrao = endpoint === ITUNES_ENDPOINT ? { media: 'music', entity: 'song' } : {};
  const consulta = { ...padrao, ...parametros };

  Object.entries(consulta).forEach(([chave, valor]) => {
    url.searchParams.set(chave, String(valor));
  });

  return url;
}

// Fallback oficial da API: JSONP, usado quando a borda da CDN não devolve cabeçalho CORS
function requisitarJsonp(url, tempoLimiteMs = TEMPO_LIMITE_MS) {
  return new Promise((resolve, reject) => {
    const nomeCallback = `onda90Jsonp_${Date.now()}_${Math.random().toString(36).slice(2)}`;
    const script = document.createElement('script');

    const limpar = () => {
      window.clearTimeout(temporizador);
      window[nomeCallback] = () => {}; // resposta tardia não quebra a página
      script.remove();
    };

    const temporizador = window.setTimeout(() => {
      limpar();
      reject(new Error('Tempo esgotado ao consultar a API (JSONP).'));
    }, tempoLimiteMs);

    window[nomeCallback] = (dados) => {
      limpar();
      resolve(dados);
    };

    script.onerror = () => {
      limpar();
      reject(new Error('Falha de rede ao consultar a API (JSONP).'));
    };

    const urlJsonp = new URL(url);
    urlJsonp.searchParams.set('callback', nomeCallback);
    script.src = urlJsonp.toString();
    document.head.appendChild(script);
  });
}

async function requisitarItunes(parametros, endpoint = ITUNES_ENDPOINT) {
  const url = montarUrlItunes(parametros, endpoint);

  try {
    const resposta = await fetch(url, { signal: AbortSignal.timeout(TEMPO_LIMITE_MS) });
    if (!resposta.ok) throw new Error(`iTunes respondeu HTTP ${resposta.status}.`);
    return await resposta.json();
  } catch (erro) {
    // Bloqueio de CORS chega como TypeError; timeout e HTTP de erro seguem para quem chamou
    if (erro instanceof TypeError) return requisitarJsonp(url);
    throw erro;
  }
}

function classificarGenero(nomeGenero = '') {
  const genero = nomeGenero.toLowerCase();
  if (genero.includes('alternativ') || genero.includes('indie')) return 'indie';
  if (genero.includes('rock') || genero.includes('metal') || genero.includes('punk')) return 'rock';
  if (genero.includes('pop') || genero.includes('dance') || genero.includes('r&b')) return 'pop';
  return 'outros';
}

// Converte o formato da API para o modelo da aplicação; descarta faixas sem prévia
function normalizarFaixa(item, generoDefinido) {
  if (!item?.previewUrl || !item.trackId) return null;

  return {
    id: String(item.trackId),
    titulo: item.trackName,
    artista: item.artistName,
    album: item.collectionName ?? 'Single',
    ano: item.releaseDate ? new Date(item.releaseDate).getFullYear() : null,
    genero: generoDefinido ?? classificarGenero(item.primaryGenreName),
    capa: item.artworkUrl100?.replace('100x100bb', '300x300bb') ?? '',
    preview: item.previewUrl,
    linkLoja: item.trackViewUrl ?? null
  };
}

function adicionarFaixas(faixas, { noInicio = false } = {}) {
  const novas = [];

  faixas.forEach((faixa) => {
    if (estado.idsCarregados.has(faixa.id)) return;
    estado.idsCarregados.add(faixa.id);
    novas.push(faixa);
  });

  estado.musicas = noInicio ? [...novas, ...estado.musicas] : [...estado.musicas, ...novas];
  return novas.length;
}

async function carregarPlaylistInicial() {
  mostrarAviso('Sintonizando a discoteca...');
  listaMusicasEl.setAttribute('aria-busy', 'true');

  const generoPorId = new Map(PLAYLIST_INICIAL.map(({ id, genero }) => [String(id), genero]));

  try {
    const ids = [...generoPorId.keys()].join(',');
    const dados = await requisitarItunes({ id: ids }, ITUNES_LOOKUP);
    const itemPorId = new Map((dados.results ?? []).map((item) => [String(item.trackId), item]));

    // Mantém a ordem curada da rádio e descarta faixas que ficaram sem prévia
    const faixas = [...generoPorId]
      .map(([id, genero]) => normalizarFaixa(itemPorId.get(id), genero))
      .filter(Boolean);

    const ausentes = generoPorId.size - faixas.length;
    if (ausentes) {
      console.warn(`Playlist inicial: ${ausentes} faixa(s) sem prévia disponível.`);
    }

    adicionarFaixas(faixas);
    ocultarAviso();
  } catch (erro) {
    console.error('Erro ao carregar a playlist inicial:', erro);
    mostrarAviso('Sinal fraco: não conseguimos sintonizar a discoteca agora. Verifique sua conexão e tente buscar uma música.', 'erro');
  }

  renderizarDiscoteca();
}

async function buscarMusicas(termo) {
  btnBuscar.disabled = true;
  btnBuscar.textContent = 'Sintonizando...';
  listaMusicasEl.setAttribute('aria-busy', 'true');

  try {
    const dados = await requisitarItunes({ term: termo, limit: LIMITE_RESULTADOS_BUSCA });
    const faixas = (dados.results ?? []).map((item) => normalizarFaixa(item)).filter(Boolean);

    if (!faixas.length) {
      definirErroCampo(inputBusca, `Nenhuma prévia encontrada para "${termo}". Tente outro nome.`);
      return;
    }

    const quantidadeNovas = adicionarFaixas(faixas, { noInicio: true });
    ocultarAviso();
    selecionarFiltro('todos', { anunciarResultado: false });

    anunciar(
      statusDiscotecaEl,
      quantidadeNovas
        ? `${quantidadeNovas} ${quantidadeNovas === 1 ? 'música adicionada' : 'músicas adicionadas'} ao início da discoteca para "${termo}".`
        : `As músicas de "${termo}" já estão na discoteca.`
    );
  } catch (erro) {
    console.error('Erro ao buscar músicas:', erro);
    definirErroCampo(inputBusca, 'Não foi possível buscar agora. Tente novamente em instantes.');
  } finally {
    btnBuscar.disabled = false;
    btnBuscar.textContent = 'Buscar';
    listaMusicasEl.setAttribute('aria-busy', 'false');
  }
}


// 7. RENDERIZAÇÃO DA DISCOTECA (cards)
function obterFaixasFiltradas() {
  return estado.filtro === 'todos'
    ? estado.musicas
    : estado.musicas.filter((faixa) => faixa.genero === estado.filtro);
}

function obterFaixaPorId(id) {
  return estado.musicas.find((faixa) => faixa.id === id);
}

function mostrarAviso(mensagem, tipo = 'info') {
  avisoDiscotecaEl.textContent = mensagem;
  avisoDiscotecaEl.dataset.tipo = tipo;
  avisoDiscotecaEl.hidden = false;
}

function ocultarAviso() {
  avisoDiscotecaEl.hidden = true;
  avisoDiscotecaEl.textContent = '';
}

function criarCard(faixa) {
  const item = templateCard.content.firstElementChild.cloneNode(true);
  const card = item.querySelector('.card-musica');
  card.dataset.id = faixa.id;

  const imagem = item.querySelector('.card-img');
  imagem.src = faixa.capa;
  imagem.alt = `Capa do álbum ${faixa.album}, de ${faixa.artista}`;

  item.querySelector('.badge').textContent = faixa.ano
    ? `${ROTULOS_GENERO[faixa.genero]} • ${faixa.ano}`
    : ROTULOS_GENERO[faixa.genero];
  item.querySelector('.card-titulo').textContent = faixa.titulo;
  item.querySelector('.card-artista').textContent = faixa.artista;
  item.querySelector('.card-album').textContent = faixa.album;

  const btnTocar = item.querySelector('.btn-tocar');
  btnTocar.dataset.id = faixa.id;
  btnTocar.setAttribute('aria-label', `Ouvir prévia: ${faixa.titulo}, de ${faixa.artista}`);

  const btnPedir = item.querySelector('.btn-pedir');
  btnPedir.dataset.id = faixa.id;
  btnPedir.setAttribute('aria-label', `Pedir no ar: ${faixa.titulo}, de ${faixa.artista}`);

  const link = item.querySelector('.card-link');
  if (faixa.linkLoja) {
    link.href = faixa.linkLoja;
    link.setAttribute('aria-label', `Ver ${faixa.titulo} na Apple Music (abre em nova aba)`);
  } else {
    link.remove();
  }

  return item;
}

function criarItemVazio() {
  const item = document.createElement('li');
  item.className = 'card-vazio';
  item.textContent = `Nenhuma música de ${ROTULOS_GENERO[estado.filtro]} na discoteca ainda. Que tal buscar uma?`;
  return item;
}

function renderizarDiscoteca({ anunciarResultado = true } = {}) {
  const filtradas = obterFaixasFiltradas();
  const fragmento = document.createDocumentFragment();

  if (filtradas.length) {
    filtradas.forEach((faixa) => fragmento.appendChild(criarCard(faixa)));
  } else if (estado.musicas.length) {
    fragmento.appendChild(criarItemVazio());
  }

  listaMusicasEl.replaceChildren(fragmento);
  listaMusicasEl.setAttribute('aria-busy', 'false');
  listaMusicasEl.scrollLeft = 0;
  atualizarCarrossel();
  atualizarControles();

  if (anunciarResultado) {
    const sufixoGenero = estado.filtro === 'todos' ? '' : ` de ${ROTULOS_GENERO[estado.filtro]}`;
    anunciar(
      statusDiscotecaEl,
      `Exibindo ${filtradas.length} ${filtradas.length === 1 ? 'música' : 'músicas'}${sufixoGenero}.`
    );
  }
}

function selecionarFiltro(filtro, opcoes) {
  estado.filtro = filtro;
  botoesFiltro.forEach((botao) => {
    botao.setAttribute('aria-pressed', String(botao.dataset.filtro === filtro));
  });
  renderizarDiscoteca(opcoes);
}
let temporizadorCarrossel = null;
let anunciarPosicaoCarrossel = false;

function atualizarCarrossel() {
  const { scrollLeft, scrollWidth, clientWidth } = listaMusicasEl;
  const cards = listaMusicasEl.querySelectorAll('.card-item');

  // 1px de tolerância por causa de arredondamento de subpixel
  btnCarrosselAnterior.disabled = scrollLeft <= 1;
  btnCarrosselProximo.disabled = scrollLeft + clientWidth >= scrollWidth - 1;

  if (!cards.length) {
    carrosselPosicaoEl.textContent = '';
    return;
  }

  const espaco = parseFloat(getComputedStyle(listaMusicasEl).columnGap) || 0;
  const passo = cards[0].getBoundingClientRect().width + espaco;
  const primeiro = Math.min(cards.length, Math.round(scrollLeft / passo) + 1);
  const visiveis = Math.max(1, Math.floor((clientWidth + espaco) / passo));
  const ultimo = Math.min(cards.length, primeiro + visiveis - 1);
  const posicao = primeiro === ultimo ? `${primeiro}` : `${primeiro}–${ultimo}`;

  carrosselPosicaoEl.textContent = `${posicao} de ${cards.length}`;

  if (anunciarPosicaoCarrossel) {
    anunciarPosicaoCarrossel = false;
    anunciar(statusDiscotecaEl, `Mostrando músicas ${posicao} de ${cards.length}.`);
  }
}

function rolarCarrossel(direcao) {
  anunciarPosicaoCarrossel = true;
  listaMusicasEl.scrollBy({
    left: direcao * listaMusicasEl.clientWidth,
    behavior: comportamentoRolagem()
  });
}

// 8. PLAYER DO RÁDIO
function atualizarDisplay(faixa) {
  displayFaixaEl.textContent = faixa ? faixa.titulo : 'Sintonize uma música';
  displayArtistaEl.textContent = faixa ? faixa.artista : 'Escolha um disco na discoteca';
  displayFaixaEl.title = faixa ? faixa.titulo : '';

  // Agulha do dial "sintoniza" uma posição diferente para cada faixa (decorativo)
  const indice = faixa ? estado.musicas.indexOf(faixa) : -1;
  const posicao = indice >= 0 && estado.musicas.length > 1 ? indice / (estado.musicas.length - 1) : 0.5;
  dialAgulhaEl.style.setProperty('--posicao', posicao.toFixed(3));
}

function atualizarProgresso() {
  const duracao = Number.isFinite(audio.duration) && audio.duration > 0 ? audio.duration : DURACAO_PREVIA_PADRAO;
  progressoEl.max = duracao;
  progressoEl.value = Math.min(audio.currentTime, duracao);
  tempoAtualEl.textContent = formatarTempo(audio.currentTime);
  tempoTotalEl.textContent = formatarTempo(duracao);
}

function atualizarControles() {
  const tocando = Boolean(estado.faixaAtualId) && !audio.paused;

  radioEl.classList.toggle('tocando', tocando);
  btnPlay.dataset.tocando = String(tocando);
  btnPlay.setAttribute('aria-label', tocando ? 'Pausar' : 'Tocar');

  listaMusicasEl.querySelectorAll('.card-musica').forEach((card) => {
    const faixa = obterFaixaPorId(card.dataset.id);
    const tocandoCard = tocando && card.dataset.id === estado.faixaAtualId;
    const acao = tocandoCard ? 'Pausar prévia' : 'Ouvir prévia';
    const botao = card.querySelector('.btn-tocar');

    card.classList.toggle('tocando', tocandoCard);
    botao.querySelector('.btn-texto').textContent = acao;
    botao.querySelector('.icone').textContent = tocandoCard ? '❚❚' : '▶︎';
    botao.setAttribute('aria-label', `${acao}: ${faixa.titulo}, de ${faixa.artista}`);
  });
}

async function reproduzir() {
  try {
    await audio.play();
  } catch (erro) {
    if (erro.name === 'AbortError') return; // troca rápida de faixa interrompe o play anterior
    console.error('Falha ao reproduzir prévia:', erro);
    displayArtistaEl.textContent = 'Sinal fraco... tente outra faixa';
    anunciar(statusPlayerEl, 'Não foi possível tocar esta prévia. Tente outra música.');
    atualizarControles();
  }
}

function tocarFaixa(id, { alternar = true } = {}) {
  const faixa = obterFaixaPorId(id);
  if (!faixa) return;

  if (estado.faixaAtualId === id) {
    if (!alternar) audio.currentTime = 0;
    if (audio.paused || !alternar) {
      reproduzir();
    } else {
      audio.pause();
    }
    return;
  }

  estado.faixaAtualId = id;
  audio.src = faixa.preview;
  atualizarDisplay(faixa);
  atualizarProgresso();
  reproduzir();
}

function alternarReproducao() {
  if (!estado.faixaAtualId) {
    const [primeira] = obterFaixasFiltradas();
    if (primeira) tocarFaixa(primeira.id);
    return;
  }

  if (audio.paused) {
    reproduzir();
  } else {
    audio.pause();
  }
}

function pularFaixa(direcao) {
  const fila = obterFaixasFiltradas();
  if (!fila.length) return;

  const indiceAtual = fila.findIndex((faixa) => faixa.id === estado.faixaAtualId);
  const proximoIndice = indiceAtual === -1 ? 0 : (indiceAtual + direcao + fila.length) % fila.length;
  tocarFaixa(fila[proximoIndice].id, { alternar: false });
}

audio.addEventListener('play', () => {
  atualizarControles();
  const faixa = obterFaixaPorId(estado.faixaAtualId);
  if (faixa) anunciar(statusPlayerEl, `No ar: ${faixa.titulo}, de ${faixa.artista}.`);
});

audio.addEventListener('pause', () => {
  atualizarControles();
  if (!audio.ended && audio.currentTime > 0) anunciar(statusPlayerEl, 'Prévia pausada.');
});

// Como numa rádio de verdade, ao fim da prévia segue para a próxima faixa
audio.addEventListener('ended', () => {
  atualizarControles();
  pularFaixa(1);
});

audio.addEventListener('timeupdate', atualizarProgresso);
audio.addEventListener('loadedmetadata', atualizarProgresso);

audio.addEventListener('error', () => {
  if (!estado.faixaAtualId) return;
  displayArtistaEl.textContent = 'Sinal fraco... tente outra faixa';
  anunciar(statusPlayerEl, 'Não foi possível carregar esta prévia. Tente outra música.');
  atualizarControles();
});

btnPlay.addEventListener('click', alternarReproducao);
btnAnterior.addEventListener('click', () => pularFaixa(-1));
btnProxima.addEventListener('click', () => pularFaixa(1));

inputVolume.addEventListener('input', () => {
  const valor = Number(inputVolume.value);
  audio.volume = valor / 100;
  inputVolume.setAttribute('aria-valuetext', `${valor}%`);
});


// 9. WHATSAPP (link e pedido de música)
function montarLinkWhatsApp(mensagem) {
  return `https://wa.me/${WHATSAPP_NUMERO}?text=${encodeURIComponent(mensagem)}`;
}

function montarMensagemPedido(pedido) {
  const linhas = [
    '📻 *Pedido para a Rádio Onda 90 FM*',
    '',
    `🎵 Música: ${pedido.musica}`,
    `🎤 Artista: ${pedido.artista}`,
    `🕒 Quero ouvir: ${ROTULOS_TURNO[pedido.turno]}`,
    `🙋 Ouvinte: ${pedido.nome}${pedido.cidade ? ` (${pedido.cidade})` : ''}`
  ];

  if (pedido.dedicatoria) {
    linhas.push('', `💌 Dedicatória: ${pedido.dedicatoria}`);
  }

  return linhas.join('\n');
}

function configurarLinksWhatsApp() {
  document.querySelectorAll('a[data-whatsapp]').forEach((link) => {
    link.href = montarLinkWhatsApp(link.dataset.whatsapp);
  });
}

function preencherPedido(id) {
  const faixa = obterFaixaPorId(id);
  if (!faixa) return;

  const campoMusica = document.getElementById('musica');
  const campoArtista = document.getElementById('artista');
  campoMusica.value = faixa.titulo;
  campoArtista.value = faixa.artista;
  limparErroCampo(campoMusica);
  limparErroCampo(campoArtista);

  document.getElementById('pedido').scrollIntoView({ behavior: comportamentoRolagem() });
  document.getElementById('nome').focus({ preventScroll: true });
}


// 10. VALIDAÇÃO ACESSÍVEL
const CAMPOS_OBRIGATORIOS = [
  { id: 'nome', msg: 'Informe seu nome (mínimo 2 caracteres).' },
  { id: 'musica', msg: 'Informe o nome da música.' },
  { id: 'artista', msg: 'Informe o artista ou a banda.' }
];

function definirErroCampo(elemento, mensagem) {
  elemento.setAttribute('aria-invalid', 'true');
  const spanErro = document.getElementById(`erro-${elemento.id}`);
  if (spanErro) spanErro.textContent = mensagem;
}

function limparErroCampo(elemento) {
  elemento.removeAttribute('aria-invalid');
  const spanErro = document.getElementById(`erro-${elemento.id}`);
  if (spanErro) spanErro.textContent = '';
}

// Espaços em branco não contam como preenchimento
function campoValido(campo) {
  const minimo = campo.minLength > 0 ? campo.minLength : 1;
  return campo.value.trim().length >= minimo && campo.checkValidity();
}

function definirErroTurno(mensagem) {
  radiosTurno.forEach((radio) => {
    if (mensagem) {
      radio.setAttribute('aria-invalid', 'true');
    } else {
      radio.removeAttribute('aria-invalid');
    }
  });
  erroTurno.textContent = mensagem;
}

function validarPedido() {
  let primeiroCampoInvalido = null;

  CAMPOS_OBRIGATORIOS.forEach(({ id, msg }) => {
    const campo = document.getElementById(id);
    if (campoValido(campo)) {
      limparErroCampo(campo);
      return;
    }
    definirErroCampo(campo, msg);
    primeiroCampoInvalido ??= campo;
  });

  const turnoSelecionado = formPedido.querySelector('input[name="turno"]:checked');
  if (turnoSelecionado) {
    definirErroTurno('');
  } else {
    definirErroTurno('Escolha quando você quer ouvir sua música.');
    primeiroCampoInvalido ??= radiosTurno[0];
  }

  // Move o foco para o primeiro erro encontrado (WCAG 3.3.1)
  primeiroCampoInvalido?.focus();
  return !primeiroCampoInvalido;
}

function exibirFeedbackPedido(pedido, link) {
  const texto = document.createElement('p');
  texto.textContent = `Valeu, ${pedido.nome}! Seu pedido de "${pedido.musica}" já está pronto no WhatsApp da rádio. É só tocar em enviar por lá.`;

  const alternativa = document.createElement('p');
  const linkAlternativo = document.createElement('a');
  linkAlternativo.href = link;
  linkAlternativo.target = '_blank';
  linkAlternativo.rel = 'noopener noreferrer';
  linkAlternativo.textContent = 'O WhatsApp não abriu? Envie o pedido por aqui (abre em nova aba)';
  alternativa.appendChild(linkAlternativo);

  feedbackPedido.replaceChildren(texto, alternativa);
  feedbackPedido.hidden = false;
  feedbackPedido.focus();
}

function atualizarContadorDedicatoria() {
  contadorDedicatoria.textContent = `${inputDedicatoria.value.length}/${inputDedicatoria.maxLength}`;
}


// 11. EVENT LISTENERS
// Menu mobile acessível
function fecharMenu({ devolverFoco = false } = {}) {
  menuLista.classList.remove('aberto');
  btnMenu.setAttribute('aria-expanded', 'false');
  btnMenu.setAttribute('aria-label', 'Abrir menu de navegação');
  if (devolverFoco) btnMenu.focus();
}

btnMenu.addEventListener('click', () => {
  const estaAberto = menuLista.classList.toggle('aberto');
  btnMenu.setAttribute('aria-expanded', String(estaAberto));
  btnMenu.setAttribute('aria-label', estaAberto ? 'Fechar menu' : 'Abrir menu de navegação');
});

menuLista.addEventListener('click', (evento) => {
  if (evento.target.closest('a')) fecharMenu();
});

document.addEventListener('keydown', (evento) => {
  if (evento.key === 'Escape' && menuLista.classList.contains('aberto')) {
    fecharMenu({ devolverFoco: true });
  }
});

// Filtros da discoteca
botoesFiltro.forEach((botao) => {
  botao.addEventListener('click', () => selecionarFiltro(botao.dataset.filtro));
});

// Delegação de eventos nos botões dos cards
listaMusicasEl.addEventListener('click', (evento) => {
  const botaoTocar = evento.target.closest('.btn-tocar');
  if (botaoTocar) {
    tocarFaixa(botaoTocar.dataset.id);
    return;
  }

  const botaoPedir = evento.target.closest('.btn-pedir');
  if (botaoPedir) preencherPedido(botaoPedir.dataset.id);
});

btnCarrosselAnterior.addEventListener('click', () => rolarCarrossel(-1));
btnCarrosselProximo.addEventListener('click', () => rolarCarrossel(1));

// Recalcula só quando a rolagem para (evita trabalho a cada pixel)
listaMusicasEl.addEventListener('scroll', () => {
  window.clearTimeout(temporizadorCarrossel);
  temporizadorCarrossel = window.setTimeout(atualizarCarrossel, 120);
}, { passive: true });

// Quantidade de cards visíveis muda com a largura da tela
const observadorCarrossel = new ResizeObserver(atualizarCarrossel);
observadorCarrossel.observe(listaMusicasEl);

// Busca na API
formBusca.addEventListener('submit', (evento) => {
  evento.preventDefault();
  const termo = inputBusca.value.trim();

  if (termo.length < 2) {
    definirErroCampo(inputBusca, 'Digite pelo menos 2 caracteres para buscar.');
    inputBusca.focus();
    return;
  }

  limparErroCampo(inputBusca);
  buscarMusicas(termo);
});

inputBusca.addEventListener('input', () => {
  if (inputBusca.getAttribute('aria-invalid') === 'true') limparErroCampo(inputBusca);
});

// Limpa o erro assim que o campo fica válido
formPedido.addEventListener('input', (evento) => {
  const campo = evento.target;

  if (campo.name === 'turno') {
    definirErroTurno('');
    return;
  }

  if (campo.getAttribute('aria-invalid') === 'true' && campoValido(campo)) {
    limparErroCampo(campo);
  }
});

inputDedicatoria.addEventListener('input', atualizarContadorDedicatoria);

// Envio do pedido: monta a mensagem e abre o WhatsApp
formPedido.addEventListener('submit', (evento) => {
  evento.preventDefault();
  feedbackPedido.hidden = true;

  if (!validarPedido()) return;

  const dados = new FormData(formPedido);
  const pedido = {
    nome: dados.get('nome').trim(),
    cidade: dados.get('cidade').trim(),
    musica: dados.get('musica').trim(),
    artista: dados.get('artista').trim(),
    turno: dados.get('turno'),
    dedicatoria: dados.get('dedicatoria').trim()
  };

  const link = montarLinkWhatsApp(montarMensagemPedido(pedido));
  window.open(link, '_blank', 'noopener,noreferrer');
  exibirFeedbackPedido(pedido, link);

  formPedido.reset();
  atualizarContadorDedicatoria();
});


// 12. INICIALIZAÇÃO
aplicarTema(raiz.dataset.tema === 'escuro' ? 'escuro' : 'claro');
aplicarContraste(raiz.classList.contains('alto-contraste'));
configurarLinksWhatsApp();
audio.volume = Number(inputVolume.value) / 100;
atualizarDisplay(null);
atualizarContadorDedicatoria();
document.getElementById('ano-atual').textContent = new Date().getFullYear();
carregarPlaylistInicial();