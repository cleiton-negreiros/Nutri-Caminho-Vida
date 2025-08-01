# 🔄 Nodemon - Desenvolvimento com Auto-Reload

## ✅ Configuração Completa!

O nodemon foi instalado e configurado para reiniciar automaticamente o servidor sempre que você fizer alterações no código.

## 🚀 Como usar:

### Opção 1: Comando básico

```bash
npm run dev
```

### Opção 2: Com monitoramento completo

```bash
npm run dev:watch
```

### Opção 3: Comando direto

```bash
npx nodemon server.js
```

## 📁 Arquivos Monitorados:

- `server.js` - Arquivo principal do servidor
- `public/**/*` - Todos os arquivos da pasta public (HTML, CSS, JS, imagens)
- `.env` - Variáveis de ambiente

## ⚙️ Configurações do Nodemon:

### Extensões monitoradas:

- `.js` - JavaScript
- `.html` - HTML
- `.css` - CSS
- `.json` - JSON
- `.env` - Environment

### Arquivos ignorados:

- `node_modules/` - Dependências
- `leads.db` - Banco de dados
- `*.log` - Arquivos de log

### Delay: 1 segundo

- Evita reinicializações múltiplas durante edições rápidas

## 🎯 Benefícios:

1. **Auto-reload**: Servidor reinicia automaticamente
2. **Monitoramento completo**: Inclui frontend e backend
3. **Produtividade**: Não precisa parar/iniciar manualmente
4. **Feedback visual**: Mensagem quando reinicia

## 🔧 Comandos Disponíveis:

```bash
npm start          # Produção (node server.js)
npm run dev        # Desenvolvimento com nodemon
npm run dev:watch  # Desenvolvimento com monitoramento total
```

## 💡 Dica:

Para desenvolvimento, sempre use:

```bash
npm run dev
```

O servidor irá reiniciar automaticamente sempre que você:

- Alterar o HTML
- Modificar o CSS
- Editar o JavaScript
- Atualizar o servidor
- Mudar variáveis do .env

## 🎉 Resultado:

Agora você pode fazer alterações no código e ver as mudanças instantaneamente no navegador após o reload automático!
