const express = require('express');
const sqlite3 = require('sqlite3').verbose();
const nodemailer = require('nodemailer');
const path = require('path');
const cors = require('cors');
const helmet = require('helmet');
require('dotenv').config();

const app = express();
const PORT = process.env.PORT || 3000;

// Middlewares de segurança
app.use(helmet({
    contentSecurityPolicy: false, // Desabilitar CSP por enquanto para desenvolvimento
}));
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Servir arquivos estáticos
app.use(express.static(path.join(__dirname, 'public')));

// Inicializar banco de dados SQLite
const db = new sqlite3.Database('leads.db', (err) => {
    if (err) {
        console.error('Erro ao conectar com o banco de dados:', err.message);
    } else {
        console.log('✅ Conectado ao banco de dados SQLite');
        
        // Criar tabela de leads se não existir
        db.run(`CREATE TABLE IF NOT EXISTS leads (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            nome TEXT NOT NULL,
            email TEXT NOT NULL UNIQUE,
            telefone TEXT NOT NULL,
            interesse TEXT,
            created_at DATETIME DEFAULT CURRENT_TIMESTAMP
        )`, (err) => {
            if (err) {
                console.error('Erro ao criar tabela:', err.message);
            } else {
                console.log('✅ Tabela de leads criada/verificada');
            }
        });
    }
});

// Configuração do Nodemailer
const transporter = nodemailer.createTransport({
    host: process.env.SMTP_HOST || 'smtp.gmail.com',
    port: parseInt(process.env.SMTP_PORT) || 587,
    secure: false,
    auth: {
        user: process.env.SMTP_USER,
        pass: process.env.SMTP_PASS
    }
});

// Rota principal - serve o site
app.get('/', (req, res) => {
    res.sendFile(path.join(__dirname, 'public', 'index.html'));
});

// API para receber leads
app.post('/api/leads', async (req, res) => {
    const { nome, email, telefone, interesse } = req.body;

    // Validação básica
    if (!nome || !email || !telefone) {
        return res.status(400).json({
            success: false,
            message: 'Nome, email e telefone são obrigatórios'
        });
    }

    try {
        // Inserir no banco de dados
        db.run(
            'INSERT INTO leads (nome, email, telefone, interesse) VALUES (?, ?, ?, ?)',
            [nome, email, telefone, interesse],
            async function(err) {
                if (err) {
                    if (err.code === 'SQLITE_CONSTRAINT') {
                        return res.status(409).json({
                            success: false,
                            message: 'Este email já está cadastrado!'
                        });
                    }
                    console.error('Erro ao inserir lead:', err.message);
                    return res.status(500).json({
                        success: false,
                        message: 'Erro interno do servidor'
                    });
                }

                console.log(`✅ Novo lead cadastrado: ${nome} (${email})`);

                // Enviar email de notificação
                try {
                    await enviarEmailNotificacao(nome, email, telefone, interesse);
                    console.log('✅ Email de notificação enviado');
                } catch (emailError) {
                    console.error('❌ Erro ao enviar email:', emailError.message);
                    // Continua mesmo se o email falhar
                }

                res.json({
                    success: true,
                    message: 'Cadastro realizado com sucesso! Em breve entraremos em contato.',
                    leadId: this.lastID
                });
            }
        );
    } catch (error) {
        console.error('Erro geral:', error);
        res.status(500).json({
            success: false,
            message: 'Erro interno do servidor'
        });
    }
});

// API para listar leads (para admin)
app.get('/api/leads', (req, res) => {
    db.all('SELECT * FROM leads ORDER BY created_at DESC', (err, rows) => {
        if (err) {
            console.error('Erro ao buscar leads:', err.message);
            return res.status(500).json({
                success: false,
                message: 'Erro ao buscar leads'
            });
        }

        res.json({
            success: true,
            leads: rows
        });
    });
});

// Função para enviar email de notificação
async function enviarEmailNotificacao(nome, email, telefone, interesse) {
    const mailOptions = {
        from: process.env.EMAIL_USER,
        to: process.env.NOTIFICATION_EMAIL || process.env.EMAIL_USER,
        subject: '🎯 Novo Lead - Caminho Vida Nutrição',
        html: `
            <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
                <h2 style="color: #4CAF50; text-align: center;">Novo Lead Cadastrado!</h2>
                
                <div style="background-color: #f9f9f9; padding: 20px; border-radius: 10px; margin: 20px 0;">
                    <h3 style="color: #333; margin-top: 0;">Informações do Lead:</h3>
                    
                    <p><strong>Nome:</strong> ${nome}</p>
                    <p><strong>Email:</strong> <a href="mailto:${email}">${email}</a></p>
                    <p><strong>Telefone:</strong> <a href="tel:${telefone}">${telefone}</a></p>
                    <p><strong>Interesse:</strong> ${interesse || 'Não especificado'}</p>
                    <p><strong>Data/Hora:</strong> ${new Date().toLocaleString('pt-BR')}</p>
                </div>
                
                <div style="text-align: center; margin-top: 30px;">
                    <p style="color: #666;">Entre em contato o quanto antes para não perder essa oportunidade!</p>
                </div>
            </div>
        `
    };

    return transporter.sendMail(mailOptions);
}

// Rota de saúde da API
app.get('/api/health', (req, res) => {
    res.json({
        success: true,
        message: 'API Caminho Vida funcionando!',
        timestamp: new Date().toISOString()
    });
});

// Iniciar servidor
app.listen(PORT, () => {
    console.log(`
🚀 Servidor Caminho Vida rodando!
📍 URL: http://localhost:${PORT}
📧 Email configurado: ${process.env.EMAIL_USER || 'Não configurado'}
📊 Banco de dados: SQLite (leads.db)
    `);
});

// Graceful shutdown
process.on('SIGINT', () => {
    console.log('\n🛑 Encerrando servidor...');
    db.close((err) => {
        if (err) {
            console.error('Erro ao fechar banco de dados:', err.message);
        } else {
            console.log('✅ Banco de dados fechado');
        }
        process.exit(0);
    });
});
