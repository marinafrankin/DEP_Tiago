# 1. Liste todos os filmes
```js
// a) com avaliação entre 8.5 e 9.0 (inclusive)
db.filmes.find({
    "$and": [
        { "avaliacao": { $gte: 8.5 } },
        { "avaliacao": { $lte: 9.0 } }]
})

// b) lançados após 2000
db.filmes.find(
    {
        ano: { $gt: 2000 }
    }
)

// c) cujo gênero seja “Ficção” e “Ação”
db.filmes.find({
    "$or": [
    { "genero": "Ficção" },
    { "genero": "Ação" }]
})

// d) que não tenham sido premiados
db.filmes.find({
    premiado: false
})
```

# 2. Liste os usuários:
```js
// a) com idade entre 25 e 40
db.usuarios.find({
    "$and": [
        { "idade": { $gte: 25 } },
        { "idade": { $lte: 40 } }
    ]
})

// b) que não são VIPs
db.usuarios.find({
    vip: false
})

// c) que possuem pelo menos uma compra registrada
db.usuarios.find({
    compras: { $ne: [] }
})

// d) Liste os usuários que possuem pelo menos uma compra maior que 100 e menor que 200.
db.usuarios.find({
    "$and": [
        { "compras": { $gt: 100 } },
        { "compras": { $lt: 200 } }
    ]
})
```

# 3. Atualize todos os filmes dirigidos por “Christopher Nolan” para:
```js
// a) Acrescentar o campo classico: true se o filme for anterior a 2015
db.filmes.updateMany(
    {
        diretor: "Cristopher Nolan",
        ano: { $lt: 2015 }
    },
    {
        $set: { classico: true } // não sei o operador pra criar um campo </3>
    }
)

// b) Adicionar 0.2 à avaliação
db.filmes.updateMany(
    {
        avaliacao: { $exists: true }
    },
    {
        $inc: { avaliacao: 0.2 }
    }
)
```

# 4. Para os usuários com o campo vip: false: adicione uma compra fictícia de valor 50 somente se o array de compras estiver vazio 
```js
db.usuarios.updateMany(
    {
        vip: false,
        compras: { $eq: [] }
    },
    {
        $push: { compras: 50 }
    }
)
```

# 5. Crie uma agregação que retorne, para cada diretor:
```js
// a) Quantidade de filmes
db.filmes.aggregate([
    {
        $group: {
            _id: "$diretor",
            quantidade_filmes: { $sum: 1 }
        }
    }
])

// b) Média de avaliação
db.filmes.aggregate([
    {
        $group: {
            _id: "$diretor",
            media_avaliacao: { $avg: "$avaliacao" }
        }
    }
])

// c) Duração total de todos os filmes
db.filmes.aggregate([
    {
        $group: {
            _id: "$diretor",
            duracao_total: { $sum: "$duracao" }
        }
    }
])

// d) Ordene do diretor com mais filmes para o com menos.
db.filmes.aggregate([
    {
        $group: {
            _id: "$diretor",
            total_filmes: { $sum: 1 }
        }
    }, 
    {
        $sort: {
            total_filmes: -1
        }
    }
])
```

# 6. Com a coleção usuários, faça:
```js
// a) Calcule para cada usuário o total gasto e a média de compra
db.usuarios.aggregate([
    {
        $unwind: "$compras"
    },
    {
        $group: {
            _id: "$nome",
            total_gasto: { $sum: "$compras" },
            media_compra: { $avg: "$compras" }
        }
    }
])

// b) Classifique os usuários como "Alto", "Médio" ou "Baixo" gasto, baseado no total:
// • Alto: ≥ 200
// • Médio: 100 a 199
// • Baixo: < 100
db.usuarios.aggregate([
    {
        $unwind: "$compras"
    },
    {
        $group: {
            _id: "$nome",
            total_gasto: { $sum: "$compras" }
        }
    },
    {
        $project: {
            nome: 1,
            gasto: {
                $switch: {
                    branches: [
                        { case: { $gte: ["$total_gasto", 200] }, then: "Alto" },
                        { case: { 
                            "$and": [
                                { $gte: ["$total_gasto", 100] }, 
                                { $lte: ["$total_gasto", 199] }] }, then: "Médio" },
                        { case: { $lt: ["$total_gasto", 100] }, then: "Baixo" },
                    ],
                    default: "Indefinido"
                }
            }
        }
    }
])
```

# 7. Agrupe os filmes por década e mostre:
```js
// a) Quantidade de filmes por década
db.filmes.aggregate([
    {
        $bucket: {
            groupBy: "$ano",
            boundaries: [1990, 2000, 2010, 2020, 2030],
            default: "Indefinido",
            output: { total: { $sum: 1 } }
        }
    }
])

// b) Média de avaliação
db.filmes.aggregate([
    {
        $bucket: {
            groupBy: "$avaliacao",
            boundaries: [1990, 2000, 2010, 2020, 2030],
            default: "Indefinido",
            output: { media: { $avg: "$avaliacao" } }
        }
    }
])

// c) Gêneros distintos combinados (sem repetição)
db.filmes.aggregate([
    {
        $unwind: "$genero"
    },
    {
        $bucket: {
            groupBy: "$genero",
            boundaries: [1990, 2000, 2010, 2020, 2030],
            default: "Indefinido" // não entendi a parte de 'sem repetições'...
        }
    }
])
```