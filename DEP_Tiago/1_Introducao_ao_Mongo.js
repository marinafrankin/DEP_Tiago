// 1) Acessar o MongoDB: abra o terminal e digite: 
     mongosh

// 2) Mostrar os bancos de dados no servidor: 
     show dbs
 
// 3) Criar banco de dados: 
     use prova_DEP
 
// 4) Mostrar as coleções no banco de dados: 
     show collections
 
// 5) Criar coleção: 
    db.createCollection("Introducao_ao_Mongo")
 
// 6) Inserir documento:
      db.Introducao_ao_Mongo.insertOne({ nome: "João", idade: 30, cidade: "São Paulo" })
// o "db" é uma variavel, a qual contem o "primeiro_db";

// 7) Retorna a lista de todos os documentos da colecao: 
      db.Introducao_ao_Mongo.find()

      db.Introducao_ao_Mongo.find(
        {cidade: "Brasília"},
        {nome: 1, estado: "Distrito Federal"}
    )

// 8) Inserir varios documentos da coleção:
      db.Introducao_ao_Mongo.insertMany([
        { nome: "Maria", idade: 40, cidade: "Rio de Janeiro" },
        { nome: "Eduardo", idade: 80, cidade: "Brasília" },
        { nome: "Maria Eduarda", idade: 60, cidade: "Salvador" }
      ])

// 9) Encontrar um documento:
      db.Introducao_ao_Mongo.findOne({ nome: "Marina"})

// 10) Encontrar um documento e exibir apenas o campo "nome" e "idade":
      db.Introducao_ao_Mongo.find(
        { nome: "Marina"},
        { nome: 1, idade: 1, _id: 0})

// 11) Atualizar o documento:
        db.Introducao_ao_Mongo.updateOne(
            { nome: "Marina"},
            { $set: { idade: 21 } })


        db.Introducao_ao_Mongo.updateOne(
            { cidade: "Brasília"},
            { $set: { estado: "Distrito Federal" } })


        db.Introducao_ao_Mongo.updateOne(
            { nome: "Marina"},
            { $set: { hobby: "Leitura" } })

// 12) Remover um documento:
 db.Introducao_ao_Mongo.deleteOne({ nome: "Marina"})

 db.Introducao_ao_Mongo.deleteMany({ idade: {$lt: 25} })

// 13) Remover a coleçao:
    db.Introducao_ao_Mongo.drop()

// 14) Remover o banco de dados:
    db.dropDatabase()

// 15) Para sair do programa mongosh
    exit


//  ANOTAÇÕES:
// O "1" é verdadeiro e o "0" é falso;
// Para "copiar e colar" é preciso dar ctrl + c e clicar com o botao direito do mause no terminal;
// 