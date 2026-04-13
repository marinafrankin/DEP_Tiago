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