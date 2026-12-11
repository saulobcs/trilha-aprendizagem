export const FAMILIAS_SILABICAS = [
  "BA", "BE", "BI", "BO", "BU",
  "SA", "SE", "SI", "SO", "SU",
  "PA", "PE", "PI", "PO", "PU",
  "MA", "ME", "MI", "MO", "MU",
  "LA", "LE", "LI", "LO", "LU",
  "CA", "CO", "CU"
];

export const LETRAS_26 = [
  { letra: "A", minuscula: "a", som: "som da letra A", exemplo: "🐝", palavra: "ABELHA", opcoes: ["A", "E", "O", "I"] },
  { letra: "B", minuscula: "b", som: "som da letra B", exemplo: "⚽", palavra: "BOLA", opcoes: ["B", "P", "D", "T"] },
  { letra: "C", minuscula: "c", som: "som da letra C", exemplo: "🐶", palavra: "CACHORRO", opcoes: ["C", "G", "S", "M"] },
  { letra: "D", minuscula: "d", som: "som da letra D", exemplo: "🦕", palavra: "DINOSSAURO", opcoes: ["D", "B", "P", "L"] },
  { letra: "E", minuscula: "e", som: "som da letra E", exemplo: "🐘", palavra: "ELEFANTE", opcoes: ["E", "A", "I", "U"] },
  { letra: "F", minuscula: "f", som: "som da letra F", exemplo: "🌸", palavra: "FLOR", opcoes: ["F", "V", "P", "B"] },
  { letra: "G", minuscula: "g", som: "som da letra G", exemplo: "🐱", palavra: "GATO", opcoes: ["G", "C", "J", "M"] },
  { letra: "H", minuscula: "h", som: "som da letra H", exemplo: "🦛", palavra: "HIPOPÓTAMO", opcoes: ["H", "A", "O", "L"] },
  { letra: "I", minuscula: "i", som: "som da letra I", exemplo: "🏝️", palavra: "ILHA", opcoes: ["I", "E", "U", "A"] },
  { letra: "J", minuscula: "j", som: "som da letra J", exemplo: "🏺", palavra: "JARRA", opcoes: ["J", "G", "L", "S"] },
  { letra: "K", minuscula: "k", som: "som da letra K", exemplo: "🐨", palavra: "COALA", opcoes: ["K", "C", "T", "P"] },
  { letra: "L", minuscula: "l", som: "som da letra L", exemplo: "🦁", palavra: "LEÃO", opcoes: ["L", "M", "N", "B"] },
  { letra: "M", minuscula: "m", som: "som da letra M", exemplo: "🍎", palavra: "MAÇÃ", opcoes: ["M", "N", "L", "P"] },
  { letra: "N", minuscula: "n", som: "som da letra N", exemplo: "☁️", palavra: "NUVEM", opcoes: ["N", "M", "L", "S"] },
  { letra: "O", minuscula: "o", som: "som da letra O", exemplo: "🐻", palavra: "OSSO", opcoes: ["O", "U", "A", "E"] },
  { letra: "P", minuscula: "p", som: "som da letra P", exemplo: "🦆", palavra: "PATO", opcoes: ["P", "B", "D", "T"] },
  { letra: "Q", minuscula: "q", som: "som da letra Q", exemplo: "🧀", palavra: "QUEIJO", opcoes: ["Q", "C", "G", "P"] },
  { letra: "R", minuscula: "r", som: "som da letra R", exemplo: "🌈", palavra: "ARCO-ÍRIS", opcoes: ["R", "L", "S", "M"] },
  { letra: "S", minuscula: "s", som: "som da letra S", exemplo: "☀️", palavra: "SOL", opcoes: ["S", "C", "F", "Z"] },
  { letra: "T", minuscula: "t", som: "som da letra T", exemplo: "🐢", palavra: "TARTARUGA", opcoes: ["T", "D", "P", "B"] },
  { letra: "U", minuscula: "u", som: "som da letra U", exemplo: "🍇", palavra: "UVA", opcoes: ["U", "O", "A", "I"] },
  { letra: "V", minuscula: "v", som: "som da letra V", exemplo: "⛵", palavra: "VELEIRO", opcoes: ["V", "F", "B", "L"] },
  { letra: "W", minuscula: "w", som: "som da letra W", exemplo: "🧇", palavra: "WAFFLE", opcoes: ["W", "U", "V", "M"] },
  { letra: "X", minuscula: "x", som: "som da letra X", exemplo: "🫖", palavra: "XÍCARA", opcoes: ["X", "C", "S", "P"] },
  { letra: "Y", minuscula: "y", som: "som da letra Y", exemplo: "🪀", palavra: "IOIÔ", opcoes: ["Y", "I", "U", "J"] },
  { letra: "Z", minuscula: "z", som: "som da letra Z", exemplo: "🦓", palavra: "ZEBRA", opcoes: ["Z", "S", "C", "B"] }
];

export const PALAVRAS_SILABAS_N2 = [
  { id: "sapo", palavra: "SAPO", silabas: ["SA", "PO"], imagem: "🐸", opcoes: ["SA", "PO", "LA", "ME"] },
  { id: "bola", palavra: "BOLA", silabas: ["BO", "LA"], imagem: "⚽", opcoes: ["BO", "LA", "PA", "CO"] },
  { id: "mala", palavra: "MALA", silabas: ["MA", "LA"], imagem: "🧳", opcoes: ["MA", "LA", "SA", "PE"] },
  { id: "pato", palavra: "PATO", silabas: ["PA", "TO"], imagem: "🦆", opcoes: ["PA", "TO", "BA", "LO"] },
  { id: "casa", palavra: "CASA", silabas: ["CA", "SA"], imagem: "🏡", opcoes: ["CA", "SA", "MA", "PO"] },
  { id: "lua", palavra: "LUA", silabas: ["LU", "A"], imagem: "🌙", opcoes: ["LU", "A", "LA", "SO"] }
];

export const TROCAS_PALAVRAS_N3 = [
  {
    id: "mala-sala",
    base: "MALA",
    remover: "MA",
    inserir: "SA",
    resultado: "SALA",
    imagem: "🛋️",
    opcoes: ["SA", "MA", "PA", "LA"]
  },
  {
    id: "bola-cola",
    base: "BOLA",
    remover: "BO",
    inserir: "CO",
    resultado: "COLA",
    imagem: "🧴",
    opcoes: ["CO", "BO", "SA", "LU"]
  },
  {
    id: "pato-mato",
    base: "PATO",
    remover: "PA",
    inserir: "MA",
    resultado: "MATO",
    imagem: "🌿",
    opcoes: ["MA", "PA", "LA", "SO"]
  }
];
