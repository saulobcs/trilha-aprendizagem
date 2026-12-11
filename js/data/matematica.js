const ITENS_VISUAIS = ["🍎", "🍌", "🍓", "🍪", "🌟", "🧸", "🦋", "🌼"];

export function gerarListaNumerosAteLimite(limite = 30) {
  const max = Math.max(1, Number(limite) || 30);
  const lista = [];
  for (let n = 1; n <= max; n += 1) {
    const faixa = n <= 10 ? "1-10" : n <= 20 ? "11-20" : "21-30+";
    lista.push({
      id: `num-${n}`,
      numero: n,
      faixa,
      item: ITENS_VISUAIS[(n - 1) % ITENS_VISUAIS.length],
      instrucao: `Coloque ${n} na cesta.`
    });
  }
  return lista;
}

export const CENAS_CONCRETAS_N2 = [
  {
    id: "coelhos-juntar",
    tipo: "juntar",
    emoji: "🐇",
    grupoInicial: 2,
    grupoChega: 2,
    resposta: 4,
    instrucao: "Havia 2 coelhinhos e chegaram mais 2. Quantos estão juntos agora?"
  },
  {
    id: "passarinhos-tirar",
    tipo: "tirar",
    emoji: "🐦",
    grupoInicial: 5,
    grupoSai: 2,
    resposta: 3,
    instrucao: "Havia 5 passarinhos e 2 voaram. Quantos ficaram?"
  },
  {
    id: "biscoitos-comparar",
    tipo: "comparar",
    emoji: "🍪",
    grupoA: 4,
    grupoB: 2,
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
