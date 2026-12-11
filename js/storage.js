const STORAGE_KEY = "TRILHA_EDUCATIVA_ESTADO_V1";

export const DEFAULT_LIMITE_NUMEROS = 15;

export const ESTADO_PADRAO = {
  trilhaA_nivel: 1,
  trilhaB_nivel: 1,
  travarNivelAutomatico: false,
  limiteNumeros: DEFAULT_LIMITE_NUMEROS,
  estrelas: 0,
  rodadasNaSessao: 0,
  dominados: {
    letrasN1: [],
    silabasN2: [],
    trocasN3: [],
    numerosN1: [],
    cenasN2: [],
    padroesN3: []
  }
};

function normalizarEstado(rawObj) {
  const base = JSON.parse(JSON.stringify(ESTADO_PADRAO));
  if (!rawObj || typeof rawObj !== "object") return base;

  const limite = Number(rawObj.limiteNumeros);
  return {
    ...base,
    ...rawObj,
    trilhaA_nivel: [1, 2, 3].includes(Number(rawObj.trilhaA_nivel)) ? Number(rawObj.trilhaA_nivel) : 1,
    trilhaB_nivel: [1, 2, 3].includes(Number(rawObj.trilhaB_nivel)) ? Number(rawObj.trilhaB_nivel) : 1,
    travarNivelAutomatico: Boolean(rawObj.travarNivelAutomatico),
    limiteNumeros: Number.isFinite(limite) && limite >= 5 && limite <= 100 ? limite : DEFAULT_LIMITE_NUMEROS,
    estrelas: Number.isFinite(Number(rawObj.estrelas)) ? Number(rawObj.estrelas) : 0,
    rodadasNaSessao: Number.isFinite(Number(rawObj.rodadasNaSessao)) ? Number(rawObj.rodadasNaSessao) : 0,
    dominados: {
      ...base.dominados,
      ...(rawObj.dominados && typeof rawObj.dominados === "object" ? rawObj.dominados : {})
    }
  };
}

export const StorageService = {
  carregar() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      return normalizarEstado(raw ? JSON.parse(raw) : null);
    } catch {
      return normalizarEstado(null);
    }
  },

  salvar(estado) {
    const normalizado = normalizarEstado(estado);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(normalizado));
    return normalizado;
  },

  resetar() {
    const limpo = normalizarEstado(null);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(limpo));
    return limpo;
  },

  exportarJson() {
    const dados = localStorage.getItem(STORAGE_KEY) || JSON.stringify(ESTADO_PADRAO);
    const blob = new Blob([dados], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = `trilha-educativa-progresso-${new Date().toISOString().slice(0, 10)}.json`;
    link.click();
    URL.revokeObjectURL(url);
  },

  importarJson(textoJson) {
    try {
      const parsed = JSON.parse(textoJson);
      if (!parsed || typeof parsed !== "object") return null;
      return this.salvar(parsed);
    } catch {
      return null;
    }
  }
};
