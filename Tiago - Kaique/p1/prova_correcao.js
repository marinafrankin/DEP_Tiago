
// a) ====================================

// Este comando busca documentos na coleção 'Filmes'.
// O operador '$and' garante que todas as condições dentro do array sejam verdadeiras.
// A primeira condição, '{ "avaliacao": { "$gte": 8.5 } }', seleciona filmes com avaliação maior ou igual a 8.5.
// A segunda condição, '{ "avaliacao": { "$lte": 9.0 } }', seleciona filmes com avaliação menor ou igual a 9.0.
db.Filmes.find({
  "$and": [
    { "avaliacao": { "$gte": 8.5 } },
    { "avaliacao": { "$lte": 9.0 } }
  ]
});

// b) ====================================

// Este comando busca documentos na coleção 'Filmes'.
// A condição '{ "ano": { "$gt": 2000 } }' filtra os filmes cujo campo 'ano'
// seja estritamente maior (greater than) que 2000.
db.Filmes.find({
  "ano": { "$gt": 2000 }
});

// c) ====================================

// Este comando busca documentos na coleção 'Filmes'.
// O operador '$all' no campo 'genero' seleciona documentos onde o array 'genero'
// contenha todos os elementos especificados ("Ficção" e "Ação"),
// independentemente da ordem ou de outros gêneros presentes no array.
db.Filmes.find({
  "genero": { "$all": ["Ficção", "Ação"] }
});

// d) ====================================

// Este comando busca documentos na coleção 'Filmes'.
// A condição '{ "premiado": false }' seleciona apenas os filmes
// onde o valor do campo booleano 'premiado' é 'false'.
db.Filmes.find({
  "premiado": false
});


// a) ====================================

// Este comando busca documentos na coleção 'Usuarios'.
// O operador '$and' garante que ambas as condições sejam satisfeitas.
// A primeira, '{ "idade": { "$gte": 25 } }', filtra por idade maior ou igual a 25.
// A segunda, '{ "idade": { "$lte": 40 } }', filtra por idade menor ou igual a 40.
db.Usuarios.find({
  "$and": [
    { "idade": { "$gte": 25 } },
    { "idade": { "$lte": 40 } }
  ]
});

// b) ====================================

// Este comando busca documentos na coleção 'Usuarios'.
// A condição '{ "vip": false }' seleciona os usuários
// cujo campo booleano 'vip' tenha o valor 'false'.
db.Usuarios.find({
  "vip": false
});

// c) ====================================

// Este comando busca documentos na coleção 'Usuarios'.
// A condição '{ "compras": { "$ne": [] } }' seleciona usuários onde o array 'compras'
// não é igual a um array vazio, indicando que há pelo menos um registro de compra.
db.Usuarios.find({
  "compras": { "$ne": [] }
});

// d) ====================================

// Este comando busca documentos na coleção 'Usuarios'.
// O operador '$elemMatch' é usado no array 'compras' para encontrar documentos
// onde pelo menos um elemento no array satisfaça todas as condições especificadas:
// ser maior que (gt) 100 E menor que (lt) 200.
db.Usuarios.find({
  "compras": {
    "$elemMatch": { "$gt": 100, "$lt": 200 }
  }
});

// O comando 'updateMany' atualiza todos os documentos que correspondem ao filtro.
// O filtro '{ "diretor": "Christopher Nolan" }' seleciona os filmes do diretor.
// O segundo argumento define as atualizações a serem feitas, usando um pipeline de agregação.
db.Filmes.updateMany(
  { "diretor": "Christopher Nolan" },
  [
    {
      "$set": {
        // Adiciona 0.2 à avaliação atual (item b da questão).
        "avaliacao": { "$add": ["$avaliacao", 0.2] },
        // Define o campo 'classico' condicionalmente.
        "classico": {
          // A condição '$cond' funciona como um if/else.
          // Se o ano do filme for menor que 2015 ('$lt'), 
          // define 'classico' como true, senão, como false (item a da questão).
          "$cond": {
            "if": { "$lt": ["$ano", 2015] },
            "then": true,
            "else": false
          }
        }
      }
    }
  ]
);

// O comando 'updateMany' afeta múltiplos documentos.
// O filtro '{ "vip": false, "compras": [] }' seleciona usuários que não são VIP e cujo array de compras está vazio.
// O operador '$set' é usado para definir o novo valor do campo 'compras'.
// Aqui, ele atualiza o array de compras para conter um único valor fictício de 50.
db.Usuarios.updateMany(
  { "vip": false, "compras": [] },
  {
    "$set": { "compras": [50] }
  }
);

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

// O método 'aggregate' permite processamento de dados em múltiplos estágios.
db.Usuarios.aggregate([
  // Estágio 1: Adicionar novos campos.
  {
    "$addFields": {
      // 'total_gasto': Calcula a soma dos valores no array 'compras' (item a) da questão).
      "total_gasto": { "$sum": "$compras" },
      // 'media_compra': Calcula a média dos valores no array 'compras' (item a) da questão).
      "media_compra": { "$avg": "$compras" }
    }
  },
  // Estágio 2: Adicionar o campo de classificação.
  {
    "$addFields": {
      // 'classificacao': Usa o operador '$switch' para classificar o gasto (item b) da questão).
      "classificacao": {
        "$switch": {
          "branches": [
            // Se 'total_gasto' for maior ou igual a 200, classifica como "Alto".
            { "case": { "$gte": ["$total_gasto", 200] }, "then": "Alto" },
            // Se 'total_gasto' for maior ou igual a 100, classifica como "Médio".
            { "case": { "$gte": ["$total_gasto", 100] }, "then": "Médio" }
          ],
          // Caso nenhuma das condições acima seja atendida, o padrão é "Baixo".
          "default": "Baixo"
        }
      }
    }
  }
]);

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
