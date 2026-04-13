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