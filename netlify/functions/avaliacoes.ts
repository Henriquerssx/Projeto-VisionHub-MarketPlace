import type { Config, Context } from "@netlify/functions";
import { db } from "../../db/index.js";
import { avaliacao_produto, cliente } from "../../db/schema.js";
import { eq, desc } from "drizzle-orm";

export default async (req: Request, context: Context) => {
  const id = parseInt(context.params.id);
  if (isNaN(id)) {
    return Response.json({ error: "ID inválido." }, { status: 400 });
  }

  const avaliacoes = await db
    .select({
      nota: avaliacao_produto.nota,
      comentario: avaliacao_produto.comentario,
      data_avaliacao: avaliacao_produto.data_avaliacao,
      nome_cliente: cliente.nome,
    })
    .from(avaliacao_produto)
    .innerJoin(cliente, eq(avaliacao_produto.id_cliente, cliente.id_cliente))
    .where(eq(avaliacao_produto.id_produto, id))
    .orderBy(desc(avaliacao_produto.data_avaliacao));

  return Response.json(avaliacoes);
};

export const config: Config = {
  path: "/api/produtos/:id/avaliacoes",
};
