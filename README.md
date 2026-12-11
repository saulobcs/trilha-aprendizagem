# Trilha Educativa Infantil — App Educativo Infantil (2º Período / 4 a 6 anos)

Web App educativo estático e PWA (funciona offline após carregar), pensado para apoiar a alfabetização inicial e a noção de quantidade de forma lúdica, segura e sem pressão.

## Princípios do Projeto
- **100% infantil e seguro:** vocabulário, ícones/emojis e atividades acolhedores e apropriados para crianças de 4 a 6 anos.
- **Acessibilidade pré-leitora:** sem exigir leitura; áudio em `pt-BR` (`window.speechSynthesis`) acionado sob demanda (sem reprodução automática ao abrir a tela), com botão de ouvir/repetir instrução sempre visível e fala ao tocar em elementos.
- **Sem "conta seca" (`2 + 2 = ?`) e sem punição:** manipulação visual, arrastar/tocar, dicas suaves e pausa sugerida a cada 6 rodadas.
- **Ditado Lúdico:** dita letra, sílaba ou palavra por voz com resposta oculta para escrita no papel/caderno (com supervisão sugerida de um adulto) e botão para revelar a resposta sob demanda.
- **Área dos Pais:** protegida por trava simples para adultos; permite ajustar níveis, travar/destravar avanço automático, definir o limite de números a explorar (padrão `30`) e exportar/importar JSON.

## Como Publicar Gratuitamente (GitHub Pages)
1. Envie os arquivos para a branch `main` deste repositório.
2. Vá em **Settings > Pages**.
3. Em **Build and deployment**, escolha **Deploy from a branch**, selecione `main` e `/ (root)`, e salve.
