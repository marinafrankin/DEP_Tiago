# Componentes principais do MongoDB:
- mongodump: `Exporta um banco de dados`
- mongorestore: `Importa um backup feito pelo mongodump`


### OBS: se utilizar uma versão desatualizada do Mongodump, ignorar URI e hosts especificados ###

## Atualizado ##
- mongodump --uri="mongodb://localhost:27017" --db=Banco --out=/caminho/do/backup
ou 
- mongodump --host localhost --port 27017 --db Banco

## Desatualizado ##
- mongodump --db Banco --out /caminho/do/backup
ou
- mongodump --uri="mongodb://usuario:senha@host:porta/nomeDoBanco" --out /caminho/do/backup



# Utilização com URI
- mongodump --uri="mongodb://localhost:27017" --db=Banco --out=/caminho/do/backup
- mongorestore --uri="mongodb://localhost:27017" ./lojabackup/

# Utilização com host especificado
- mongodump --host localhost --port 27017 --out ./lojabackup/
- mongorestore --host localhost --port 27017 ./lojabackup/



### BACKUP com 'mongodump' ###

# Comando Básico:
- mongodump --out=/caminho/do/backup
Ex: mongodump --out=./lojabackup/

# Comando com parâmetros:
- mongodump --db nomeDoBanco --collection=nomeDaColecao --out=/caminho/do/backup
Ex: mongodump --db loja --collection=produtos --out=./lojabackup/

# Comando com autenticação:
- mongodump --uri="mongodb://usuario:senha@host:porta/nomeDoBanco" --out=/caminho/do/backup
Ex: mongodump --uri="mongodb://admin:1234@localhost:27017/Loja" --out=./lojabackup/

# Exemplo de mongodump com vários parâmetros (checar parâmetros no PDF se necessário):
- mongodump --db loja --collection=vendas --query="{\"ano\": 2025}" --gzip --archive=./backups/vendas2024.archive



### RESTORE com 'mongorestore' ###

# Restauração completa de um banco inteiro:
- mongorestore /caminho/do/backup
Ex: mongorestore ./lojabackup/

# Restaurar uma coleção específica:
- mongorestore --db nomeDoBanco --collection=nomeDaColecao /caminho/do/backup/nomeDoBanco/nomeDaColecao.bson
Ex: mongorestore --db Loja --collection=produtos ./lojabackup/loja/produtos.bson

# Restaurar e sobrescrever dados existentes:
- mongorestore --drop /caminho/do/backup
Ex: mongorestore --drop ./lojabackup/

# Exemplo de mongorestore com vários parâmetros (checar parâmetros no PDF se necessário):
- mongorestore --db Loja --collection=vendas --drop --gzip --archive=vendas2025.archive