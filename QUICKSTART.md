# Guia de Início Rápido

Este guia vai te ajudar a rodar o projeto em menos de 5 minutos!

## Pré-requisitos

- Node.js v16+ instalado
- MongoDB instalado e rodando (ou conta no MongoDB Atlas)
- npm ou yarn

## Passo 1: Configurar o Backend

```bash
# 1. Entre na pasta do backend
cd backend

# 2. Instale as dependências
npm install

# 3. O arquivo .env já está configurado para desenvolvimento local
# Se precisar, edite o arquivo backend/.env

# 4. (Opcional) Popule o banco de dados com dados de exemplo
npm run seed

# 5. Inicie o servidor
npm run dev
```

O backend estará rodando em: **http://localhost:3000**

Teste acessando: **http://localhost:3000/health**

## Passo 2: Configurar o Frontend (Mobile)

```bash
# 1. Abra um NOVO terminal e entre na pasta do frontend
cd frontend

# 2. Instale as dependências
npm install

# 3. Inicie o Expo
npm start
```

## Passo 3: Executar o App

Depois de executar `npm start`, você verá um QR Code no terminal.

### Opção 1: Emulador/Simulador
- Pressione `a` para Android
- Pressione `i` para iOS (apenas no Mac)

### Opção 2: Dispositivo Físico
1. Instale o app **Expo Go** no seu celular (disponível na Play Store e App Store)
2. Escaneie o QR Code que apareceu no terminal
3. Aguarde o app carregar

## Credenciais Padrão (após executar seed)

**Admin:**
- Email: `luciana@aulasparticulares.com`
- Senha: `admin123`

**Ou crie uma nova conta** usando a opção "Cadastre-se" no app!

## Testando a API (Opcional)

Você pode testar os endpoints da API usando qualquer cliente HTTP (Postman, Insomnia, curl, etc).

### Exemplo: Login
```bash
curl -X POST http://localhost:3000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{
    "email": "luciana@aulasparticulares.com",
    "senha": "admin123"
  }'
```

### Exemplo: Listar Planos
```bash
curl http://localhost:3000/api/planos
```

## Estrutura das Pastas

```
backend/
├── src/
│   ├── server.ts          # Inicia aqui
│   ├── routes/            # Rotas da API
│   ├── controllers/       # Lógica de negócio
│   └── models/            # Modelos do banco

frontend/
├── App.tsx                # Inicia aqui
├── src/
│   ├── screens/           # Telas do app
│   ├── navigation/        # Configuração de rotas
│   └── services/          # Chamadas à API
```

## Problemas Comuns

### Backend não inicia
- Certifique-se de que o MongoDB está rodando
- Verifique se a porta 3000 está livre

### Frontend não conecta ao backend
- Certifique-se de que o backend está rodando
- Se estiver usando dispositivo físico, o backend precisa estar acessível na rede local
- Edite `frontend/src/services/api.ts` e altere a URL se necessário

### Erro ao instalar dependências
```bash
# Limpe o cache e reinstale
rm -rf node_modules package-lock.json
npm install
```

## Próximos Passos

Agora que tudo está funcionando:
1. Explore as diferentes telas do app
2. Crie uma conta de usuário
3. Navegue pelos planos, depoimentos e serviços
4. Experimente fazer logout e login novamente

## Documentação Completa

Para mais detalhes, consulte o [README.md](./README.md)

## Precisa de Ajuda?

Se encontrou algum problema, verifique:
1. Todos os pré-requisitos estão instalados
2. O MongoDB está rodando
3. As portas 3000 e 19006 estão livres
4. As dependências foram instaladas corretamente

---

Desenvolvido com ❤️ para o sistema de Aulas Particulares
