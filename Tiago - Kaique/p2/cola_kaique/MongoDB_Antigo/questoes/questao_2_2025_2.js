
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