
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