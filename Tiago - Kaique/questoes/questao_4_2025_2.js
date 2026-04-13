// O comando 'updateMany' afeta múltiplos documentos.
// O filtro '{ "vip": false, "compras": [] }' seleciona usuários que não são VIP e cujo array de compras está vazio.
// O operador '$set' é usado para definir o novo valor do campo 'compras'.
// Aqui, ele atualiza o array de compras para conter um único valor fictício de 50.
db.Usuarios.updateMany(
  { "vip": false, "compras": [] },
  {
    "$set": { "compras": [50] }
  }
);