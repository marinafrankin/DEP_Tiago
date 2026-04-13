// Inicia um pipeline de agregação na coleção 'Filmes'.
db.Filmes.aggregate([
  // Estágio 1: Agrupar os documentos por década (item a).
  {
    "$group": {
      // A chave de agrupamento '_id' é calculada a partir do ano do filme.
      // Subtrai-se o resto da divisão do ano por 10 para obter o início da década (ex: 1999 -> 1990).
      "_id": { "$subtract": ["$ano", { "$mod": ["$ano", 10] }] },
      // 'quantidade_filmes': Conta quantos filmes existem em cada década (item a).
      "quantidade_filmes": { "$sum": 1 },
      // 'media_avaliacao': Calcula a média das avaliações dos filmes da década (item b).
      "media_avaliacao": { "$avg": "$avaliacao" },
      // 'generos_distintos': O operador '$addToSet' adiciona os gêneros a um set, garantindo valores únicos.
      // Como 'genero' é um array, ele adiciona o array inteiro.
      "generos_distintos": { "$addToSet": "$genero" }
    }
  },
  // Estágio 2: Transformar e achatar o array de gêneros.
  {
    "$project": {
      "quantidade_filmes": 1,
      "media_avaliacao": 1,
      // O objetivo é combinar os sub-arrays de gêneros em um único array sem repetições.
      "generos_distintos": {
        // '$reduce' processa todos os elementos de um array para gerar uma única saída.
        "$reduce": {
          // 'input': O array a ser processado (neste caso, o array de arrays de gêneros).
          "input": "$generos_distintos",
          // 'initialValue': O valor inicial da acumulação, um array vazio.
          "initialValue": [],
          // 'in': A expressão a ser aplicada. '$setUnion' une o acumulador ('$$value')
          // com o elemento atual ('$$this'), removendo duplicatas (item c)
          "in": { "$setUnion": ["$$value", "$$this"] }
        }
      }
    }
  }
]);
