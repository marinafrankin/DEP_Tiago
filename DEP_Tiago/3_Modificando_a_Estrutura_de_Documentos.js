/* 
   -> Métodos de Documentos: UpdateOne(), UpdateMany(), ReplaceMany()

   -> Operadores de Atualização: $set, $unset, $rename, $inc, $mul, $min, $max

   -> Operadores de Array: $push, $pop, $pull, $addToSet, $pullAll, $each

    ATUALIZAÇÃO DE DOCUMENTOS ( update e replace ):
    -> updateOne(filter, update, options)
        • Atualiza um único documento que corresponde ao 
        filtro.

    -> updateMany(filter, update, options)
        • Atualiza múltiplos documentos que 
        correspondem ao filtro.

    -> replaceOne(filter, replacement, options)
        • Substitui um único documento inteiro pelo 
        novo documento fornecido.

    
    OPERADORES DE ATUALIZAÇÃO ->

    • 1°) Modificação de campos:
        –> $set – Define ou altera um campo específico.
        –> $unset – Remove um campo.
        –> $rename – Renomeia um campo.

    • 2°) Operações matemáticas:
        –>$inc – Incrementa o valor de um campo numérico.
        –>$mul – Multiplica o valor de um campo.
        –>$min – Atualiza o campo apenas se o novo valor for
        menor que o atual.
        –>$max – Atualiza o campo apenas se o novo valor for
        maior que o atual.

    OPERADORES DE ARRAY:
        –> $push – Adiciona um elemento a um array.
        –> $pop – Remove o primeiro (-1) ou o último (1) elemento de um
        array.
        –> $pull – Remove elementos específicos de um array.
        –> $addToSet – Adiciona um elemento ao array apenas se ele não
        existir.
        –> $pullAll – Remove múltiplos valores específicos de um array.
        –> $each – Usado com $push para adicionar múltiplos elementos
        ao array.

*/

// COMANDOS USADOS NA AULA:
db.createCollection("Modificando_Estrutura_Documentos_MongoDB");

db.Modificando_Estrutura_Documentos_MongoDB.insertMany([
    {
        _id: 1,
        username: "João",
        age: 24,
       active: true,
        premium: false,
        hobbies: ["reading", "soccer"],
        tasks: [{ title: "Study MongoDB", status: "pending" }]
    },
   {
        _id: 2,
        username: "Maria",
        age: 30,
        active: false,
        premium: true,
        hobbies: ["cooking", "yoga"],
        tasks: [{ title: "Complete project", status: "done" }]
    },
    {
        _id: 3,
        username: "Carlos",
        age: 35,
        active: true,
        premium: false,
        hobbies: ["gaming", "music"],
        tasks: [{ title: "Write report", status: "pending" }]
    }
 ]);


//

// EXEMPLOS - ATUALIZAÇÃO DE DOCUMENTOS:

/*
    Atualiza apenas um documento que corresponde 
    ao filtro:

db.Modificando_Estrutura_Documentos_MongoDB.updateOne(
    {username: "João"},
    {$set: {age: 25}}
);
*/

/* 
    Atualiza todos os documentos que correspondam 
    ao filtro:

db.Modificando_Estrutura_Documentos_MongoDB.updateMany(
    { active: true},
    { $set: { premium: true} } 
);
*/


/*
    Substitui um documento inteiro por um novo:

db.Modificando_Estrutura_Documentos_MongoDB.replaceOne(
      {username: "Maria"},
      {_id: 2, username: "Maria", age: 31, active: true, premium: false, hobbies: [] }
 );
*/


//

// EXEMPLOS - MODIFICAÇÃO DE CAMPOS:

/*
 $set -> Define ou altera um campo específico:

db.Modificando_Estrutura_Documentos_MongoDB.updateOne(
    { username: "joao" },
    { $set: { premium: true } }
);
*/

/*
 $unset -> Remove um campo:

db.Modificando_Estrutura_Documentos_MongoDB.updateOne(
    {username: "Carlos"},
    {$unset: {premium: ""}}
);
*/

/*
 $rename -> Renomeia um campo:

db.Modificando_Estrutura_Documentos_MongoDB.updateOne(
    {username: "Maria"},
    {$rename: {"age": "yearsOld"}}
);
*/


//

// EXEMPLOS - OPERAÇÕES MATEMÁTICAS:
/*
 $inc -> Incrementa um valor:

db.Modificando_Estrutura_Documentos_MongoDB.updateOne(
    {username: "João"},
    {$inc: {age: 1}}
 );
*/

/*
 $mul -> Multiplica um valor:

db.Modificando_Estrutura_Documentos_MongoDB.updateOne(
    {username: "carlos"},
    {$mul: {age: 2}}
 );
*/

/*
db.Modificando_Estrutura_Documentos_MongoDB.updateOne(
    {username: "joao"},
    {$min: {age: 23}}
 );
*/

/*
db.Modificando_Estrutura_Documentos_MongoDB.updateOne(
    {username: "Maria"},
    {$max: {yearOld: 35}}
 );
*/


//

// EXEMPLOS - OPERAÇÕES EM ARRAYS:

/*
 $push -> Adiciona um elemento ao array:

db.Modificando_Estrutura_Documentos_MongoDB.updateOne(
   {username: "joao"},
   {$push: {hobbies: "guitar"}}
 );
*/

/*
 $pop -> Remove o primeiro ou último elemento:

db.Modificando_Estrutura_Documentos_MongoDB.updateOne(
    {username: "Maria"},
    {$pop: {hobbies: -1 }}
 );
*/

/*
 $pull -> Remove elementos específicos:

db.Modificando_Estrutura_Documentos_MongoDB.updateOne(
    {username: "carlos"},
    {$pull: {hobbies: "gaming" }}
 );
*/

/*
 $addToSet -> Adiciona um item se ele não existir:

db.Modificando_Estrutura_Documentos_MongoDB.updateOne(
    {username: "João"},
    {$addToSet: {hobbies: "chess" }}
 );
*/

/*
 $each -> Adiciona múltiplos elementos:

db.Modificando_Estrutura_Documentos_MongoDB.updateOne(
    {username: "João"},
    {$push: {hobbies: {$each: ["coding", "music"] } } }
 );
*/