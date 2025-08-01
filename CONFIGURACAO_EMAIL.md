# Configuração de E-mail para Captação de Leads

## 📧 Como configurar o e-mail no Gmail

### Passo 1: Habilitar a Verificação em 2 Etapas

1. Acesse sua conta do Google
2. Vá em "Gerenciar sua conta do Google"
3. Clique em "Segurança"
4. Ative a "Verificação em duas etapas"

### Passo 2: Criar uma Senha de App

1. Na mesma página de Segurança
2. Procure por "Senhas de app"
3. Selecione "E-mail" e "Computador Windows"
4. Clique em "Gerar"
5. Copie a senha gerada (16 caracteres)

### Passo 3: Configurar o arquivo .env

1. Abra o arquivo `.env` na raiz do projeto
2. Substitua `sua_senha_de_app` pela senha gerada no passo anterior
3. Altere `ingridpnutri@gmail.com` para o e-mail da Ingrid

```env
SMTP_USER=email_da_ingrid@gmail.com
SMTP_PASS=senha_de_app_gerada
EMAIL_USER=email_da_ingrid@gmail.com
NOTIFICATION_EMAIL=email_da_ingrid@gmail.com
```

## 🚀 Como testar

1. Inicie o servidor: `node server.js`
2. Acesse: http://localhost:3000
3. Preencha o formulário de cadastro
4. Clique em "QUERO COMEÇAR AGORA!"
5. Verifique se:
   - O lead foi salvo no banco de dados
   - O e-mail de notificação foi enviado
   - O redirecionamento para Hotmart aconteceu

## 📊 Verificar leads cadastrados

Acesse: http://localhost:3000/api/leads

## 🔧 Problemas comuns

### "Invalid login"

- Verifique se a verificação em 2 etapas está ativada
- Confirme se está usando a senha de app (não a senha da conta)

### "Connection timeout"

- Verifique sua conexão com a internet
- Confirme as configurações SMTP no .env

### Leads não salvam

- Verifique se o arquivo `leads.db` foi criado na raiz do projeto
- Verifique os logs no terminal para erros

## 📝 Estrutura do Banco de Dados

```sql
CREATE TABLE leads (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    nome TEXT NOT NULL,
    email TEXT NOT NULL UNIQUE,
    telefone TEXT NOT NULL,
    interesse TEXT,
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP
);
```

## ✅ Funcionalidades Implementadas

1. **Captação de Leads**: Formulário funcional salvando no SQLite
2. **Validação**: Dados obrigatórios e formato de e-mail/telefone
3. **E-mail de Notificação**: Enviado automaticamente para a Ingrid
4. **Redirecionamento**: Após sucesso, usuário vai para Hotmart
5. **Prevenção de Duplicatas**: Mesmo e-mail não pode se cadastrar 2x
6. **Interface Amigável**: Modals de loading, sucesso e erro
