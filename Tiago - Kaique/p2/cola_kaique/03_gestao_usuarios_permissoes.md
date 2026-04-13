### PASSOS PARA UTILIZAÇÃO ###

# 1. Crie um usuário
```js
db.createUser({
 user: "adminUser",
 pwd: "Fatec@2025",
 roles: [ 
    { 
        role: "userAdminAnyDatabase",
        db: "admin" 
    }, "readWriteAnyDatabase" 
]})
```

# 2. Altere o mongod.conf para: 
security:
 authorization: enabled

# 3. Reinicie o servidor do Mongo



### VERIFICANDO AS ROLES DE UM USUÁRIO ###

# Consultar todos os usuários:
```js
db.getUsers()
```

# Consultar um usuário específico:
```js
db.getUser("nomeUsuario")
```

# Ver todas as roles disponíveis:
```js
db.getRoles({ showBuiltinRoles: true })
```



### ROLES PERSONALIZADAS ###

# Criar roles específicas com permissões granulares, por exemplo, permitir apenas leitura da coleção clientes:
```js
db.createRole({
 role: "leitorClientes",
 privileges: [
 {
    resource: { db: "vendas", collection: "clientes" },
    actions: [ "find" ]
 }],
 roles: []
})
```

# Exibe todas as roles internas e personalizadas:
```js
db.getRoles({ showBuiltinRoles: true })
```

# Exibe apenas as roles personalizadas:
```js
db.getRoles({ showBuiltinRoles: false })
```

# Ver detalhes de uma role:
```js
db.getRole("leitorApenasClientes", { showPrivileges: true })
```

# Remover uma role personalizada:
```js
db.dropRole("leitorApenasClientes")
```

# Atribuindo Role ao Usuário:
```js
db.grantRolesToUser("joao", [ { role: "leitorApenasClientes", db: "meuBanco" } ])
```

# Removendo Role de Usuário:
```js
db.revokeRolesFromUser("joao", [ { role: "leitorApenasClientes", db: "meuBanco" } ])
```

# Concedendo privilégio à uma role:
```js
db.grantPrivilegesToRole("leitorApenasClientes", 
    [
        { 
            resource: { db: "meuBanco", collection: "clientes"}, 
            actions: [ "count" ] 
        } 
    ])
```

# Revogando privilégio de uma role:
```js
db.revokePrivilegesFromRole("leitorApenasClientes",
    [ 
        { 
            resource: { db: "meuBanco", collection:"clientes" }, 
            actions: [ "find" ] 
        } 
    ])
```



### MANIPULAÇÃO DE USUÁRIOS ###

# Criação de um usuário comum:
```js
db.createUser({
 user: "kaique",
 pwd: "senha123",
 roles: [ 
    { 
        role: "readWrite",
        db: "meuBanco" 
    } 
]})
```

# Atualização de um usuário:
```js
db.updateUser("kaique", 
    {
        pwd: "novaSenha456",
        roles: [ { role: "read", db: "meuBanco" } ]
    }
)
```

# Modificar apenas a senha:
```js
db.changeUserPassword("kaique", "outraSenha789")
```

# Remover um usuário específico:
```js
db.dropUser("kaique")
```

# Remover todos os usuários:
```js
db.dropAllUsers()
```

