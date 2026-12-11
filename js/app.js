import { AudioService } from "./audio.js";
import { StorageService, DEFAULT_LIMITE_NUMEROS } from "./storage.js";
import { MENU_ITENS } from "./data/menu.js";
import {
  LETRAS_26,
  PALAVRAS_SILABAS_N2,
  TROCAS_PALAVRAS_N3
} from "./data/alfabetizacao.js";
import {
  FAIXAS_NUMEROS,
  gerarListaNumerosAteLimite,
  sortearNumeroAleatorio,
  CENAS_CONCRETAS_N2,
  PADROES_SEQUENCIA_N3
} from "./data/matematica.js";

const appEl = document.getElementById("app");
const tituloTopoEl = document.getElementById("tituloTopo");
const btnHomeEl = document.getElementById("btnHome");
const btnOuvirEl = document.getElementById("btnOuvirInstrucao");
const btnPaisEl = document.getElementById("btnAreaPais");

let estado = StorageService.carregar();
let instrucaoAtual = "Bem-vindo à Trilha Educativa Infantil. Toque em uma atividade para brincar.";
let telaAtual = { tipo: "home" };
let erroNaRodadaAtual = false;
let ultimoNumeroSorteado = null;
let indiceSequenciaLetra = 0;
let ultimoItemDitado = null;

function atualizarEstado(fn) {
  fn(estado);
  estado = StorageService.salvar(estado);
}

function definirInstrucao(texto) {
  instrucaoAtual = texto;
}

function falarInstrucaoAtual() {
  btnOuvirEl.classList.add("falando");
  AudioService.falar(instrucaoAtual, () => {
    btnOuvirEl.classList.remove("falando");
  });
}

function registrarAcertoRodada(chaveDominio, itemId) {
  let subiuNivel = false;

  atualizarEstado((s) => {
    if (!erroNaRodadaAtual && chaveDominio && itemId) {
      const lista = s.dominados[chaveDominio] || [];
      if (!lista.includes(itemId)) {
        lista.push(itemId);
        s.dominados[chaveDominio] = lista;
      }
    }
    s.estrelas += 1;
    s.rodadasNaSessao += 1;

    if (!s.travarNivelAutomatico) {
      if (s.trilhaA_nivel === 1 && s.dominados.letrasN1.length >= LETRAS_26.length) {
        s.trilhaA_nivel = 2;
        subiuNivel = true;
      } else if (s.trilhaA_nivel === 2 && s.dominados.silabasN2.length >= PALAVRAS_SILABAS_N2.length) {
        s.trilhaA_nivel = 3;
        subiuNivel = true;
      }

      const totalNumeros = gerarListaNumerosAteLimite(s.limiteNumeros).length;
      if (s.trilhaB_nivel === 1 && s.dominados.numerosN1.length >= totalNumeros) {
        s.trilhaB_nivel = 2;
        subiuNivel = true;
      } else if (s.trilhaB_nivel === 2 && s.dominados.cenasN2.length >= CENAS_CONCRETAS_N2.length) {
        s.trilhaB_nivel = 3;
        subiuNivel = true;
      }
    }
  });

  AudioService.tocarSucesso();
  AudioService.vibrarCurto();

  if (estado.rodadasNaSessao > 0 && estado.rodadasNaSessao % 6 === 0) {
    renderizarPausaAmigavel(subiuNivel);
    return;
  }

  renderizarCelebracao(subiuNivel);
}

function lidarErroSuave(elAlvo) {
  erroNaRodadaAtual = true;
  if (elAlvo) {
    elAlvo.classList.remove("suave-retorno");
    void elAlvo.offsetWidth;
    elAlvo.classList.add("suave-retorno");
  }
  AudioService.tocarToqueSuave();
  AudioService.falar("Quase lá, tente mais uma vez!");
}

function renderizarHome() {
  telaAtual = { tipo: "home" };
  tituloTopoEl.textContent = "Trilha Educativa Infantil";
  definirInstrucao("Escolha uma atividade: Letras e Sílabas, Números e Cestas, ou Ditado Lúdico.");

  appEl.innerHTML = `
    <div class="painel">
      <p><strong>Estrelinhas:</strong> ⭐ ${estado.estrelas} &nbsp;|&nbsp;
         <strong>Letras:</strong> Nível ${estado.trilhaA_nivel} (${estado.dominados.letrasN1.length}/${LETRAS_26.length}) &nbsp;|&nbsp;
         <strong>Números:</strong> Nível ${estado.trilhaB_nivel} (${estado.dominados.numerosN1.length}/${estado.limiteNumeros})</p>
    </div>
    <div class="grid-menu">
      ${MENU_ITENS.map((item) => `
        <button class="card-menu" type="button" data-menu-id="${item.id}" data-fala="${item.falaToque}">
          ${item.novo ? `<span class="selo-novo">NOVO</span>` : ""}
          <span class="emoji-grande">${item.emoji}</span>
          <span>${item.titulo}</span>
        </button>
      `).join("")}
    </div>
  `;

  appEl.querySelectorAll("[data-menu-id]").forEach((btn) => {
    btn.addEventListener("click", () => {
      AudioService.falar(btn.dataset.fala);
      const id = btn.dataset.menuId;
      if (id === "trilha-alfabetizacao") abrirAlfabetizacao();
      if (id === "trilha-matematica") abrirMatematica();
      if (id === "ditado-ludico") abrirDitadoLudico();
    });
  });
}

function escolherLetraNivel1(modo = "sequencial") {
  if (modo === "fixacao") {
    const pendentes = LETRAS_26.filter((l) => !estado.dominados.letrasN1.includes(l.letra));
    const pool = pendentes.length > 0 ? pendentes : LETRAS_26;
    const idx = Math.floor(Math.random() * pool.length);
    return { alvo: pool[idx], modo: "fixacao" };
  }

  // A cada 3 rodadas sequenciais, insere uma rodada aleatória de fixação
  if (estado.rodadasNaSessao > 0 && estado.rodadasNaSessao % 3 === 0) {
    const pendentes = LETRAS_26.filter((l) => !estado.dominados.letrasN1.includes(l.letra));
    const pool = pendentes.length > 0 ? pendentes : LETRAS_26;
    const idx = Math.floor(Math.random() * pool.length);
    return { alvo: pool[idx], modo: "fixacao" };
  }

  const pendentesSeq = LETRAS_26.filter((l) => !estado.dominados.letrasN1.includes(l.letra));
  if (pendentesSeq.length > 0) {
    return { alvo: pendentesSeq[0], modo: "sequencial" };
  }

  const alvo = LETRAS_26[indiceSequenciaLetra % LETRAS_26.length];
  indiceSequenciaLetra += 1;
  return { alvo, modo: "sequencial" };
}

function abrirAlfabetizacao(modoForcado = null) {
  telaAtual = { tipo: "alfabetizacao" };
  erroNaRodadaAtual = false;
  const nivel = estado.trilhaA_nivel;
  tituloTopoEl.textContent = `Letras e Sílabas · Nível ${nivel}`;

  if (nivel === 1) {
    const { alvo, modo } = escolherLetraNivel1(modoForcado || "sequencial");
    const rotuloModo = modo === "fixacao" ? "🎲 Fixação sorteada" : "🔤 Ordem da trilha";
    definirInstrucao(`Toque na letra que começa a palavra ${alvo.palavra.toLowerCase()}.`);

    const pct = Math.round((estado.dominados.letrasN1.length / LETRAS_26.length) * 100);
    appEl.innerHTML = `
      <div class="barra-progresso"><div style="width:${pct}%"></div></div>
      <div class="painel" style="text-align:center;">
        <p style="margin-top:0;"><strong>${rotuloModo}</strong> &nbsp;|&nbsp; Dominadas: <strong>${estado.dominados.letrasN1.length}/${LETRAS_26.length}</strong></p>
        <button id="btnFiguraApoio" class="emoji-grande" type="button" style="background:none;border:none;">${alvo.exemplo}</button>
        <p><strong>${alvo.letra}</strong> / <strong>${alvo.minuscula}</strong></p>
        <div class="opcoes-grid">
          ${alvo.opcoes.map((op) => `
            <button class="opcao-card" type="button" data-opcao="${op}">${op}</button>
          `).join("")}
        </div>
        <div style="margin-top:16px;">
          <button id="btnSortearFixacao" type="button">🎲 Sortear letra para fixação</button>
        </div>
      </div>
    `;

    document.getElementById("btnFiguraApoio").addEventListener("click", () => {
      AudioService.falar(`${alvo.palavra}, começa com ${alvo.letra}`);
    });

    document.getElementById("btnSortearFixacao").addEventListener("click", () => {
      abrirAlfabetizacao("fixacao");
    });

    appEl.querySelectorAll("[data-opcao]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const escolhida = btn.dataset.opcao;
        AudioService.falar(`Letra ${escolhida}`);
        if (escolhida === alvo.letra) {
          registrarAcertoRodada("letrasN1", alvo.letra);
        } else {
          lidarErroSuave(btn);
        }
      });
    });
    return;
  }

  if (nivel === 2) {
    const pendentes = PALAVRAS_SILABAS_N2.filter((p) => !estado.dominados.silabasN2.includes(p.id));
    const item = pendentes[0] || PALAVRAS_SILABAS_N2[estado.rodadasNaSessao % PALAVRAS_SILABAS_N2.length];
    const escolhidas = [];
    definirInstrucao("Toque nas sílabas na ordem certa para montar a palavra.");

    const pintar = () => {
      appEl.innerHTML = `
        <div class="painel" style="text-align:center;">
          <button id="btnImgSilaba" class="emoji-grande" type="button" style="background:none;border:none;">${item.imagem}</button>
          <div class="slots-silabas">
            ${item.silabas.map((_, idx) => `
              <div class="slot ${escolhidas[idx] ? "preenchido" : ""}">${escolhidas[idx] || ""}</div>
            `).join("")}
          </div>
          <div class="opcoes-grid">
            ${item.opcoes.map((sil) => `
              <button class="opcao-card" type="button" data-silaba="${sil}">${sil}</button>
            `).join("")}
          </div>
          <div style="margin-top:16px;">
            <button id="btnLimparSilabas" type="button">Limpar peças</button>
          </div>
        </div>
      `;

      document.getElementById("btnImgSilaba").addEventListener("click", () => {
        AudioService.falar(item.palavra);
      });

      document.getElementById("btnLimparSilabas").addEventListener("click", () => {
        escolhidas.length = 0;
        pintar();
      });

      appEl.querySelectorAll("[data-silaba]").forEach((btn) => {
        btn.addEventListener("click", () => {
          const sil = btn.dataset.silaba;
          AudioService.falar(sil);
          const posAtual = escolhidas.length;
          if (item.silabas[posAtual] === sil) {
            escolhidas.push(sil);
            pintar();
            if (escolhidas.length === item.silabas.length) {
              AudioService.falar(item.palavra, () => {
                registrarAcertoRodada("silabasN2", item.id);
              });
            }
          } else {
            lidarErroSuave(btn);
          }
        });
      });
    };

    pintar();
    return;
  }

  const pendentes3 = TROCAS_PALAVRAS_N3.filter((t) => !estado.dominados.trocasN3.includes(t.id));
  const troca = pendentes3[0] || TROCAS_PALAVRAS_N3[estado.rodadasNaSessao % TROCAS_PALAVRAS_N3.length];
  definirInstrucao(`Troque ${troca.remover} em ${troca.base} para formar ${troca.resultado}.`);

  appEl.innerHTML = `
    <div class="painel" style="text-align:center;">
      <div class="emoji-grande">${troca.imagem}</div>
      <p><strong>${troca.base}</strong> → <strong>${troca.resultado}</strong></p>
      <div class="opcoes-grid">
        ${troca.opcoes.map((op) => `
          <button class="opcao-card" type="button" data-troca="${op}">${op}</button>
        `).join("")}
      </div>
    </div>
  `;

  appEl.querySelectorAll("[data-troca]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const sil = btn.dataset.troca;
      AudioService.falar(sil);
      if (sil === troca.inserir) {
        registrarAcertoRodada("trocasN3", troca.id);
      } else {
        lidarErroSuave(btn);
      }
    });
  });
}

function abrirMatematica() {
  telaAtual = { tipo: "matematica" };
  erroNaRodadaAtual = false;
  const nivel = estado.trilhaB_nivel;
  tituloTopoEl.textContent = `Números e Cestas · Nível ${nivel}`;

  if (nivel === 1) {
    const lista = gerarListaNumerosAteLimite(estado.limiteNumeros);
    const alvo = sortearNumeroAleatorio(lista, estado.dominados.numerosN1, ultimoNumeroSorteado) || lista[0];
    ultimoNumeroSorteado = alvo.numero;
    let naCesta = 0;

    const instrucaoClara = `Coloque ${alvo.numero} ${alvo.item} na cesta. Faltam ${alvo.numero} para completar a meta.`;
    definirInstrucao(instrucaoClara);

    const adicionarQuantidade = (qtd) => {
      if (naCesta + qtd > alvo.numero) {
        lidarErroSuave(document.getElementById("cesta"));
        return;
      }
      naCesta += qtd;
      AudioService.falar(`${naCesta}`);
      pintar();
      if (naCesta === alvo.numero) {
        registrarAcertoRodada("numerosN1", alvo.id);
      }
    };

    const pintar = () => {
      const faltam = Math.max(0, alvo.numero - naCesta);
      const pct = Math.round((estado.dominados.numerosN1.length / lista.length) * 100);
      const previewItens =
        naCesta <= 24
          ? Array.from({ length: naCesta }).map(() => `<span style="font-size:2rem;">${alvo.item}</span>`).join("")
          : `<div style="text-align:center;">
               <div style="font-size:2.4rem;">${alvo.item}</div>
               <div style="font-size:1.4rem;font-weight:800;">${naCesta} unidades na cesta</div>
             </div>`;

      appEl.innerHTML = `
        <div class="barra-progresso"><div style="width:${pct}%"></div></div>
        <div class="painel" style="text-align:center;">
          <p style="font-size:1.35rem;font-weight:800;margin-top:0;">
            Meta: coloque <span style="color:#16499a;font-size:1.8rem;">${alvo.numero}</span> ${alvo.item} na cesta
          </p>
          <p style="margin:6px 0 14px;">
            Na cesta: <strong>${naCesta}</strong> &nbsp;|&nbsp; Faltam: <strong>${faltam}</strong> &nbsp;|&nbsp; Faixa: <strong>1 a ${estado.limiteNumeros}</strong>
          </p>
          <div class="opcoes-grid">
            <button id="btnAdd1" class="opcao-card btn-primario" type="button">
              <span class="emoji-grande">${alvo.item}</span>
              <span>+1</span>
            </button>
            ${alvo.numero >= 5 ? `
              <button id="btnAdd5" class="opcao-card" type="button">
                <span class="emoji-grande">${alvo.item}${alvo.item}</span>
                <span>+5</span>
              </button>
            ` : ""}
            <button id="btnLimparCesta" type="button">Esvaziar cesta</button>
          </div>
          <div id="cesta" class="cesta-zona" aria-label="Cesta">
            ${naCesta === 0 ? `<span>🧺 Cesta vazia — coloque ${alvo.numero} ${alvo.item}</span>` : previewItens}
          </div>
        </div>
      `;

      document.getElementById("btnAdd1").addEventListener("click", () => adicionarQuantidade(1));
      const btn5 = document.getElementById("btnAdd5");
      if (btn5) {
        btn5.addEventListener("click", () => adicionarQuantidade(5));
      }
      document.getElementById("btnLimparCesta").addEventListener("click", () => {
        naCesta = 0;
        pintar();
      });
    };

    pintar();
    return;
  }

  if (nivel === 2) {
    const pendentes = CENAS_CONCRETAS_N2.filter((c) => !estado.dominados.cenasN2.includes(c.id));
    const cena = pendentes[0] || CENAS_CONCRETAS_N2[estado.rodadasNaSessao % CENAS_CONCRETAS_N2.length];
    definirInstrucao(cena.instrucao);

    if (cena.tipo === "comparar") {
      appEl.innerHTML = `
        <div class="painel" style="text-align:center;">
          <div class="opcoes-grid">
            <button class="opcao-card" type="button" data-grupo="A">
              <div>${Array.from({ length: cena.grupoA }).map(() => cena.emoji).join(" ")}</div>
            </button>
            <button class="opcao-card" type="button" data-grupo="B">
              <div>${Array.from({ length: cena.grupoB }).map(() => cena.emoji).join(" ")}</div>
            </button>
          </div>
        </div>
      `;
      appEl.querySelectorAll("[data-grupo]").forEach((btn) => {
        btn.addEventListener("click", () => {
          if (btn.dataset.grupo === cena.resposta) {
            registrarAcertoRodada("cenasN2", cena.id);
          } else {
            lidarErroSuave(btn);
          }
        });
      });
      return;
    }

    const opcoesNum = [cena.resposta, Math.max(1, cena.resposta - 1), cena.resposta + 1];
    appEl.innerHTML = `
      <div class="painel" style="text-align:center;">
        <div class="emoji-grande">${Array.from({ length: cena.grupoInicial }).map(() => cena.emoji).join(" ")}</div>
        <p>${cena.tipo === "juntar" ? `Chegaram mais ${cena.grupoChega} ${cena.emoji}` : `Saíram ${cena.grupoSai} ${cena.emoji}`}</p>
        <div class="opcoes-grid">
          ${opcoesNum.map((num) => `<button class="opcao-card" type="button" data-num="${num}">${num}</button>`).join("")}
        </div>
      </div>
    `;
    appEl.querySelectorAll("[data-num]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const val = Number(btn.dataset.num);
        AudioService.falar(`${val}`);
        if (val === cena.resposta) {
          registrarAcertoRodada("cenasN2", cena.id);
        } else {
          lidarErroSuave(btn);
        }
      });
    });
    return;
  }

  const seq = PADROES_SEQUENCIA_N3[estado.rodadasNaSessao % PADROES_SEQUENCIA_N3.length];
  definirInstrucao(seq.instrucao);
  appEl.innerHTML = `
    <div class="painel" style="text-align:center;">
      <div class="emoji-grande">${seq.sequencia.join(" ")} ❓</div>
      <div class="opcoes-grid">
        ${seq.opcoes.map((op) => `<button class="opcao-card emoji-grande" type="button" data-seq="${op}">${op}</button>`).join("")}
      </div>
    </div>
  `;
  appEl.querySelectorAll("[data-seq]").forEach((btn) => {
    btn.addEventListener("click", () => {
      if (btn.dataset.seq === seq.correta) {
        registrarAcertoRodada(null, null);
      } else {
        lidarErroSuave(btn);
      }
    });
  });
}

function sortearItemDitado(nivel) {
  const opcoes =
    nivel === 1
      ? LETRAS_26.map((l) => l.letra)
      : PALAVRAS_SILABAS_N2.map((p) => p.palavra);
  const candidatos = opcoes.filter((item) => item !== ultimoItemDitado);
  const fonte = candidatos.length > 0 ? candidatos : opcoes;
  const escolhido = fonte[Math.floor(Math.random() * fonte.length)];
  ultimoItemDitado = escolhido;
  return escolhido;
}

function abrirDitadoLudico(itemDefinido = null) {
  telaAtual = { tipo: "ditado" };
  tituloTopoEl.textContent = "Ditado Lúdico";
  const nivel = estado.trilhaA_nivel;
  const itemDitado = itemDefinido || sortearItemDitado(nivel);
  let itensPraticados = 1;

  definirInstrucao("Ditado: escreva no papel com ajuda de um adulto a palavra ou letra ditada. Toque em Ditar agora ou Próximo.");

  const pintarDitado = () => {
    appEl.innerHTML = `
      <div class="painel" style="text-align:center;">
        <p style="margin-top:0;"><strong>Supervisão sugerida de um adulto:</strong> acompanhe a escrita no papel ou caderno com calma e incentivo.</p>
        <p>Itens ditados nesta rodada: <strong id="contadorDitado">${itensPraticados}</strong></p>
        <div class="opcoes-grid">
          <button id="btnDitarItem" class="btn-primario" type="button">🗣️ Ditar agora</button>
          <button id="btnRevelarDitado" type="button">👀 Revelar Resposta</button>
          <button id="btnProximoDitado" type="button">➡️ Próximo item</button>
        </div>
        <div id="respostaDitadoBox" style="margin-top:20px;font-size:2rem;font-weight:800;display:none;">
          ${itemDitado}
        </div>
        <div style="margin-top:20px;">
          <button id="btnConcluirDitado" class="btn-sucesso" type="button">Concluir ditado</button>
        </div>
      </div>
    `;

    document.getElementById("btnDitarItem").addEventListener("click", () => {
      AudioService.falar(itemDitado);
    });

    document.getElementById("btnRevelarDitado").addEventListener("click", () => {
      const box = document.getElementById("respostaDitadoBox");
      box.style.display = "block";
      AudioService.falar(`A resposta é ${itemDitado}`);
    });

    document.getElementById("btnProximoDitado").addEventListener("click", () => {
      const proximo = sortearItemDitado(nivel);
      itensPraticados += 1;
      abrirDitadoLudico(proximo);
      AudioService.falar(proximo);
    });

    document.getElementById("btnConcluirDitado").addEventListener("click", () => {
      atualizarEstado((s) => {
        s.estrelas += 1;
        s.rodadasNaSessao += 1;
      });
      AudioService.tocarSucesso();
      renderizarHome();
    });
  };

  pintarDitado();
}

function renderizarCelebracao(subiuNivel) {
  const msg = subiuNivel
    ? "Parabéns! Você completou a etapa e subiu de nível!"
    : "Muito bem! Você mandou super bem!";
  definirInstrucao(msg);

  appEl.innerHTML = `
    <div class="painel" style="text-align:center;">
      <div class="emoji-grande">🎉⭐</div>
      <h2>${msg}</h2>
      <div class="opcoes-grid">
        <button id="btnContinuar" class="btn-sucesso" type="button">Continuar brincando</button>
        <button id="btnVoltarMenu" type="button">Voltar ao início</button>
      </div>
    </div>
  `;

  document.getElementById("btnContinuar").addEventListener("click", () => {
    if (telaAtual.tipo === "alfabetizacao") abrirAlfabetizacao();
    else if (telaAtual.tipo === "matematica") abrirMatematica();
    else renderizarHome();
  });
  document.getElementById("btnVoltarMenu").addEventListener("click", renderizarHome);
}

function renderizarPausaAmigavel(subiuNivel) {
  const msgPausa = "Muito bem! Que tal beber uma água, olhar pela janela ou brincar fora das telas?";
  definirInstrucao(msgPausa);

  appEl.innerHTML = `
    <div class="painel" style="text-align:center;">
      <div class="emoji-grande">💧🌿</div>
      <h2>Hora de dar uma pausa!</h2>
      <p>${msgPausa}</p>
      ${subiuNivel ? `<p><strong>Novo nível liberado!</strong></p>` : ""}
      <div class="opcoes-grid">
        <button id="btnDescansarInicio" class="btn-primario" type="button">Ir para o início</button>
        <button id="btnSeguirMesmoAssim" type="button">Fazer mais uma rodada</button>
      </div>
    </div>
  `;

  document.getElementById("btnDescansarInicio").addEventListener("click", renderizarHome);
  document.getElementById("btnSeguirMesmoAssim").addEventListener("click", () => {
    if (telaAtual.tipo === "alfabetizacao") abrirAlfabetizacao();
    else if (telaAtual.tipo === "matematica") abrirMatematica();
    else renderizarHome();
  });
}

function abrirAreaPais() {
  telaAtual = { tipo: "pais" };
  tituloTopoEl.textContent = "Área dos Pais";
  definirInstrucao("Área protegida para adultos.");

  const a = Math.floor(Math.random() * 5) + 3;
  const b = Math.floor(Math.random() * 5) + 2;
  const somaCorreta = a + b;

  appEl.innerHTML = `
    <div class="painel">
      <h2>Trava para adultos</h2>
      <p>Responda quanto é <strong>${a} + ${b}</strong> para abrir:</p>
      <div class="campo-pais">
        <input id="inputTravaPais" type="number" inputmode="numeric" placeholder="Digite o resultado" />
        <button id="btnDesbloquearPais" class="btn-primario" type="button">Abrir Área dos Pais</button>
      </div>
    </div>
  `;

  document.getElementById("btnDesbloquearPais").addEventListener("click", () => {
    const val = Number(document.getElementById("inputTravaPais").value);
    if (val === somaCorreta) {
      renderizarPainelPaisDesbloqueado();
    } else {
      AudioService.falar("Resposta incorreta. Tente novamente.");
    }
  });
}

function renderizarPainelPaisDesbloqueado() {
  const opcoesFaixa = Object.values(FAIXAS_NUMEROS)
    .map(
      (f) =>
        `<option value="${f.max}" ${Number(estado.limiteNumeros) === f.max ? "selected" : ""}>${f.rotulo}</option>`
    )
    .join("");

  appEl.innerHTML = `
    <div class="painel">
      <h2>Configurações e Progresso</h2>
      <p><strong>Estrelas:</strong> ${estado.estrelas} · <strong>Rodadas na sessão:</strong> ${estado.rodadasNaSessao}</p>

      <div class="campo-pais">
        <label for="selNivelA">Nível — Letras e Sílabas</label>
        <select id="selNivelA">
          <option value="1" ${estado.trilhaA_nivel === 1 ? "selected" : ""}>Nível 1 (Letras A–Z)</option>
          <option value="2" ${estado.trilhaA_nivel === 2 ? "selected" : ""}>Nível 2 (Sílabas e Palavras)</option>
          <option value="3" ${estado.trilhaA_nivel === 3 ? "selected" : ""}>Nível 3 (Troca de Sílabas)</option>
        </select>
      </div>

      <div class="campo-pais">
        <label for="selNivelB">Nível — Números e Cestas</label>
        <select id="selNivelB">
          <option value="1" ${estado.trilhaB_nivel === 1 ? "selected" : ""}>Nível 1 (Contagem e Cestas)</option>
          <option value="2" ${estado.trilhaB_nivel === 2 ? "selected" : ""}>Nível 2 (Cenas Visuais)</option>
          <option value="3" ${estado.trilhaB_nivel === 3 ? "selected" : ""}>Nível 3 (Sequências)</option>
        </select>
      </div>

      <div class="campo-pais">
        <label for="selFaixaNumeros">Faixa de Números (Preset rápido)</label>
        <select id="selFaixaNumeros">
          ${opcoesFaixa}
          <option value="custom" ${![10, 15, 20, 30, 50].includes(Number(estado.limiteNumeros)) ? "selected" : ""}>Personalizado (${estado.limiteNumeros})</option>
        </select>
      </div>

      <div class="campo-pais">
        <label for="inputLimiteNumeros">Limite máximo exato (5 a 100 · Padrão inicial: ${DEFAULT_LIMITE_NUMEROS})</label>
        <input id="inputLimiteNumeros" type="number" min="5" max="100" value="${estado.limiteNumeros}" />
      </div>

      <div class="campo-pais">
        <label>
          <input id="chkTravarAuto" type="checkbox" ${estado.travarNivelAutomatico ? "checked" : ""} />
          Travar subida automática de nível
        </label>
      </div>

      <div class="opcoes-grid">
        <button id="btnSalvarPais" class="btn-sucesso" type="button">Salvar ajustes</button>
        <button id="btnExportarJson" type="button">Exportar JSON</button>
        <button id="btnImportarJson" type="button">Importar JSON</button>
        <button id="btnResetarTudo" type="button">Resetar progresso</button>
      </div>
      <input id="fileImportJson" type="file" accept="application/json" style="display:none;" />
    </div>
  `;

  const selFaixa = document.getElementById("selFaixaNumeros");
  const inputLimite = document.getElementById("inputLimiteNumeros");

  selFaixa.addEventListener("change", () => {
    if (selFaixa.value !== "custom") {
      inputLimite.value = selFaixa.value;
    }
  });

  inputLimite.addEventListener("input", () => {
    const val = Number(inputLimite.value);
    selFaixa.value = [10, 15, 20, 30, 50].includes(val) ? String(val) : "custom";
  });

  document.getElementById("btnSalvarPais").addEventListener("click", () => {
    const novoLimite = Number(inputLimite.value) || DEFAULT_LIMITE_NUMEROS;
    atualizarEstado((s) => {
      s.trilhaA_nivel = Number(document.getElementById("selNivelA").value);
      s.trilhaB_nivel = Number(document.getElementById("selNivelB").value);
      s.limiteNumeros = Math.min(100, Math.max(5, novoLimite));
      s.travarNivelAutomatico = document.getElementById("chkTravarAuto").checked;
    });
    AudioService.tocarSucesso();
    renderizarHome();
  });

  document.getElementById("btnExportarJson").addEventListener("click", () => {
    StorageService.exportarJson();
  });

  const fileInput = document.getElementById("fileImportJson");
  document.getElementById("btnImportarJson").addEventListener("click", () => fileInput.click());
  fileInput.addEventListener("change", (ev) => {
    const arquivo = ev.target.files?.[0];
    if (!arquivo) return;
    const leitor = new FileReader();
    leitor.onload = () => {
      const importado = StorageService.importarJson(String(leitor.result || ""));
      if (importado) {
        estado = importado;
        AudioService.tocarSucesso();
        renderizarHome();
      }
    };
    leitor.readAsText(arquivo);
  });

  document.getElementById("btnResetarTudo").addEventListener("click", () => {
    estado = StorageService.resetar();
    renderizarHome();
  });
}

btnHomeEl.addEventListener("click", renderizarHome);
btnOuvirEl.addEventListener("click", falarInstrucaoAtual);
btnPaisEl.addEventListener("click", abrirAreaPais);

if ("serviceWorker" in navigator) {
  window.addEventListener("load", () => {
    navigator.serviceWorker.register("./sw.js").catch(() => {});
  });
}

renderizarHome();
