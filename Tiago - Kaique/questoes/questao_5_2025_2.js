// O método 'aggregate' processa dados através de um pipeline de estágios.
db.Filmes.aggregate([
  // Estágio 1: Agrupar os documentos.
  {
    "$group": {
      // Agrupa os documentos pelo valor do campo 'diretor'.
      "_id": "$diretor",
      // 'quantidade_filmes': Calcula a quantidade de filmes por diretor usando '$sum: 1' (item a) da questão).
      "quantidade_filmes": { "$sum": 1 },
      // 'media_avaliacao': Calcula a média de avaliação dos filmes do diretor (item b) da questão).
      "media_avaliacao": { "$avg": "$avaliacao" },
      // 'duracao_total': Soma a duração de todos os filmes do diretor (item c) da questão).
      "duracao_total": { "$sum": "$duracao" }
    }
  },
  // Estágio 2: Ordenar os resultados (item c) da questão).
  {
    // Ordena os documentos resultantes do estágio anterior.
    // O campo 'quantidade_filmes' é usado para ordenação, e -1 indica ordem decrescente (do maior para o menor).
    "$sort": {
      "quantidade_filmes": -1
    }
  }
]);