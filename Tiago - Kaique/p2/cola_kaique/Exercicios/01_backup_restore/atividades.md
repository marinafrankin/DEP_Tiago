# 1. Faça um backup completo do banco de dados do Detran, salvando os dados no diretório ./backup_detran
mongodump --db Detran --out=./backup_detran

# 2. Faça o backup da coleção proprietarios do banco Detran, salvando em ./backup_proprietarios
mongodump --db Detran --collection=proprietarios --out=./backup_proprietarios

# 3. Restaure um backup completo do banco Detran a partir da pasta ./backup_detran
mongorestore ./backup_detran

# 4. Exporte somente os documentos da coleção multas do banco Detran onde o campo ano seja 2025, salvando em ./backup_multas2025
mongodump --db Detran --collection=multas --query="{\"ano\": 2025}" --out=./backup_multas2025

# 5. Restaure a coleção multas no banco detran, removendo os dados atuais antes de restaurar os novos, usando um diretório de backup chamado ./backup_multas2025
mongorestore --drop --nsInclude="Detran.multas" ./backup_multas2025

# 6. Faça o backup do banco Hospital e salve como um arquivo .archive chamado hospital.archive
mongodump --db Hospital --archive=hospital.archive

# 7. Restaure o banco Hospital usando o arquivo hospital.archive
mongorestore --archive=hospital.archive

# 8. Faça o backup completo do banco Petshop usando os parâmetros --archive e --gzip, salvando como petshop.gz
mongodump --db Petshop --archive=petshop.gz --gzip

# 9. Suponha que o diretório ./backup_petshop contenha um backup completo do banco Petshop
# Restaure apenas a coleção animal
mongorestore --collection=animal ./backup_petshop

# 10. Escreva um comando mongodump que crie backups diários do banco Detran usando a data atual no nome da pasta de saída, no formato YYYY-MM-DD.
mongodump --db Detran --out=backup_%date%