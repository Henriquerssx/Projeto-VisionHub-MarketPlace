import {
  pgTable,
  serial,
  varchar,
  text,
  timestamp,
  numeric,
  bigint,
} from "drizzle-orm/pg-core";

export const cliente = pgTable("cliente", {
  id_cliente: serial("id_cliente").primaryKey(),
  nome: varchar("nome", { length: 100 }),
  senha: varchar("senha", { length: 100 }),
  email: varchar("email", { length: 100 }).unique(),
  telefone: varchar("telefone", { length: 20 }),
  cpf_cnpj: varchar("cpf_cnpj", { length: 18 }).unique(),
  data_cadastro: timestamp("data_cadastro"),
  tipo_usuario: varchar("tipo_usuario", { length: 20 }).default("cliente"),
});

export const endereco = pgTable("endereco", {
  id_endereco: serial("id_endereco").primaryKey(),
  cep: varchar("cep", { length: 10 }),
  rua: varchar("rua", { length: 255 }),
  numero: varchar("numero", { length: 20 }),
  complemento: varchar("complemento", { length: 100 }),
  bairro: varchar("bairro", { length: 100 }),
  cidade: varchar("cidade", { length: 100 }),
  estado: varchar("estado", { length: 2 }),
  id_cliente: bigint("id_cliente", { mode: "number" }).references(
    () => cliente.id_cliente
  ),
});

export const produto = pgTable("produto", {
  id_produto: serial("id_produto").primaryKey(),
  nome: varchar("nome", { length: 255 }),
  marca: varchar("marca", { length: 100 }),
  modelo: varchar("modelo", { length: 100 }),
  categoria: varchar("categoria", { length: 100 }),
  descricao: text("descricao"),
  preco: numeric("preco", { precision: 10, scale: 2 }),
});

export const imagem_produto = pgTable("imagem_produto", {
  id_imagem_produto: serial("id_imagem_produto").primaryKey(),
  url_imagem: varchar("url_imagem", { length: 255 }),
  ordem: bigint("ordem", { mode: "number" }),
  id_produto: bigint("id_produto", { mode: "number" }).references(
    () => produto.id_produto
  ),
});

export const estoque = pgTable("estoque", {
  id_estoque: serial("id_estoque").primaryKey(),
  quantidade_atual: bigint("quantidade_atual", { mode: "number" }),
  quantidade_minima: bigint("quantidade_minima", { mode: "number" }),
  quantidade_reservada: bigint("quantidade_reservada", { mode: "number" }),
  data_atualizacao: timestamp("data_atualizacao"),
  status_estoque: varchar("status_estoque", { length: 50 }),
  id_produto: bigint("id_produto", { mode: "number" })
    .unique()
    .references(() => produto.id_produto),
});

export const avaliacao_produto = pgTable("avaliacao_produto", {
  id_avaliacao: serial("id_avaliacao").primaryKey(),
  nota: bigint("nota", { mode: "number" }),
  comentario: text("comentario"),
  data_avaliacao: timestamp("data_avaliacao"),
  id_cliente: bigint("id_cliente", { mode: "number" }).references(
    () => cliente.id_cliente
  ),
  id_produto: bigint("id_produto", { mode: "number" }).references(
    () => produto.id_produto
  ),
});

export const pedido = pgTable("pedido", {
  id_pedido: serial("id_pedido").primaryKey(),
  data_pedido: timestamp("data_pedido"),
  valor_total: numeric("valor_total", { precision: 10, scale: 2 }),
  status: varchar("status", { length: 50 }),
  id_cliente: bigint("id_cliente", { mode: "number" }).references(
    () => cliente.id_cliente
  ),
  id_endereco: bigint("id_endereco", { mode: "number" }).references(
    () => endereco.id_endereco
  ),
});

export const item_pedido = pgTable("item_pedido", {
  id_item_pedido: serial("id_item_pedido").primaryKey(),
  quantidade: bigint("quantidade", { mode: "number" }),
  preco_unitario: numeric("preco_unitario", { precision: 10, scale: 2 }),
  id_pedido: bigint("id_pedido", { mode: "number" }).references(
    () => pedido.id_pedido
  ),
  id_produto: bigint("id_produto", { mode: "number" }).references(
    () => produto.id_produto
  ),
});

export const pagamento = pgTable("pagamento", {
  id_pagamento: serial("id_pagamento").primaryKey(),
  metodo_pagamento: varchar("metodo_pagamento", { length: 50 }),
  status_pagamento: varchar("status_pagamento", { length: 50 }),
  valor_total: numeric("valor_total", { precision: 10, scale: 2 }),
  data_pagamento: timestamp("data_pagamento"),
  id_pedido: bigint("id_pedido", { mode: "number" })
    .unique()
    .references(() => pedido.id_pedido),
});

export const detalhe_cartao = pgTable("detalhe_cartao", {
  id_detalhe_cartao: serial("id_detalhe_cartao").primaryKey(),
  nome_titular: varchar("nome_titular", { length: 100 }),
  ultimos_digitos: varchar("ultimos_digitos", { length: 4 }),
  validade_mes: varchar("validade_mes", { length: 2 }),
  validade_ano: varchar("validade_ano", { length: 4 }),
  bandeira: varchar("bandeira", { length: 50 }),
  tipo_cartao: varchar("tipo_cartao", { length: 20 }),
  id_pagamento: bigint("id_pagamento", { mode: "number" }).references(
    () => pagamento.id_pagamento
  ),
});
