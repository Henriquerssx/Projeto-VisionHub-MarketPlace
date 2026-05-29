import type { Config, Context } from "@netlify/functions";
import { db } from "../../db/index.js";
import { produto as produtoTable, imagem_produto, estoque } from "../../db/schema.js";
import { eq, sql } from "drizzle-orm";

export default async (req: Request, context: Context) => {
  const id = context.params?.id;

  if (id) {
    const produtoId = parseInt(id);
    if (isNaN(produtoId)) {
      return Response.json({ message: "ID inválido." }, { status: 400 });
    }

    const [prod] = await db
      .select()
      .from(produtoTable)
      .where(eq(produtoTable.id_produto, produtoId));

    if (!prod) {
      return Response.json({ message: "Produto não encontrado." }, { status: 404 });
    }

    const [stockData] = await db
      .select()
      .from(estoque)
      .where(eq(estoque.id_produto, produtoId));

    const images = await db
      .select({ url_imagem: imagem_produto.url_imagem })
      .from(imagem_produto)
      .where(eq(imagem_produto.id_produto, produtoId));

    return Response.json({
      ...prod,
      preco: parseFloat(prod.preco ?? "0"),
      quantidade_atual: stockData?.quantidade_atual ?? 0,
      imagens: images.length > 0 ? images.map((img) => img.url_imagem) : null,
    });
  }

  const produtos = await db
    .select({
      id_produto: produtoTable.id_produto,
      nome: produtoTable.nome,
      marca: produtoTable.marca,
      preco: produtoTable.preco,
      imagem_principal: sql<string | null>`(
        SELECT ip.url_imagem
        FROM imagem_produto ip
        WHERE ip.id_produto = ${produtoTable.id_produto}
        ORDER BY ip.ordem
        LIMIT 1
      )`,
    })
    .from(produtoTable);

  return Response.json(
    produtos.map((p) => ({ ...p, preco: parseFloat(p.preco ?? "0") }))
  );
};

export const config: Config = {
  path: ["/api/produtos", "/api/produtos/:id"],
};
