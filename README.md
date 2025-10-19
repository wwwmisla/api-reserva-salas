# API de Reservas de Salas

API RESTful para gerenciamento de reservas de salas de reunião, desenvolvida com Node.js e Express.js. O sistema permite o gerenciamento completo de usuários, salas e reservas com autenticação JWT e controle de acesso baseado em papéis (RBAC).

## 👩‍💻 Autora

**Misla Wislaine**
- GitHub: [@wwwmisla](https://github.com/wwwmisla)
- Instituição: Universidade Federal do Rio Grande do Norte (UFRN)
- Curso: Bacharelado em Ciências e Tecnologia (C&T)

## 📋 Requisitos Atendidos

- ✅ CRUD completo de 3 entidades (Usuários, Salas, Reservas)
- ✅ Arquitetura em camadas (Controllers, Services, Repositories)
- ✅ Persistência em arquivo JSON (lowdb)
- ✅ Validação de dados (express-validator)
- ✅ Autenticação com JWT
- ✅ Hashing de senhas (bcrypt)
- ✅ Autorização RBAC (Admin/Employee)
- ✅ Documentação Swagger
- ✅ DTOs para formatação de respostas
- ✅ Middleware de validação
- ✅ Tratamento centralizado de erros

## 📖 Documentação (Swagger)

A documentação completa da API está disponível através do Swagger UI:

- URL: \`http://localhost:3000/api-docs\`
- Autenticação Bearer Token necessária para endpoints protegidos
- Schemas e modelos de dados documentados
- Endpoints com exemplos de requisição/resposta

## 🏗️ Estrutura do Projeto

\`\`\`
api-reserva-salas/
├─ src/
│  ├─ config/
│  │  ├─ swagger/         # Configuração e schemas do Swagger
│  │  ├─ database.js      # Configuração do lowdb
│  ├─ controllers/        # Controladores da API
│  ├─ dtos/              # Data Transfer Objects
│  ├─ middlewares/       # Middlewares (auth, validation, etc)
│  ├─ repositories/      # Camada de acesso a dados
│  ├─ routes/            # Definição das rotas
│  ├─ services/          # Lógica de negócio
│  ├─ validators/        # Validadores de entrada
│  ├─ app.js            # Configuração do Express
│  └─ server.js         # Entrada da aplicação
├─ .env 
├─ .gitignore
├─ package.json
└─ README.md
\`\`\`

## 🔑 Autenticação e Autorização

### Autenticação

- JWT (JSON Web Token)
- Tempo de expiração configurável
- Middleware de autenticação global
- Token enviado via Bearer Authentication

### Papéis (Roles)

- **Admin**: Acesso total ao sistema
- **Employee**: Acesso limitado a funcionalidades específicas

## 📦 Entidades

### Usuários
- ID (UUID)
- Username
- Email
- Password (hash)
- Role (admin/employee)
- Created/Updated At

### Salas
- ID (UUID)
- Nome
- Capacidade
- Equipamentos
- Disponibilidade
- Created/Updated At

### Reservas
- ID (UUID)
- Título
- Sala ID
- Usuário ID
- Data Início/Fim
- Status
- Created/Updated At

## 🔒 Controle de Acesso (RBAC)

### Admin
- Gerenciamento completo de usuários
- Gerenciamento completo de salas
- Visualização de todas as reservas
- Aprovação/rejeição de reservas

### Employee
- Visualização de salas
- Gerenciamento de reservas próprias
- Atualização do próprio perfil

## ✅ Validações

### Usuários
- Username: min 3 caracteres
- Email: formato válido
- Senha: min 6 caracteres
- Role: enum [admin, employee]

### Salas
- Nome: único, min 3 caracteres
- Capacidade: número positivo
- Disponibilidade: booleano

### Reservas
- Data Fim > Data Início
- Sem conflitos de horário
- Sala disponível
- Título: min 5 caracteres

## 📜 Regras de Negócio

1. Usuários só podem ver/editar suas próprias reservas
2. Salas indisponíveis não podem ser reservadas
3. Reservas não podem ter conflito de horário
4. Apenas admin pode alterar roles de usuários
5. Salas com reservas ativas não podem ser excluídas

## 🚨 Tratamento de Erros

- Erros HTTP padronizados
- Mensagens de erro em português
- Validação de entrada consistente
- Logs de erro em desenvolvimento

Códigos de status:
- 200: Sucesso
- 201: Criado
- 400: Dados inválidos
- 401: Não autenticado
- 403: Sem permissão
- 404: Não encontrado
- 409: Conflito
- 500: Erro interno

## 📚 Dependências Principais

- \`express\`: ^4.18.2
- \`jsonwebtoken\`: ^9.0.0
- \`bcrypt\`: ^5.1.0
- \`express-validator\`: ^7.0.0
- \`lowdb\`: ^6.0.0
- \`uuid\`: ^9.0.0
- \`swagger-ui-express\`: ^5.0.0
- \`swagger-jsdoc\`: ^6.2.8
- \`dotenv\`: ^16.0.3
- \`morgan\`: ^1.10.0

## 📄 Licença

Este projeto está sob a licença ISC. Veja o arquivo [LICENSE](LICENSE) para mais detalhes.