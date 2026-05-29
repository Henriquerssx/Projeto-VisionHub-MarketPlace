CREATE TABLE "avaliacao_produto" (
	"id_avaliacao" serial PRIMARY KEY,
	"nota" bigint,
	"comentario" text,
	"data_avaliacao" timestamp,
	"id_cliente" bigint,
	"id_produto" bigint
);
--> statement-breakpoint
CREATE TABLE "cliente" (
	"id_cliente" serial PRIMARY KEY,
	"nome" varchar(100),
	"senha" varchar(100),
	"email" varchar(100) UNIQUE,
	"telefone" varchar(20),
	"cpf_cnpj" varchar(18) UNIQUE,
	"data_cadastro" timestamp,
	"tipo_usuario" varchar(20) DEFAULT 'cliente'
);
--> statement-breakpoint
CREATE TABLE "detalhe_cartao" (
	"id_detalhe_cartao" serial PRIMARY KEY,
	"nome_titular" varchar(100),
	"ultimos_digitos" varchar(4),
	"validade_mes" varchar(2),
	"validade_ano" varchar(4),
	"bandeira" varchar(50),
	"tipo_cartao" varchar(20),
	"id_pagamento" bigint
);
--> statement-breakpoint
CREATE TABLE "endereco" (
	"id_endereco" serial PRIMARY KEY,
	"cep" varchar(10),
	"rua" varchar(255),
	"numero" varchar(20),
	"complemento" varchar(100),
	"bairro" varchar(100),
	"cidade" varchar(100),
	"estado" varchar(2),
	"id_cliente" bigint
);
--> statement-breakpoint
CREATE TABLE "estoque" (
	"id_estoque" serial PRIMARY KEY,
	"quantidade_atual" bigint,
	"quantidade_minima" bigint,
	"quantidade_reservada" bigint,
	"data_atualizacao" timestamp,
	"status_estoque" varchar(50),
	"id_produto" bigint UNIQUE
);
--> statement-breakpoint
CREATE TABLE "imagem_produto" (
	"id_imagem_produto" serial PRIMARY KEY,
	"url_imagem" varchar(255),
	"ordem" bigint,
	"id_produto" bigint
);
--> statement-breakpoint
CREATE TABLE "item_pedido" (
	"id_item_pedido" serial PRIMARY KEY,
	"quantidade" bigint,
	"preco_unitario" numeric(10,2),
	"id_pedido" bigint,
	"id_produto" bigint
);
--> statement-breakpoint
CREATE TABLE "pagamento" (
	"id_pagamento" serial PRIMARY KEY,
	"metodo_pagamento" varchar(50),
	"status_pagamento" varchar(50),
	"valor_total" numeric(10,2),
	"data_pagamento" timestamp,
	"id_pedido" bigint UNIQUE
);
--> statement-breakpoint
CREATE TABLE "pedido" (
	"id_pedido" serial PRIMARY KEY,
	"data_pedido" timestamp,
	"valor_total" numeric(10,2),
	"status" varchar(50),
	"id_cliente" bigint,
	"id_endereco" bigint
);
--> statement-breakpoint
CREATE TABLE "produto" (
	"id_produto" serial PRIMARY KEY,
	"nome" varchar(255),
	"marca" varchar(100),
	"modelo" varchar(100),
	"categoria" varchar(100),
	"descricao" text,
	"preco" numeric(10,2)
);
--> statement-breakpoint
ALTER TABLE "avaliacao_produto" ADD CONSTRAINT "avaliacao_produto_id_cliente_cliente_id_cliente_fkey" FOREIGN KEY ("id_cliente") REFERENCES "cliente"("id_cliente");--> statement-breakpoint
ALTER TABLE "avaliacao_produto" ADD CONSTRAINT "avaliacao_produto_id_produto_produto_id_produto_fkey" FOREIGN KEY ("id_produto") REFERENCES "produto"("id_produto");--> statement-breakpoint
ALTER TABLE "detalhe_cartao" ADD CONSTRAINT "detalhe_cartao_id_pagamento_pagamento_id_pagamento_fkey" FOREIGN KEY ("id_pagamento") REFERENCES "pagamento"("id_pagamento");--> statement-breakpoint
ALTER TABLE "endereco" ADD CONSTRAINT "endereco_id_cliente_cliente_id_cliente_fkey" FOREIGN KEY ("id_cliente") REFERENCES "cliente"("id_cliente");--> statement-breakpoint
ALTER TABLE "estoque" ADD CONSTRAINT "estoque_id_produto_produto_id_produto_fkey" FOREIGN KEY ("id_produto") REFERENCES "produto"("id_produto");--> statement-breakpoint
ALTER TABLE "imagem_produto" ADD CONSTRAINT "imagem_produto_id_produto_produto_id_produto_fkey" FOREIGN KEY ("id_produto") REFERENCES "produto"("id_produto");--> statement-breakpoint
ALTER TABLE "item_pedido" ADD CONSTRAINT "item_pedido_id_pedido_pedido_id_pedido_fkey" FOREIGN KEY ("id_pedido") REFERENCES "pedido"("id_pedido");--> statement-breakpoint
ALTER TABLE "item_pedido" ADD CONSTRAINT "item_pedido_id_produto_produto_id_produto_fkey" FOREIGN KEY ("id_produto") REFERENCES "produto"("id_produto");--> statement-breakpoint
ALTER TABLE "pagamento" ADD CONSTRAINT "pagamento_id_pedido_pedido_id_pedido_fkey" FOREIGN KEY ("id_pedido") REFERENCES "pedido"("id_pedido");--> statement-breakpoint
ALTER TABLE "pedido" ADD CONSTRAINT "pedido_id_cliente_cliente_id_cliente_fkey" FOREIGN KEY ("id_cliente") REFERENCES "cliente"("id_cliente");--> statement-breakpoint
ALTER TABLE "pedido" ADD CONSTRAINT "pedido_id_endereco_endereco_id_endereco_fkey" FOREIGN KEY ("id_endereco") REFERENCES "endereco"("id_endereco");