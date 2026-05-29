-- Seed: catalog products
INSERT INTO produto (nome, marca, modelo, preco, descricao, categoria) VALUES
('Sony Câmera Mirrorless Alpha A6400', 'Sony', 'A6400', 6099.00, 'Câmera digital compacta APS-C com foco automático de olhos em tempo real e vídeo 4K. Inclui lente 16-50mm.', 'Câmeras Mirrorless'),
('GoPro HERO13 Black', 'GoPro', 'HERO13', 2339.00, 'Câmera de ação à prova d''água 10m, 5.3K60, HLG HDR, 27MP, HyperSmooth 6.0, GPS, Wi-Fi 6.', 'Câmeras de Ação'),
('Canon Lente RF-S18-45 mm', 'Canon', 'RF-S18-45', 1260.00, 'Lente zoom padrão versátil F4.5-6.3 IS STM para câmeras APS-C do sistema EOS R.', 'Lentes'),
('ULANZI MT-44 Tripé', 'ULANZI', 'MT-44', 129.00, 'Tripé extensível para celular e câmeras leves, 150cm com clip 2 em 1 e cabeça esférica 360°.', 'Acessórios'),
('Câmera Inteligente Intelbras', 'Intelbras', 'iM3 C', 258.00, 'Câmera inteligente interna Wi-Fi Full HD, compatível com Alexa, visão noturna e áudio bidirecional.', 'Segurança'),
('Kit Softbox LED', 'SouFoto', 'Softbox', 270.00, 'Kit de luz contínua com 2 softboxes, 4 lâmpadas LED e tripés de 2m para estúdio de foto e vídeo.', 'Iluminação'),
('VILTROX 35mm F1.7', 'Viltrox', '35mm F1.7', 1759.00, 'Lente de foco automático E-Mount APS-C para câmeras Sony, STM, ideal para retratos e pouca luz.', 'Lentes'),
('Camera Canon R50(BK)18-45STM KIT', 'Canon', 'R50', 5008.00, 'Câmera Canon R50 com lente do kit 18-45mm STM. Ideal para vlogging e criação de conteúdo.', 'Câmeras Mirrorless');

-- Seed: product images
INSERT INTO imagem_produto (id_produto, url_imagem, ordem)
SELECT id_produto, 'assets/camera sony.png', 1 FROM produto WHERE nome = 'Sony Câmera Mirrorless Alpha A6400';

INSERT INTO imagem_produto (id_produto, url_imagem, ordem)
SELECT id_produto, 'assets/gopro.png', 1 FROM produto WHERE nome = 'GoPro HERO13 Black';

INSERT INTO imagem_produto (id_produto, url_imagem, ordem)
SELECT id_produto, 'assets/lente canon.png', 1 FROM produto WHERE nome = 'Canon Lente RF-S18-45 mm';

INSERT INTO imagem_produto (id_produto, url_imagem, ordem)
SELECT id_produto, 'assets/tripe.png', 1 FROM produto WHERE nome = 'ULANZI MT-44 Tripé';

INSERT INTO imagem_produto (id_produto, url_imagem, ordem)
SELECT id_produto, 'assets/camera intel.png', 1 FROM produto WHERE nome = 'Câmera Inteligente Intelbras';

INSERT INTO imagem_produto (id_produto, url_imagem, ordem)
SELECT id_produto, 'assets/luz.png', 1 FROM produto WHERE nome = 'Kit Softbox LED';

INSERT INTO imagem_produto (id_produto, url_imagem, ordem)
SELECT id_produto, 'assets/lente viltrox.png', 1 FROM produto WHERE nome = 'VILTROX 35mm F1.7';

INSERT INTO imagem_produto (id_produto, url_imagem, ordem)
SELECT id_produto, 'assets/camerar canon produto.png', 1 FROM produto WHERE nome = 'Camera Canon R50(BK)18-45STM KIT';

-- Seed: stock for all products
INSERT INTO estoque (id_produto, quantidade_atual, status_estoque)
SELECT id_produto, 100, 'disponivel' FROM produto;
