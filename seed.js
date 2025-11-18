const sqlite3 = require('sqlite3').verbose();
const db = new sqlite3.Database('./visionhub.db');

const clientes = [
    { id: 1, nome: "Henrique Teste", cpf: "111.111.111-11", email: "henrique@teste.com", senha: "12345678" },
    { id: 2, nome: "Cliente Exemplo", cpf: "222.222.222-22", email: "cliente@exemplo.com", senha: "senha12345" },
    { id: 3, nome: "Ana Silva", cpf: "100.000.001-01", email: "ana.silva@teste.com", senha: "12345678" },
    { id: 4, nome: "Bruno Costa", cpf: "100.000.001-02", email: "bruno.costa@teste.com", senha: "12345678" },
    { id: 5, nome: "Carla Dias", cpf: "100.000.001-03", email: "carla.dias@teste.com", senha: "12345678" },
    { id: 6, nome: "Daniel Moreira", cpf: "100.000.001-04", email: "daniel.moreira@teste.com", senha: "12345678" },
    { id: 7, nome: "Elisa Fernandes", cpf: "100.000.001-05", email: "elisa.fernandes@teste.com", senha: "12345678" },
    { id: 8, nome: "Felipe Matos", cpf: "100.000.001-06", email: "felipe.matos@teste.com", senha: "12345678" },
    { id: 9, nome: "Gabriela Lima", cpf: "100.000.001-07", email: "gabriela.lima@teste.com", senha: "12345678" },
    { id: 10, nome: "Isabela Alves", cpf: "100.000.001-08", email: "isabela.alves@teste.com", senha: "12345678" },
    { id: 11, nome: "João Paulo", cpf: "100.000.001-09", email: "joao.paulo@teste.com", senha: "12345678" },
    { id: 12, nome: "Laura Martins", cpf: "100.000.001-10", email: "laura.martins@teste.com", senha: "12345678" },
    { id: 13, nome: "Marcos Andrade", cpf: "100.000.001-11", email: "marcos.andrade@teste.com", senha: "12345678" },
    { id: 14, nome: "Natália Oliveira", cpf: "100.000.001-12", email: "natalia.oliveira@teste.com", senha: "12345678" },
    { id: 15, nome: "Otávio Souza", cpf: "100.000.001-13", email: "otavio.souza@teste.com", senha: "12345678" },
    { id: 16, nome: "Paula Ribeiro", cpf: "100.000.001-14", email: "paula.ribeiro@teste.com", senha: "12345678" },
    { id: 17, nome: "Ricardo Nunes", cpf: "100.000.001-15", email: "ricardo.nunes@teste.com", senha: "12345678" },
    { id: 18, nome: "Sofia Correia", cpf: "100.000.001-16", email: "sofia.correia@teste.com", senha: "12345678" },
    { id: 19, nome: "Tiago Pereira", cpf: "100.000.001-17", email: "tiago.pereira@teste.com", senha: "12345678" },
    { id: 20, nome: "Ursula Gomes", cpf: "100.000.001-18", email: "ursula.gomes@teste.com", senha: "12345678" },
    { id: 21, nome: "Victor Borges", cpf: "100.000.001-19", email: "victor.borges@teste.com", senha: "12345678" },
    { id: 22, nome: "Yasmin Faria", cpf: "100.000.001-20", email: "yasmin.faria@teste.com", senha: "12345678" },
    { id: 23, nome: "Zacarias Mendes", cpf: "100.000.001-21", email: "zacarias.mendes@teste.com", senha: "12345678" },
    { id: 24, nome: "Luan Santana", cpf: "100.000.001-22", email: "luan.santana@teste.com", senha: "12345678" },
    { id: 25, nome: "Maria Joaquina", cpf: "100.000.001-23", email: "maria.joaquina@teste.com", senha: "12345678" }
];

const enderecos = [
    { id: 1, id_cliente: 1, cep: "04757-000", rua: "Av. Eng. Eusébio Stevaux", numero: "823", bairro: "Santo Amaro", cidade: "São Paulo", estado: "SP" },
    { id: 2, id_cliente: 2, cep: "20040-001", rua: "Av. Rio Branco", numero: "100", bairro: "Centro", cidade: "Rio de Janeiro", estado: "RJ" },
    { id: 3, id_cliente: 3, cep: "30110-000", rua: "Av. do Contorno", numero: "500", bairro: "Savassi", cidade: "Belo Horizonte", estado: "MG" },
    { id: 4, id_cliente: 4, cep: "70150-900", rua: "Praça dos Três Poderes", numero: "s/n", bairro: "Zona Cívico-Administrativa", cidade: "Brasília", estado: "DF" },
    { id: 5, id_cliente: 1, cep: "01311-000", rua: "Av. Paulista", numero: "1500", bairro: "Bela Vista", cidade: "São Paulo", estado: "SP" }
];

const produtos = [
    { id: 1, nome: "Sony Câmera Mirrorless Alpha A6400", marca: "Sony", modelo: "A6400", preco: 6099.00, img: "assets/camera sony.png", categoria: "Câmeras Mirrorless", descricao: "Câmera digital compacta APS-C com foco automático de olhos em tempo real e vídeo 4K. Inclui lente 16-50mm." },
    { id: 2, nome: "GoPro HERO13 Black", marca: "GoPro", modelo: "HERO13", preco: 2339.00, img: "assets/gopro.png", categoria: "Câmeras de Ação", descricao: "Câmera de ação à prova d'água 10m, 5.3K60, HLG HDR, 27MP, HyperSmooth 6.0, GPS, Wi-Fi 6." },
    { id: 3, nome: "Canon Lente RF-S18-45 mm", marca: "Canon", modelo: "RF-S18-45", preco: 1260.00, img: "assets/lente canon.png", categoria: "Lentes", descricao: "Lente zoom padrão versátil F4.5-6.3 IS STM para câmeras APS-C do sistema EOS R." },
    { id: 4, nome: "ULANZI MT-44 Tripé", marca: "ULANZI", modelo: "MT-44", preco: 129.00, img: "assets/tripe.png", categoria: "Acessórios", descricao: "Tripé extensível para celular e câmeras leves, 150cm com clip 2 em 1 e cabeça esférica 360°." },
    { id: 5, nome: "Câmera Inteligente Intelbras", marca: "Intelbras", modelo: "iM3 C", preco: 258.00, img: "assets/camera intel.png", categoria: "Segurança", descricao: "Câmera inteligente interna Wi-Fi Full HD, compatível com Alexa, visão noturna e áudio bidirecional." },
    { id: 6, nome: "Kit Softbox LED", marca: "SouFoto", modelo: "Softbox", preco: 270.00, img: "assets/luz.png", categoria: "Iluminação", descricao: "Kit de luz contínua com 2 softboxes, 4 lâmpadas LED e tripés de 2m para estúdio de foto e vídeo." },
    { id: 7, nome: "VILTROX 35mm F1.7", marca: "Viltrox", modelo: "35mm F1.7", preco: 1759.00, img: "assets/lente viltrox.png", categoria: "Lentes", descricao: "Lente de foco automático E-Mount APS-C para câmeras Sony, STM, ideal para retratos e pouca luz." },
    { id: 8, nome: "Camera Canon R50(BK)18-45STM KIT", marca: "Canon", modelo: "R50", preco: 5008.00, img: "assets/camerar canon produto.png", categoria: "Câmeras Mirrorless", descricao: "Câmera Canon R50 com lente do kit 18-45mm STM. Ideal para vlogging e criação de conteúdo." }
];

const avaliacoes = [
    { id_cliente: 1, id_produto: 1, nota: 5, comentario: "Excelente câmera! Foco automático incrível." },
    { id_cliente: 2, id_produto: 1, nota: 4, comentario: "Muito boa, mas a bateria poderia durar mais." },
    { id_cliente: 3, id_produto: 2, nota: 5, comentario: "A GoPro é sensacional, estabilização perfeita." },
    { id_cliente: 1, id_produto: 3, nota: 3, comentario: "Lente do kit razoável, mas esperava mais." },
    { id_cliente: 4, id_produto: 4, nota: 5, comentario: "Tripé leve e muito prático para viagens." },
    { id_cliente: 5, id_produto: 8, nota: 4, comentario: "Ótima para vlogs, muito feliz com a compra." }
];

const pedidos = [
    { id: 1, id_cliente: 1, id_endereco: 1, valor_total: 6228.00, status: "Entregue" },
    { id: 2, id_cliente: 3, id_endereco: 3, valor_total: 2339.00, status: "Enviado" },
];

const itens_pedido = [
    { id_pedido: 1, id_produto: 1, quantidade: 1, preco_unitario: 6099.00 },
    { id_pedido: 1, id_produto: 4, quantidade: 1, preco_unitario: 129.00 },
    { id_pedido: 2, id_produto: 2, quantidade: 1, preco_unitario: 2339.00 }
];

const pagamentos = [
    { id: 1, id_pedido: 1, metodo_pagamento: "Cartão de Crédito", status_pagamento: "Aprovado", valor_total: 6228.00 },
];

const detalhe_cartao = [
    { id_pagamento: 1, nome_titular: "Henrique Teste", ultimos_digitos: "1234", validade_mes: "12", validade_ano: "2028", bandeira: "Visa", tipo_cartao: "Crédito" }
];


db.serialize(() => {
    console.log("A popular o banco de dados...");

    const statements = [];
    function finalizeAll() {
        statements.forEach(stmt => stmt.finalize());
        db.close((err) => {
            if (err) return console.error("Erro ao fechar o DB:", err.message);
            console.log("Conexão com o DB fechada.");
        });
    }

    function runClientes(callback) {
        const stmt = db.prepare("INSERT INTO cliente (id_cliente, nome, cpf_cnpj, email, senha, data_cadastro) VALUES (?, ?, ?, ?, ?, ?)");
        statements.push(stmt);
        let count = 0;
        clientes.forEach(c => {
            stmt.run(c.id, c.nome, c.cpf, c.email, c.senha, new Date().toISOString(), (err) => {
                if (err && err.message.includes('UNIQUE')) console.log(`Aviso: Cliente ID ${c.id} já existe.`);
                else if (err) console.error("Erro Cliente:", err.message);
                
                count++;
                if (count === clientes.length) {
                    console.log("Clientes inseridos.");
                    callback();
                }
            });
        });
    }

    function runEnderecos(callback) {
        const stmt = db.prepare("INSERT INTO endereco (id_endereco, id_cliente, cep, rua, numero, bairro, cidade, estado) VALUES (?, ?, ?, ?, ?, ?, ?, ?)");
        statements.push(stmt);
        let count = 0;
        enderecos.forEach(e => {
            stmt.run(e.id, e.id_cliente, e.cep, e.rua, e.numero, e.bairro, e.cidade, e.estado, (err) => {
                if (err && err.message.includes('UNIQUE')) console.log(`Aviso: Endereço ID ${e.id} já existe.`);
                else if (err) console.error("Erro Endereço:", err.message);
                
                count++;
                if (count === enderecos.length) {
                    console.log("Endereços inseridos.");
                    callback();
                }
            });
        });
    }

    function runProdutos(callback) {
        const stmt = db.prepare("INSERT INTO produto (id_produto, nome, marca, modelo, preco, descricao, categoria) VALUES (?, ?, ?, ?, ?, ?, ?)");
        const stmtImg = db.prepare("INSERT INTO imagem_produto (id_produto, url_imagem, ordem) VALUES (?, ?, 1)");
        const stmtEst = db.prepare("INSERT INTO estoque (id_produto, quantidade_atual, status_estoque) VALUES (?, 100, 'disponivel')");
        statements.push(stmt, stmtImg, stmtEst);
        
        let count = 0;
        produtos.forEach(p => {
            stmt.run(p.id, p.nome, p.marca, p.modelo, p.preco, p.descricao, p.categoria, (err) => {
                if (err && err.message.includes('UNIQUE')) {
                    console.log(`Aviso: Produto ID ${p.id} já existe.`);
                    count++;
                    if (count === produtos.length) {
                        console.log("Produtos inseridos.");
                        callback();
                    }
                    return;
                }
                if (err) console.error("Erro Produto:", err.message);
                
                stmtImg.run(p.id, p.img);
                stmtEst.run(p.id, (err) => {
                    if (err) console.error("Erro Estoque:", err.message);
                    count++;
                    if (count === produtos.length) {
                        console.log("Produtos, Imagens e Estoque inseridos.");
                        callback();
                    }
                });
            });
        });
    }

    function runAvaliacoes(callback) {
        const stmt = db.prepare("INSERT INTO avaliacao_produto (id_cliente, id_produto, nota, comentario, data_avaliacao) VALUES (?, ?, ?, ?, ?)");
        statements.push(stmt);
        let count = 0;
        if (avaliacoes.length === 0) return callback();
        
        avaliacoes.forEach(av => {
            stmt.run(av.id_cliente, av.id_produto, av.nota, av.comentario, new Date().toISOString(), (err) => {
                if (err) console.error("Erro Avaliação:", err.message);
                count++;
                if (count === avaliacoes.length) {
                    console.log("Avaliações inseridas.");
                    callback();
                }
            });
        });
    }

    function runPedidos(callback) {
        const stmt = db.prepare("INSERT INTO pedido (id_pedido, id_cliente, id_endereco, valor_total, status, data_pedido) VALUES (?, ?, ?, ?, ?, ?)");
        statements.push(stmt);
        let count = 0;
        if (pedidos.length === 0) return callback();

        pedidos.forEach(p => {
            stmt.run(p.id, p.id_cliente, p.id_endereco, p.valor_total, p.status, new Date().toISOString(), (err) => {
                if (err) console.error("Erro Pedido:", err.message);
                count++;
                if (count === pedidos.length) {
                    console.log("Pedidos inseridos.");
                    callback();
                }
            });
        });
    }

    function runItensPedido(callback) {
        const stmt = db.prepare("INSERT INTO item_pedido (id_pedido, id_produto, quantidade, preco_unitario) VALUES (?, ?, ?, ?)");
        statements.push(stmt);
        let count = 0;
        if (itens_pedido.length === 0) return callback();

        itens_pedido.forEach(item => {
            stmt.run(item.id_pedido, item.id_produto, item.quantidade, item.preco_unitario, (err) => {
                if (err) console.error("Erro ItemPedido:", err.message);
                count++;
                if (count === itens_pedido.length) {
                    console.log("Itens de Pedido inseridos.");
                    callback();
                }
            });
        });
    }

    function runPagamentos(callback) {
        const stmt = db.prepare("INSERT INTO pagamento (id_pagamento, id_pedido, metodo_pagamento, status_pagamento, valor_total, data_pagamento) VALUES (?, ?, ?, ?, ?, ?)");
        statements.push(stmt);
        let count = 0;
        if (pagamentos.length === 0) return callback();

        pagamentos.forEach(p => {
            stmt.run(p.id, p.id_pedido, p.metodo_pagamento, p.status_pagamento, p.valor_total, new Date().toISOString(), (err) => {
                if (err) console.error("Erro Pagamento:", err.message);
                count++;
                if (count === pagamentos.length) {
                    console.log("Pagamentos inseridos.");
                    callback();
                }
            });
        });
    }

    function runDetalhesCartao(callback) {
        const stmt = db.prepare("INSERT INTO detalhe_cartao (id_pagamento, nome_titular, ultimos_digitos, validade_mes, validade_ano, bandeira, tipo_cartao) VALUES (?, ?, ?, ?, ?, ?, ?)");
        statements.push(stmt);
        let count = 0;
        if (detalhe_cartao.length === 0) return callback();

        detalhe_cartao.forEach(dc => {
            stmt.run(dc.id_pagamento, dc.nome_titular, dc.ultimos_digitos, dc.validade_mes, dc.validade_ano, dc.bandeira, dc.tipo_cartao, (err) => {
                if (err) console.error("Erro DetalheCartao:", err.message);
                count++;
                if (count === detalhe_cartao.length) {
                    console.log("Detalhes de Cartão inseridos.");
                    callback();
                }
            });
        });
    }

    runClientes(() => {
        runEnderecos(() => {
            runProdutos(() => {
                runAvaliacoes(() => {
                    runPedidos(() => {
                        runItensPedido(() => {
                            runPagamentos(() => {
                                runDetalhesCartao(() => {
                                    finalizeAll();
                                });
                            });
                        });
                    });
                });
            });
        });
    });

});