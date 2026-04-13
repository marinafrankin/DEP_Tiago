# Os comandos de importação (import) e exportação (export) de dados são muito úteis para transferir informações entre bancos, fazer backup, migrar coleções, ou carregar dados a partir de arquivos externos como .json ou .csv
- mongoimport: `Insere dados em uma coleção a partir de um arquivo externo.`
- mongoexport: `Exporta dados de uma coleção do MongoDB para um arquivo .json ou .csv.`



# Utilização com URI
- mongoimport --uri="mongodb://localhost:27017/loja" --collection=produtos --file=produtos.json

# Utilização com host especificado
- mongoimport --host localhost --port 27017 --db loja --collection produtos --file produtos.json



### IMPORT com 'mongoimport' ###

# Importar um arquivo .json:
- mongoimport --db Loja --collection=produtos --file=produtos.json

# Importar JSON em formato de Array:
- mongoimport --db Loja --collection=produtos --file=produtos.json --jsonArray

# Importar CSV com cabeçalho:
- mongoimport --db Escola --collection=alunos --type=csv --file=alunos.csv --headerline

# Importar CSV sem cabeçalho:
- mongoimport --db Escola --collection alunos --type=csv --file=alunos.csv --fields=nome,idade,turma

# Importar com autenticação:
- mongoimport --uri="mongodb://usuario:senha@localhost:27017/escola" --collection=alunos --file=alunos.json
ou
- mongoimport --host localhost --port 27017 --db escola --username usuario --password senha --collection alunos --file alunos.json

# Exemplo de mongoimport com vários parâmetros:
- mongoimport --db Escola --collection=alunos --file=alunos.csv --type=csv --headerline --drop --numInsertionWorkers=4 --stopOnError



### EXPORT com 'mongoexport' ###

# Exportar uma coleção inteira para .json:
- mongoexport --db Loja --collection=produtos --out=produtos.json

# Exportar uma coleção com filtro (apenas produtos ativos):
- mongoexport --db Loja --collection produtos --query "{\"ativo\": true}" --out ativos.json

# Exportar para CSV com campos específicos (com host especificado):
- mongoexport --db Escola --collection=alunos --type=csv --fields=nome,idade,turma --out=alunos.csv

# Exportar com autenticação:
- mongoexport --uri="mongodb://usuario:senha@localhost:27017/escola" --collection=alunos --out=alunos.json

# Exemplo de mongoexport com vários parâmetros
- mongoexport --db Escola --collection=alunos --type=csv --fields=nome,idade,curso --query="{\"curso\": \"Informática\"}" --sort="{\"idade\": -1}" --out=alunos_informatica.csv


