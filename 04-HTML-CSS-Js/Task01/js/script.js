   const CHAVE_FONTE = 'umbrella-tamanho-fonte';
   const CHAVE_CONTRASTE = 'umbrella-alto-contraste';
   const CHAVE_TEMA = 'umbrella-tema';
   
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
     }
   }

   const raiz = document.documentElement;
   
   const TAMANHO_PADRAO = 100;
   const TAMANHO_MINIMO = 90;
   const TAMANHO_MAXIMO = 150;
   const PASSO = 10;

   let tamanhoAtual = Number(lerPreferencia(CHAVE_FONTE)) || TAMANHO_PADRAO;
   
   function aplicarTamanhoFonte() {
     raiz.style.fontSize = `${tamanhoAtual}%`;
     salvarPreferencia(CHAVE_FONTE, String(tamanhoAtual));
   }
   
   aplicarTamanhoFonte(); 
   
   document.querySelector('#btn-aumentar-fonte')?.addEventListener('click', () => {
     if (tamanhoAtual < TAMANHO_MAXIMO) {
       tamanhoAtual += PASSO;
       aplicarTamanhoFonte();
     }
   });
   
   document.querySelector('#btn-diminuir-fonte')?.addEventListener('click', () => {
     if (tamanhoAtual > TAMANHO_MINIMO) {
       tamanhoAtual -= PASSO;
       aplicarTamanhoFonte();
     }
   });
   
   /**
    * 
    * @param {HTMLElement} botao  
    * @param {HTMLElement} alvo   
    * @param {string} classe      
    * @param {boolean} [ligar]    
    * @returns {boolean}          
    */
   function alternarEstado(botao, alvo, classe, ligar) {
     const estavaLigado = botao.getAttribute('aria-pressed') === 'true';
     const ficaLigado = ligar ?? !estavaLigado;   
   
    
     botao.setAttribute('aria-pressed', String(ficaLigado));
     alvo.classList.toggle(classe, ficaLigado);
   
     return ficaLigado;
   }
   
   const botaoContraste = document.querySelector('#btn-contraste');
   
   if (botaoContraste && lerPreferencia(CHAVE_CONTRASTE) === 'true') {
     alternarEstado(botaoContraste, document.body, 'alto-contraste', true);
   }
   
   botaoContraste?.addEventListener('click', () => {
     const ligado = alternarEstado(botaoContraste, document.body, 'alto-contraste');
     salvarPreferencia(CHAVE_CONTRASTE, String(ligado));
   });

   const botaoTema = document.querySelector('#btn-tema');

if (botaoTema) {
  const comecarClaro = lerPreferencia(CHAVE_TEMA) === 'claro';
  alternarEstado(botaoTema, document.body, 'tema-claro', comecarClaro);
}

botaoTema?.addEventListener('click', () => {
  const claroLigado = alternarEstado(botaoTema, document.body, 'tema-claro');
  salvarPreferencia(CHAVE_TEMA, claroLigado ? 'claro' : 'escuro');
});
   
   const filtrosDeImagem = [
     { botao: '#btn-filtro-imagem', imagem: '#imagem-banner' },
     { botao: '#btn-filtro-atendimento', imagem: '#img-banner' },
   ];
   
   filtrosDeImagem.forEach(({ botao, imagem }) => {
     const elementoBotao = document.querySelector(botao);
     const elementoImagem = document.querySelector(imagem);

     if (!elementoBotao || !elementoImagem) {
       return;
     }
   
     elementoBotao.addEventListener('click', () => {
       alternarEstado(elementoBotao, elementoImagem, 'imagem-filtrada');
     });
   });

   const conteudoPrincipal = document.querySelector('#conteudo-principal');
   
   document.querySelector('.skip-link')?.addEventListener('click', () => {
     conteudoPrincipal?.focus();
   });

   const anoAtual = document.querySelector('#ano-atual');
   if (anoAtual) {
     anoAtual.textContent = new Date().getFullYear();
   }
   
   const formulario = document.querySelector('#form-solicitacao');
   const mensagemEnvio = document.querySelector('#mensagem-envio');
   
   function buscarAreaDeErro(campo) {
     return document.querySelector(`#erro-${campo.name}`);
   }
   
   function mostrarErro(campo) {
     const primeiroDoGrupo = formulario.querySelector(`[name="${campo.name}"]`);
     const texto = primeiroDoGrupo?.dataset.mensagem ?? campo.validationMessage;
   
     campo.setAttribute('aria-invalid', 'true');
   
     const areaErro = buscarAreaDeErro(campo);
     if (areaErro) {
       areaErro.textContent = texto;
     }
   }
   
   function limparErro(campo) {
     formulario
       .querySelectorAll(`[name="${campo.name}"]`)
       .forEach((item) => item.removeAttribute('aria-invalid'));
   
     const areaErro = buscarAreaDeErro(campo);
     if (areaErro) {
       areaErro.textContent = '';
     }
   }
   
   formulario?.addEventListener('invalid', (evento) => {
     mostrarErro(evento.target);
   }, true);
   
   formulario?.addEventListener('input', (evento) => {
     if (evento.target.validity?.valid) {
       limparErro(evento.target);
     }
   });

   formulario?.addEventListener('submit', (evento) => {
     evento.preventDefault();  
   
     const nome = formulario.querySelector('#nome')?.value.trim() ?? '';
   
     if (mensagemEnvio) {
       mensagemEnvio.textContent =
         `Obrigado, ${nome}! Recebemos sua solicitação e vamos responder em até 1 dia útil.`;
     }
   
     formulario.reset();
   });