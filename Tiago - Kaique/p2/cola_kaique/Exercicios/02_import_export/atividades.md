# 1. Exporte todos os documentos da coleção proprietario do banco detran para um arquivo chamado proprietarios.json
- mongoexport --db Detran --collection=proprietario --out=proprietarios.json

# 2. Exporte os campos nome, cpf e endereco da coleção proprietario para um arquivo proprietarios.csv.
- mongoexport --db Detran --collection=proprietario --type=csv --fields=nome,cpf,endereco --out=proprietarios.csv 

# 3. Importe os dados do arquivo proprietarios.json para a coleção paciente do banco hospital.
- mongoimport --db Hospital --collection=paciente --file=proprietarios.json

# 4. Importe o arquivo proprietarios.csv (com cabeçalho) para a coleção cliente no banco petshop.
- mongoimport --db Petshop --collection=cliente --type=csv --file=proprietarios.csv --headerline

# 5. Exporte apenas os documentos da coleção multa onde o campo local seja "Jaú" para um arquivo multas_jau.json.
- mongoexport --db Detran --collection=multa --query="{\"local\": \"Jaú\"}" --out=multas_jau.json

# 6. Exporte as 5 infrações mais caras (ordenados por valor decrescente) da coleção infracao para um arquivo top5_infracoes.json.
- mongoexport --db Detran --collection=infracao --query="{}" --sort="{\"valor\": -1}" --limit=5 --out=top5_infracoes.json

# 7. Exporte a coleção agente como um array JSON usando o parâmetro --jsonArray
- mongoexport --db Detran --collection=agente --out=agente.json --jsonArray

# 8. Suponha que você esteja conectado a um MongoDB em mongo.detran.sp.gov.br:27017 com usuário admin e senha 1234.
# Exporte a coleção agente do banco detran para um arquivo agentes_remoto.json.
- mongoexport --host mongo.detran.sp.gov.br --port 27017 --username admin --password 1234 --db detran --collection agente --out agentes_remoto.json
ou
- mongoexport --uri="mongodb://admin:1234@mongo.detran.sp.gov.br:27017/detran" --collection=agente --out=agentes_remoto.json