# Backend do Sistema de Chat com IA

Backend em Node.js com Express para um sistema de chat com integração de IA, seguindo arquitetura MVC.

## Tecnologias Utilizadas

- Node.js com Express
- PostgreSQL (Sequelize ORM)
- JWT para autenticação
- Multer para upload de arquivos
- Sharp para processamento de imagens
- Axios para requisições HTTP

## Estrutura do Projeto

```
src/
├── controllers/     # Controladores da aplicação
├── services/        # Serviços (IA, etc)
├── models/          # Modelos do Sequelize
├── middleware/      # Middlewares (auth, etc)
├── routes/          # Rotas da API
├── config/          # Configurações
└── utils/           # Utilitários
```

## Configuração

1. Clone o repositório
2. Instale as dependências:
   ```bash
   npm install
   ```
3. Copie o arquivo `.env.example` para `.env` e configure as variáveis
4. Crie o banco de dados PostgreSQL
5. Execute as migrações do banco de dados

## Variáveis de Ambiente

Configure as seguintes variáveis no arquivo `.env`:

```env
# Servidor
PORT=3000
NODE_ENV=development

# Frontend
FRONTEND_URL=http://localhost:3000

# Banco de dados
DB_HOST=localhost
DB_PORT=5432
DB_NAME=corretor
DB_USER=postgres
DB_PASSWORD=sua_senha_aqui

# JWT
JWT_SECRET=seu_jwt_secret_aqui

# Upload de arquivos
UPLOAD_DIR=uploads
MAX_FILE_SIZE=5242880

# IA API
AI_API_KEY=sua_chave_api_aqui
AI_API_ENDPOINT=https://api.ia.exemplo.com
AI_TIMEOUT_MS=30000
```

## Rotas da API

### Autenticação
- `POST /api/auth/login` - Login de usuário
- `POST /api/auth/verify-token` - Verificar token JWT

### Conversas
- `GET /api/conversas` - Listar conversas do usuário
- `POST /api/conversas` - Criar nova conversa
- `GET /api/conversas/:id` - Buscar conversa específica
- `PUT /api/conversas/:id` - Atualizar conversa
- `DELETE /api/conversas/:id` - Deletar conversa

### Mensagens
- `GET /api/mensagens/conversa/:conversaId` - Listar mensagens
- `POST /api/mensagens` - Enviar mensagem
- `POST /api/mensagens/ia` - Processar mensagem com IA

### Imagens
- `POST /api/imagens/upload` - Upload de imagem
- `GET /api/imagens/:filename` - Servir imagem

## Segurança

- Autenticação JWT em todas as rotas protegidas
- Validação e sanitização de inputs
- Rate limiting para prevenir abusos
- CORS configurado para o frontend
- Headers de segurança via Helmet
- Upload seguro de arquivos com validação de tipo

## Scripts

```bash
# Iniciar em desenvolvimento
npm run dev

# Iniciar em produção
npm start

# Executar testes
npm test
```

## Contribuição

1. Faça o fork do projeto
2. Crie uma branch para sua feature (`git checkout -b feature/nova-feature`)
3. Commit suas mudanças (`git commit -m 'Adiciona nova feature'`)
4. Push para a branch (`git push origin feature/nova-feature`)
5. Abra um Pull Request

## Licença

ISC