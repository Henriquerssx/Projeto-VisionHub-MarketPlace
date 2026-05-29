import type { Config } from "@netlify/functions";
import { db } from "../../db/index.js";
import { cliente } from "../../db/schema.js";
import { eq } from "drizzle-orm";

export default async (req: Request) => {
  if (req.method !== "POST") {
    return new Response("Method not allowed", { status: 405 });
  }

  const { usuarioId, novaSenha } = await req.json();

  if (!novaSenha || novaSenha.length < 8) {
    return Response.json(
      { success: false, message: "A senha deve ter no mínimo 8 caracteres." },
      { status: 400 }
    );
  }

  await db
    .update(cliente)
    .set({ senha: novaSenha })
    .where(eq(cliente.id_cliente, usuarioId));

  return Response.json({ success: true, message: "Senha atualizada com sucesso!" });
};

export const config: Config = {
  path: "/api/redefinir-senha",
};
