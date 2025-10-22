# Aulas Particulares - Luciana Machado

Sistema completo de aulas particulares com aplicativo mobile (React Native) e API REST (Express + TypeScript).

## 📋 Sobre o Projeto

Plataforma digital para gerenciamento de aulas particulares de português, incluindo:
- Sistema de autenticação de usuários
- Gerenciamento de planos de assinatura
- Depoimentos de alunos
- Sistema de contato
- Informações sobre serviços oferecidos

## 🚀 Tecnologias Utilizadas

### Backend
- **Node.js** com **Express**
- **TypeScript** para tipagem estática
- **MongoDB** com **Mongoose** para banco de dados
- **JWT** para autenticação
- **Bcrypt** para criptografia de senhas
- **Express Validator** para validação de dados
- **Helmet** para segurança
- **Morgan** para logs
- **CORS** para Cross-Origin Resource Sharing

### Frontend (Mobile)
- **React Native** com **Expo**
- **TypeScript** para tipagem estática
- **React Navigation** para navegação
- **Axios** para requisições HTTP
- **AsyncStorage** para armazenamento local
- **Expo Linear Gradient** para gradientes
- **Expo Vector Icons** (Ionicons)

## 📁 Estrutura do Projeto

```
Website-AulasParticulares/
├── backend/                    # API REST
│   ├── src/
│   │   ├── config/            # Configurações (database)
│   │   ├── controllers/       # Controladores
│   │   ├── models/            # Modelos do MongoDB
│   │   ├── routes/            # Rotas da API
│   │   ├── middlewares/       # Middlewares (auth, errors)
│   │   ├── types/             # Tipos TypeScript
│   │   └── server.ts          # Arquivo principal
│   ├── package.json
│   ├── tsconfig.json
│   └── .env.example
│
├── frontend/                   # App Mobile React Native
│   ├── src/
│   │   ├── contexts/          # Contextos React (Auth)
│   │   ├── navigation/        # Configuração de navegação
│   │   ├── screens/           # Telas do app
│   │   ├── services/          # Serviços de API
│   │   └── types/             # Tipos TypeScript
│   ├── App.tsx                # Componente raiz
│   ├── package.json
│   ├── tsconfig.json
│   └── app.json               # Configuração Expo
│
├── img/                        # Assets do site original
├── index.html                  # Site original (referência)
├── style.css                   # Estilos originais (referência)
└── README.md                   # Este arquivo
```

## 🔧 Instalação e Configuração

### Pré-requisitos
- Node.js (v16 ou superior)
- MongoDB (local ou Atlas)
- npm ou yarn
- Expo CLI (para o mobile)

### Backend

1. Entre na pasta do backend:
```bash
cd backend
```

2. Instale as dependências:
```bash
npm install
```

3. Configure as variáveis de ambiente:
```bash
cp .env.example .env
```

Edite o arquivo `.env` com suas configurações:
```env
PORT=3000
NODE_ENV=development
MONGODB_URI=mongodb://localhost:27017/aulas-particulares
JWT_SECRET=seu-secret-muito-seguro
JWT_EXPIRES_IN=7d
CORS_ORIGIN=http://localhost:19006
```

4. Inicie o servidor de desenvolvimento:
```bash
npm run dev
```

O servidor estará rodando em `http://localhost:3000`

### Frontend (Mobile)

1. Entre na pasta do frontend:
```bash
cd frontend
```

2. Instale as dependências:
```bash
npm install
```

3. Inicie o Expo:
```bash
npm start
```

4. Execute no dispositivo/emulador:
- Pressione `a` para Android
- Pressione `i` para iOS
- Escaneie o QR Code com o app Expo Go no seu dispositivo

## 📱 Funcionalidades

### Autenticação
- ✅ Registro de usuários
- ✅ Login com JWT
- ✅ Logout
- ✅ Visualização de perfil

### Planos
- ✅ Listagem de planos disponíveis
- ✅ Detalhes de cada plano
- ✅ Criação/edição/exclusão (admin)

### Depoimentos
- ✅ Listagem de depoimentos aprovados
- ✅ Criação de novos depoimentos
- ✅ Aprovação/reprovação (admin)

### Contato
- ✅ Envio de mensagens de contato
- ✅ Gerenciamento de contatos (admin)

### Serviços
- ✅ Listagem de serviços oferecidos
- ✅ Gerenciamento de serviços (admin)

## 🔐 API Endpoints

### Autenticação
```
POST   /api/auth/register      # Registrar novo usuário
POST   /api/auth/login         # Login
GET    /api/auth/profile       # Obter perfil (autenticado)
```

### Planos
```
GET    /api/planos             # Listar todos os planos
GET    /api/planos/:id         # Obter plano específico
POST   /api/planos             # Criar plano (admin)
PUT    /api/planos/:id         # Atualizar plano (admin)
DELETE /api/planos/:id         # Deletar plano (admin)
```

### Depoimentos
```
GET    /api/depoimentos        # Listar depoimentos
GET    /api/depoimentos/:id    # Obter depoimento específico
POST   /api/depoimentos        # Criar depoimento (autenticado)
PUT    /api/depoimentos/:id    # Atualizar depoimento (admin)
DELETE /api/depoimentos/:id    # Deletar depoimento (admin)
PATCH  /api/depoimentos/:id/aprovar  # Aprovar depoimento (admin)
```

### Contatos
```
GET    /api/contatos           # Listar contatos (admin)
GET    /api/contatos/:id       # Obter contato específico (admin)
POST   /api/contatos           # Criar contato
PATCH  /api/contatos/:id/respondido  # Marcar como respondido (admin)
DELETE /api/contatos/:id       # Deletar contato (admin)
```

### Serviços
```
GET    /api/servicos           # Listar serviços
GET    /api/servicos/:id       # Obter serviço específico
POST   /api/servicos           # Criar serviço (admin)
PUT    /api/servicos/:id       # Atualizar serviço (admin)
DELETE /api/servicos/:id       # Deletar serviço (admin)
```

## 📲 Telas do Aplicativo

1. **Login/Registro** - Autenticação de usuários
2. **Home** - Tela inicial com informações da professora
3. **Sobre** - Informações detalhadas sobre a professora
4. **Serviços** - Serviços oferecidos
5. **Preços** - Planos de assinatura disponíveis
6. **Alunos** - Depoimentos de alunos
7. **Perfil** - Informações do usuário e logout

## 🎨 Paleta de Cores

- **Primary:** `#0e244d` (Azul escuro)
- **Background:** `#f9f9f9` (Cinza claro)
- **White:** `#ffffff`
- **Text:** `#333333`
- **Secondary Text:** `#666666`
- **Accent:** `#ffeb3b` (Amarelo - promoções)

## 🔒 Segurança

- Senhas criptografadas com bcrypt
- Autenticação JWT
- Proteção de rotas com middlewares
- Validação de dados com express-validator
- Headers de segurança com Helmet
- CORS configurado

## 👥 Roles de Usuário

- **aluno** (padrão): Acesso básico ao app
- **admin**: Acesso completo ao sistema, incluindo:
  - Gerenciamento de planos
  - Aprovação de depoimentos
  - Visualização de contatos
  - Gerenciamento de serviços

## 🚧 Melhorias Futuras

- [ ] Upload de imagens para depoimentos
- [ ] Sistema de pagamento integrado
- [ ] Notificações push
- [ ] Chat em tempo real
- [ ] Agendamento de aulas
- [ ] Área de materiais didáticos
- [ ] Sistema de avaliações
- [ ] Dashboard administrativo web

## 📄 Licença

MIT

## 👨‍💻 Autor

Projeto desenvolvido como evolução do site original de aulas particulares.

## 🤝 Contribuindo

Contribuições são bem-vindas! Sinta-se à vontade para abrir issues e pull requests.

---

**Versão:** 1.0.0
**Última atualização:** 2025
