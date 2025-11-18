const express = require('express');
const sqlite3 = require('sqlite3').verbose();
const cors = require('cors');
const bodyParser = require('body-parser');
const path = require('path');

const app = express();
const PORT = 3000;

app.use(cors());
app.use(bodyParser.json());
app.use(express.static(path.join(__dirname, 'public'))); 

const db = new sqlite3.Database('./visionhub.db', (err) => {
    if (err) {
        console.error('Erro ao conectar ao SQLite:', err.message);
        return;
    }
    console.log('Conectado ao banco de dados SQLite.');
    
    db.exec('PRAGMA foreign_keys = ON;', (err) => {
        if (err) console.error("Não foi possível ativar chaves estrangeiras:", err.message);
    });

    db.serialize(() => {

        db.run(`CREATE TABLE IF NOT EXISTS cliente (
            id_cliente INTEGER PRIMARY KEY AUTOINCREMENT,
            nome VARCHAR(100),
            senha VARCHAR(100),
            email VARCHAR(100) UNIQUE,
            telefone VARCHAR(20),
            cpf_cnpj VARCHAR(18) UNIQUE,
            data_cadastro DATETIME,
            tipo_usuario VARCHAR(20) DEFAULT 'cliente'
        )`);

        db.run(`CREATE TABLE IF NOT EXISTS endereco (
            id_endereco INTEGER PRIMARY KEY AUTOINCREMENT,
            cep VARCHAR(10),
            rua VARCHAR(255),
            numero VARCHAR(20),
            complemento VARCHAR(100),
            bairro VARCHAR(100),
            cidade VARCHAR(100),
            estado VARCHAR(2),
            id_cliente BIGINT,
            FOREIGN KEY (id_cliente) REFERENCES cliente(id_cliente)
        )`);

        db.run(`CREATE TABLE IF NOT EXISTS produto (
            id_produto INTEGER PRIMARY KEY AUTOINCREMENT,
            nome VARCHAR(255),
            marca VARCHAR(100),
            modelo VARCHAR(100),
            categoria VARCHAR(100),
            descricao TEXT,
            preco DECIMAL(10, 2)
        )`);

        db.run(`CREATE TABLE IF NOT EXISTS imagem_produto (
            id_imagem_produto INTEGER PRIMARY KEY AUTOINCREMENT,
            url_imagem VARCHAR(255),
            ordem BIGINT,
            id_produto BIGINT,
            FOREIGN KEY (id_produto) REFERENCES produto(id_produto)
        )`);

        db.run(`CREATE TABLE IF NOT EXISTS estoque (
            id_estoque INTEGER PRIMARY KEY AUTOINCREMENT,
            quantidade_atual BIGINT,
            quantidade_minima BIGINT,
            quantidade_reservada BIGINT,
            data_atualizacao DATETIME,
            status_estoque VARCHAR(50),
            id_produto BIGINT UNIQUE,
            FOREIGN KEY (id_produto) REFERENCES produto(id_produto)
        )`);

        db.run(`CREATE TABLE IF NOT EXISTS avaliacao_produto (
            id_avaliacao INTEGER PRIMARY KEY AUTOINCREMENT,
            nota BIGINT,
            comentario TEXT,
            data_avaliacao DATETIME,
            id_cliente BIGINT,
            id_produto BIGINT,
            FOREIGN KEY (id_cliente) REFERENCES cliente(id_cliente),
            FOREIGN KEY (id_produto) REFERENCES produto(id_produto)
        )`);

        db.run(`CREATE TABLE IF NOT EXISTS pedido (
            id_pedido INTEGER PRIMARY KEY AUTOINCREMENT,
            data_pedido DATETIME,
            valor_total DECIMAL(10, 2),
            status VARCHAR(50),
            id_cliente BIGINT,
            id_endereco BIGINT,
            FOREIGN KEY (id_cliente) REFERENCES cliente(id_cliente),
            FOREIGN KEY (id_endereco) REFERENCES endereco(id_endereco)
        )`);

        db.run(`CREATE TABLE IF NOT EXISTS item_pedido (
            id_item_pedido INTEGER PRIMARY KEY AUTOINCREMENT,
            quantidade BIGINT,
            preco_unitario DECIMAL(10, 2),
            id_pedido BIGINT,
            id_produto BIGINT,
            FOREIGN KEY (id_pedido) REFERENCES pedido(id_pedido),
            FOREIGN KEY (id_produto) REFERENCES produto(id_produto)
        )`);

        db.run(`CREATE TABLE IF NOT EXISTS pagamento (
            id_pagamento INTEGER PRIMARY KEY AUTOINCREMENT,
            metodo_pagamento VARCHAR(50),
            status_pagamento VARCHAR(50),
            valor_total DECIMAL(10, 2),
            data_pagamento DATETIME,
            id_pedido BIGINT UNIQUE,
            FOREIGN KEY (id_pedido) REFERENCES pedido(id_pedido)
        )`);

        db.run(`CREATE TABLE IF NOT EXISTS detalhe_cartao (
            id_detalhe_cartao INTEGER PRIMARY KEY AUTOINCREMENT,
            nome_titular VARCHAR(100),
            ultimos_digitos VARCHAR(4),
            validade_mes VARCHAR(2),
            validade_ano VARCHAR(4),
            bandeira VARCHAR(50),
            tipo_cartao VARCHAR(20),
            id_pagamento BIGINT,
            FOREIGN KEY (id_pagamento) REFERENCES pagamento(id_pagamento)
        )`);
        
        console.log("Todas as tabelas foram criadas com sucesso (se não existiam).");
    });
});

app.post('/api/cadastro', (req, res) => {
    const { nome, cpf, email, senha } = req.body;

    if (!senha || senha.length < 8) {
        return res.status(400).json({ success: false, message: "A senha deve ter no mínimo 8 caracteres." });
    }

    const sql = `INSERT INTO cliente (nome, cpf_cnpj, email, senha, data_cadastro) VALUES (?, ?, ?, ?, ?)`;

    db.run(sql, [nome, cpf, email, senha, new Date().toISOString()], function(err) {
        if (err) {
            if (err.message.includes('UNIQUE')) {
                return res.status(400).json({ success: false, message: "CPF ou E-mail já cadastrados." });
            }
            return res.status(500).json({ success: false, message: "Erro ao cadastrar: " + err.message });
        }
        res.json({ success: true, message: "Cadastro realizado com sucesso!" });
    });
});

app.post('/api/login', (req, res) => {
    const { email, senha } = req.body;
    const sql = `SELECT * FROM cliente WHERE email = ? AND senha = ?`;

    db.get(sql, [email, senha], (err, row) => {
        if (err) return res.status(500).json({ success: false, message: "Erro no servidor." });
        
        if (row) {
            res.json({ 
                success: true, 
                message: "Login realizado!", 
                usuario: { id_cliente: row.id_cliente, nome: row.nome, email: row.email } 
            });
        } else {
            res.status(401).json({ success: false, message: "E-mail ou senha incorretos!" });
        }
    });
});

app.post('/api/verificar-usuario', (req, res) => {
    const { identificador } = req.body;
    const sql = `SELECT * FROM cliente WHERE email = ? OR cpf_cnpj = ?`;

    db.get(sql, [identificador, identificador], (err, row) => {
        if (err) return res.status(500).json({ success: false });
        if (row) {
            res.json({ success: true, usuarioId: row.id_cliente });
        } else {
            res.json({ success: false, message: "Usuário não encontrado." });
        }
    });
});

app.post('/api/redefinir-senha', (req, res) => {
    const { usuarioId, novaSenha } = req.body;

    if (!novaSenha || novaSenha.length < 8) {
        return res.status(400).json({ success: false, message: "A senha deve ter no mínimo 8 caracteres." });
    }

    const sql = `UPDATE cliente SET senha = ? WHERE id_cliente = ?`;

    db.run(sql, [novaSenha, usuarioId], function(err) {
        if (err) return res.status(500).json({ success: false, message: "Erro ao atualizar senha." });
        res.json({ success: true, message: "Senha atualizada com sucesso!" });
    });
});

app.get('/api/produtos/:id/avaliacoes', (req, res) => {
    const { id } = req.params;
    const sql = `
        SELECT 
            av.nota, 
            av.comentario, 
            av.data_avaliacao,
            c.nome as nome_cliente
        FROM avaliacao_produto av
        JOIN cliente c ON av.id_cliente = c.id_cliente
        WHERE av.id_produto = ?
        ORDER BY av.data_avaliacao DESC
    `;
    
    db.all(sql, [id], (err, rows) => {
        if (err) return res.status(500).json({ error: err.message });
        res.json(rows); 
    });
});

app.get('/api/produtos', (req, res) => {
    const sql = `
        SELECT 
            p.id_produto, p.nome, p.marca, p.preco,
            (SELECT url_imagem FROM imagem_produto WHERE id_produto = p.id_produto ORDER BY ordem LIMIT 1) as imagem_principal
        FROM produto p
    `;
    db.all(sql, [], (err, rows) => {
        if (err) return res.status(500).json({ error: err.message });
        res.json(rows);
    });
});

app.get('/api/produtos/:id', (req, res) => {
    const id = req.params.id;
    const sql = `
        SELECT 
            p.*, 
            e.quantidade_atual,
            GROUP_CONCAT(img.url_imagem) as imagens
        FROM produto p
        LEFT JOIN estoque e ON p.id_produto = e.id_produto
        LEFT JOIN imagem_produto img ON p.id_produto = img.id_produto
        WHERE p.id_produto = ?
        GROUP BY p.id_produto
    `;
    db.get(sql, [id], (err, row) => {
        if (err) return res.status(500).json({ error: err.message });
        if (row) {
            if(row.imagens) row.imagens = row.imagens.split(',');
            res.json(row);
        } else {
            res.status(404).json({ message: "Produto não encontrado." });
        }
    });
});

app.listen(PORT, () => {
    console.log(`Servidor rodando em http://localhost:${PORT}`);
    console.log("'node seed.js' para banco com dados com produtos.");
});