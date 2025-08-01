# Caminho Vida - Website da Nutricionista

Site completo para captura de leads de nutricionista, desenvolvido com Node.js, Express e SQLite.

## 🚀 Funcionalidades

- **Site Responsivo**: Design moderno e responsivo inspirado no modelo de referência
- **Captura de Leads**: Formulário completo para coleta de informações dos interessados
- **Notificação por Email**: Sistema automático de envio de emails quando um novo lead se cadastra
- **Banco de Dados**: Armazenamento seguro dos leads em SQLite
- **Design Profissional**: Layout atrativo e profissional para área da saúde/nutrição

## 📋 Pré-requisitos

- Node.js (versão 14 ou superior)
- NPM ou Yarn

## 🔧 Instalação

1. Clone o repositório ou extraia os arquivos
2. Instale as dependências:

```bash
npm install
```

3. Configure as variáveis de ambiente no arquivo `.env`:

```
PORT=3000
SMTP_HOST=smtp.gmail.com
SMTP_PORT=587
SMTP_USER=seu-email@gmail.com
SMTP_PASS=sua-senha-app
EMAIL_TO=nutricionista@email.com
```

4. Execute o servidor:

```bash
npm start
```

5. Acesse o site em: `http://localhost:3000`

## ⚙️ Configuração do Email

### Gmail (Recomendado)

1. Ative a verificação em 2 etapas na sua conta Google
2. Gere uma "Senha de App" específica para este projeto
3. Use esta senha no campo `SMTP_PASS` do arquivo `.env`

### Outros provedores

Ajuste as configurações SMTP no arquivo `.env` conforme seu provedor:

**Outlook/Hotmail:**

```
SMTP_HOST=smtp.live.com
SMTP_PORT=587
```

**Yahoo:**

```
SMTP_HOST=smtp.mail.yahoo.com
SMTP_PORT=587
```

## 📊 Estrutura do Banco de Dados

O sistema cria automaticamente uma tabela `leads` com os seguintes campos:

- `id`: ID único (auto-incremento)
- `nome`: Nome completo do interessado
- `email`: Email do interessado
- `telefone`: Telefone/WhatsApp
- `interesse`: Área de interesse selecionada
- `created_at`: Data e hora do cadastro

## 🎨 Customização

### Cores e Estilo

Edite o arquivo `public/styles.css` para alterar:

- Cores principais (atualmente verde #4CAF50)
- Fontes e tipografia
- Layout e espaçamentos

### Conteúdo

Edite o arquivo `public/index.html` para alterar:

- Textos e informações da nutricionista
- Imagens (substitua as URLs do Unsplash por suas próprias imagens)
- Depoimentos e informações de contato

### Funcionalidades

Edite o arquivo `server.js` para:

- Adicionar novos campos ao formulário
- Modificar o template de email
- Integrar com outros serviços (CRM, automação, etc.)

## 📱 Recursos Mobile

- Design totalmente responsivo
- Menu hambúrguer para navegação mobile
- Formulários otimizados para dispositivos móveis
- Botão flutuante do WhatsApp
- Performance otimizada para conexões lentas

## 🔒 Segurança

- Validação de dados no frontend e backend
- Proteção contra ataques CORS
- Headers de segurança com Helmet.js
- Sanitização de inputs
- Rate limiting (pode ser implementado)

## 📈 Analytics e Conversões

O sistema está preparado para integrar com:

- Google Analytics 4
- Facebook Pixel
- Google Ads Conversion Tracking

Adicione os códigos de tracking no arquivo `public/script.js`.

## 🚀 Deploy

### Heroku

1. Instale o Heroku CLI
2. Faça login: `heroku login`
3. Crie um app: `heroku create nome-do-app`
4. Configure as variáveis de ambiente:

```bash
heroku config:set SMTP_HOST=smtp.gmail.com
heroku config:set SMTP_PORT=587
heroku config:set SMTP_USER=seu-email@gmail.com
heroku config:set SMTP_PASS=sua-senha-app
heroku config:set EMAIL_TO=nutricionista@email.com
```

5. Deploy: `git push heroku main`

### Vercel/Netlify

Para hostings estáticos, você precisará de um backend separado ou usar serverless functions.

## 🛠️ Scripts Disponíveis

- `npm start`: Inicia o servidor em produção
- `npm run dev`: Inicia o servidor em modo desenvolvimento (se nodemon estiver instalado)

## 📞 Suporte

Para suporte técnico ou customizações:

- Verifique os logs do servidor para erros
- Teste o envio de email com diferentes provedores
- Valide as configurações do banco de dados

## 📄 Licença

Este projeto é de uso livre para fins comerciais e educacionais.

## 🔄 Atualizações Futuras

Possíveis melhorias:

- [ ] Painel administrativo para visualizar leads
- [ ] Integração com CRM
- [ ] Sistema de agendamento online
- [ ] Chat ao vivo
- [ ] Blog integrado
- [ ] Sistema de newsletters
- [ ] Relatórios de conversão
