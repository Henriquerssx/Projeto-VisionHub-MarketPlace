import type { Config } from "@netlify/functions";
import { db } from "../../db/index.js";
import { cliente } from "../../db/schema.js";
import { and, eq } from "drizzle-orm";

export default async (req: Request) => {
  if (req.method !== "POST") {
    return new Response("Method not allowed", { status: 405 });
  }

  const { email, senha } = await req.json();

  const [user] = await db
    .select()
    .from(cliente)
    .where(and(eq(cliente.email, email), eq(cliente.senha, senha)));

  if (user) {
    return Response.json({
      success: true,
      message: "Login realizado!",
      usuario: {
        id_cliente: user.id_cliente,
        nome: user.nome,
        email: user.email,
      },
    });
  }

  return Response.json(
    { success: false, message: "E-mail ou senha incorretos!" },
    { status: 401 }
  );
};

export const config: Config = {
  path: "/api/login",
};
