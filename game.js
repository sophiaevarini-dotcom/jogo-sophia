// Catálogo de roupas disponíveis no guarda-roupa
const catalogoRoupas = {
  cima: [
    { id: "regata", nome: "Regata leve", classeVisual: "estilo-regata" },
    { id: "camiseta", nome: "Camiseta", classeVisual: "estilo-camiseta" },
    { id: "casaco", nome: "Casaco pesado", classeVisual: "estilo-casaco" },
    { id: "impermeavel", nome: "Capa de chuva", classeVisual: "estilo-impermeavel" },
    { id: "tunica", nome: "Túnica longa", classeVisual: "estilo-tunica" }
  ],
  baixo: [
    { id: "shorts", nome: "Shorts", classeVisual: "estilo-shorts" },
    { id: "calca-leve", nome: "Calça leve", classeVisual: "estilo-calca-leve" },
    { id: "calca-termica", nome: "Calça térmica", classeVisual: "estilo-calca-termica" },
    { id: "saia-longa", nome: "Saia longa", classeVisual: "estilo-saia-longa" }
  ],
  acessorio: [
    { id: "sandalia", nome: "Sandália", rotulo: "Sandália" },
    { id: "tenis", nome: "Tênis", rotulo: "Tênis" },
    { id: "bota-neve", nome: "Bota e gorro", rotulo: "Bota + Gorro" },
    { id: "lenco-sol", nome: "Lenço e óculos", rotulo: "Lenço + Óculos" },
    { id: "guarda-chuva", nome: "Galocha e guarda-chuva", rotulo: "Galocha" }
  ]
};

// Lista dos 10 países (da dificuldade mais fácil para a mais desafiadora)
const listaPaises = [
  {
    nome: "Brasil (Litoral do Nordeste)",
    continente: "América do Sul",
    temperatura: "31°C • Clima Tropical",
    climaJanela: "sol",
    dica: "Praias ensolaradas e calor o ano inteiro perto da Linha do Equador. Escolha roupas bem frescas para caminhar na orla!",
    correto: { cima: "regata", baixo: "shorts", acessorio: "sandalia" },
    explicacaoAcerto: "Perfeito! Regiões tropicais próximas ao Equador recebem muito sol e calor, pedindo roupas leves e abertas.",
    explicacaoErro: "No litoral tropical do Brasil faz muito calor. O ideal era usar regata leve, shorts e sandália para não passar calor!"
  },
  {
    nome: "Islândia",
    continente: "Europa",
    temperatura: "-4°C • Clima Subpolar",
    climaJanela: "neve",
    dica: "Fica bem perto do Círculo Polar Ártico, com vento gelado, neve e geleiras. Você precisa se proteger muito bem do frio!",
    correto: { cima: "casaco", baixo: "calca-termica", acessorio: "bota-neve" },
    explicacaoAcerto: "Excelente! Em latitudes altas como a Islândia, o frio é intenso e exige casaco pesado, calça térmica, bota e gorro.",
    explicacaoErro: "Perto do Ártico as temperaturas ficam abaixo de zero! Você precisava de casaco pesado, calça térmica e bota com gorro."
  },
  {
    nome: "Inglaterra (Londres)",
    continente: "Europa",
    temperatura: "13°C • Temperado Oceânico",
    climaJanela: "chuva",
    dica: "