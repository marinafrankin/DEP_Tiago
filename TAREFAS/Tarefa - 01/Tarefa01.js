//1) Crie um banco de dados chamado biblioteca_fatec e selecione-o para uso.
    use biblioteca_fatec;
    
//2) Crie explicitamente a coleção livros.
    db.createCollection("livros");

    // Criação Explícita -> db.createCollection("nome")

/*3) Insira um documento na coleção autores sem criá-la previamente, deixando que 
o MongoDB a crie automaticamente*/
    db.autores.insertOne({
        nome: "Joanne Rowling",
        nacionalidade: "Americana"
    });

    // Criação Implícita -> db.nova_colecao.insertOne({...})

/* 4) Insira  um  documento  na  coleção  alunos  contendo  os  campos:  nome,  curso, 
anoIngresso e ativo (boolean). */
    db.alunos.insertOne({
        nome: "Marina Frankin",
        curso: "Desenvolvimento de Sistemas Multiplataformas",
        anoIngresso: 2024,
        ativo: true
    });

/* 5) Insira  um  documento  na  coleção  livros  contendo  os  campos:  titulo, 
anoPublicacao, genero, paginas e disponivel.*/
    db.livros.insertOne({
        titulo: "Quarto de Despejo - Diário de uma favelada",
        anoPublicacao: 1960,
        genero: "Autobiográfia",
        paginas: 191,
        disponível: true
});

/* 6) Utilize insertMany() para inserir pelo menos três novos livros na coleção livros.*/
    db.livros.insertMany([
        {
            titulo: "Dom Casmurro",
            anoPublicacao: 1899,
            genero: "Romance",
            paginas: 300,
            disponível: false
        },
        {
            titulo: "Five Nights at Freddy's - Olhos Prateados",
            anoPublicacao: 2015,
            genero: "Terror",
            paginas: 367,
            disponível: true
        },
        {
            titulo: "Five Nights at Freddy's - Os Distorcidos",
            anoPublicacao: 2017,
            genero: "Ficção",
            paginas: 285,
            disponível: false
        }
    ]);

/* 7) Insira  um  documento  na  coleção  autores  contendo  os  campos:  nome, 
nacionalidade e livrosPublicados (array de títulos). */
    db.autores.insertOne({
        nome: "Clarice Lispector",
        nacionalidade: "Brasileira",
        livrosPublicados: [
            "A Hora da Estrela", 
            "Perto do Coração Selvagem", 
            "Laços de Família"
        ]
    });

/*8) Insira um livro contendo um subdocumento chamado autor, com os campos nome 
e nacionalidade.*/
    db.livros.insertOne({
        titulo: "Tales from the Pizzaplex - Into the Pit",
        ano: 2019,
        autor: {
            nome: "Scott Cawthon",
            nacionalidade: "Americano"
        }
    });
 
/*9) Insira um livro contendo um array chamado autores, onde cada elemento seja um 
subdocumento com nome e nacionalidade.*/
    db.livros.insertOne({
        titulo: "Submecanofobia",
        ano: 2022,
        autores: [
            {
                nome: "Scott Cawthon",
                nacionalidade: "Americano"
            },
            {
                nome: "Kelly Parra",
                nacionalidade: "Americana"
            }
        ]
    });
 
/*10) Insira um aluno contendo um subdocumento chamado contatos, com os campos 
email e telefone.*/
    db.alunos.insertOne({
        nome: "Ana Oliveira",
        curso: "Designer de Moda",
        anoIngresso: 2000,
        ativo: true,
        contatos: {
            email: "ana.oliveira@gmail.com",
            telefone: "(14) 99848-8890"
        }
    });

/* 11) Insira um livro contendo os campos: titulo, categorias (array de strings) e 
palavrasChave (array de strings).*/
    db.livros.insertOne({
        titulo: "Somnifobia",
        categorias: ["Terror", "Suspense", "Ficção"],
        palavrasChave: ["Somnifobia", "Pressão", "Cleitrofobia"]
    });
 
/* 12) Crie a coleção emprestimos inserindo um documento com os campos: aluno 
(subdocumento  com  nome  e  curso)  livro  (subdocumento  com  titulo) 
dataEmprestimo dataDevolucao status.*/ 
    db.createCollection("emprestimos");

    db.emprestimos.insertOne({
        aluno: {
            nome: "Eduardo",
            curso: "Sistemas para Internet"
        },
            livro: {
                titulo: "Html e CSS"
            },
        dataEmprestimo: new Date("2023-10-25"),
        dataDevolucao: new Date("2024-02-01"),
        status: "Indisponível para uso - Emprestado"
    });
    
/* 13) Utilize  insertMany()  para  inserir  pelo  menos  três  documentos  na  coleção 
emprestimos.*/
    db.emprestimos.insertMany([
        {
            aluno: { nome: "Bianca", curso: "Engenharia Naval" },
            livro: { titulo: "Cálculo Avançado" },
            dataEmprestimo: new Date("2024-02-01"),
            dataDevolucao: new Date("2024-04-15"),
            status: "Disponível para uso - Devolvido"
        },
        {
            aluno: { nome: "Lucas", curso: "Designer de Moda" },
            livro: { titulo: "Design Estagiário" },
            dataEmprestimo: new Date("2024-03-10"),
            dataDevolucao: new Date("2024-04-24"),
            status: "Indisponível para uso - Emprestado"
        },
        {
            aluno: { nome: "Beatriz", curso: "Logística" },
            livro: { titulo: "Gestão da Cadeia de Suprimentos" },
            dataEmprestimo: new Date("2024-04-12"),
            dataDevolucao: new Date("2024-06-26"),
            status: "Indisponível para uso - Emprestado"
        }
    ]);

/*14) Atualize um livro específico alterando o campo disponivel para false. */
    db.livros.updateOne(
        { titulo: "Somnifobia" }, 
        { $set: { disponivel: false } }
    );

/*15) Adicione uma nova categoria ao array categorias de um livro utilizando $push. */
    db.livros.updateOne(
        { titulo: "Tales from the Pizzaplex - Into the Pit" },
        { $push: { categorias: "Terror" } }
    );

/*16) Adicione ao livro um campo chamado vezesEmprestado e incremente seu valor 
utilizando $inc. */
    db.livros.updateOne(
        { titulo: "Submecanofobia" },
        { $inc: { vezesEmprestado: 5 } }
    );

/*17) Atualize todos os livros de um determinado gênero adicionando o campo destaque 
com valor true. */
    db.livros.updateMany(
        { genero: "Terror" },
        { $set: { destaque: true } }
    );

/*18) Remova uma palavra específica do array palavrasChave de um livro utilizando 
$pull. */
    db.livros.updateOne(
        { titulo: "Somnifobia" },
        { $pull: { palavrasChave: "Somnifobia" } }
    );

/* 19) Remova um único documento da coleção emprestimos com base no nome do 
aluno ou no status. */
    db.emprestimos.deleteOne({ "aluno.nome": "Ana Costa" });

/* 20) Remova todos os livros que possuam menos de 100 páginas ou que pertençam a 
um determinado gênero. */
    db.livros.deleteMany({
        $or: [
            { paginas: { $lt: 200 } },
            { genero: "Romance" }
        ]
    });