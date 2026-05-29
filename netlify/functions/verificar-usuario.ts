import type { Config } from "@netlify/functions";
import { db } from "../../db/index.js";
import { cliente } from "../../db/schema.js";
import { eq, or } from "drizzle-orm";

export default async (req: Request) => {
  if (req.method !== "POST") {
    return new Response("Method not allowed", { status: 405 });
  }

  const { identificador } = await req.json();

  const [user] = await db
    .select()
    .from(cliente)
    .where(
      or(eq(cliente.email, identificador), eq(cliente.cpf_cnpj, identificador))
    );

  if (user) {
    return Response.json({ success: true, usuarioId: user.id_cliente });
  }

  return Response.json({ success: false, message: "Usuário não encontrado." });
};

export const config: Config = {
  path: "/api/verificar-usuario",
};
