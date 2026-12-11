const ITENS_VISUAIS = ["🍎", "🍌", "🍓", "🍪", "🌟", "🧸", "🦋", "🌼", "🍇", "🍊"];

export const FAIXAS_NUMEROS = {
  "1-10": { min: 1, max: 10, rotulo: "1 a 10 (Números menores)" },
  "1-15": { min: 1, max: 15, rotulo: "1 a 15 (Mistura inicial)" },
  "1-20": { min: 1, max: 20, rotulo: "1 a 20" },
  "1-30": { min: 1, max: 30, rotulo: "1 a 30" },
  "1-50": { min: 1, max: 50, rotulo: "1 a 50" }
};

export function gerarListaNumerosAteLimite(limite = 15) {
  const max = Math.max(5, Math.min(100, Number(limite) || 15));
  const lista = [];
  for (let n = 1; n <= max; n += 1) {
    const faixa = n <= 10 ? "1-10" : n <= 15 ? "11-15" : n <= 20 ? "16-20" : n <= 30 ? "21-30" : "31+";
    lista.push({
      id: `num-${n}`,
      numero: n,
      faixa,
      item: ITENS_VISUAIS[(n - 1) % ITENS_VISUAIS.length],
      instrucao: `Coloque ${n} ${ITENS_VISUAIS[(n - 1) % ITENS_VISUAIS.length]} na cesta.`
    });
  }
  return lista;
}

export function sortearNumeroAleatorio(lista, dominadosIds = [], ultimoNumero = null) {
  if (!Array.isArray(lista) || lista.length === 0) return null;
  const naoDominados = lista.filter((item) => !dominadosIds.includes(item.id));
  const poolBase = naoDominados.length > 0 ? naoDominados : lista;

  // Nos primeiros contatos, prioriza uma mistura equilibrada de números menores (até 10) com alguns até o limite
  const menores = poolBase.filter((item) => item.numero <= 10);
  const maiores = poolBase.filter((item) => item.numero > 10);
  let poolEscolhido = poolBase;

  if (menores.length > 0 && maiores.length > 0) {
    const usarMenor = Math.random() < 0.7;
    poolEscolhido = usarMenor ? menores : maiores;
  }

  const semRepetirUltimo =
    poolEscolhido.length > 1 && ultimoNumero !== null
      ? poolEscolhido.filter((item) => item.numero !== ultimoNumero)
      : poolEscolhido;

  const fonte = semRepetirUltimo.length > 0 ? semRepetirUltimo : poolEscolhido;
  const idx = Math.floor(Math.random() * fonte.length);
  return fonte[idx];
}

export const CENAS_CONCRETAS_N2 = [
  {
    id: "coelhos-juntar",
    tipo: "juntar",
    emoji: "🐇",
    grupoInicial: 3,
    grupoChega: 4,
    resposta: 7,
    instrucao: "Havia 3 coelhinhos e chegaram mais 4. Quantos estão juntos agora?"
  },
  {
    id: "passarinhos-tirar",
    tipo: "tirar",
    emoji: "🐦",
    grupoInicial: 8,
    grupoSai: 3,
    resposta: 5,
    instrucao: "Havia 8 passarinhos e 3 voaram. Quantos ficaram?"
  },
  {
    id: "biscoitos-comparar",
    tipo: "comparar",
    emoji: "🍪",
    grupoA: 7,
    grupoB: 4,
    resposta: "A",
    instrucao: "Toque no grupo que tem mais biscoitos."
  }
];

export const PADROES_SEQUENCIA_N3 = [
  {
    id: "seq-frutas",
    sequencia: ["🍎", "🍌", "🍎", "🍌"],
    opcoes: ["🍎", "🍌", "🌟"],
    correta: "🍎",
    instrucao: "Qual vem depois na sequência de frutas?"
  },
  {
    id: "seq-ceu",
    sequencia: ["☀️", "🌙", "☀️", "🌙"],
    opcoes: ["🌙", "☀️", "🦋"],
    correta: "☀️",
    instrucao: "Qual vem depois na sequência?"
  }
];
