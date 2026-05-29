import type { Config } from "@netlify/functions";
import { db } from "../../db/index.js";
import { cliente } from "../../db/schema.js";

export default async (req: Request) => {
  if (req.method !== "POST") {
    return new Response("Method not allowed", { status: 405 });
  }

  const { nome, cpf, email, senha } = await req.json();

  if (!senha || senha.length < 8) {
    return Response.json(
      { success: false, message: "A senha deve ter no mínimo 8 caracteres." },
      { status: 400 }
    );
  }

  try {
    await db.insert(cliente).values({
      nome,
      cpf_cnpj: cpf,
      email,
      senha,
      data_cadastro: new Date(),
    });

    return Response.json({ success: true, message: "Cadastro realizado com sucesso!" });
  } catch (err: any) {
    if (err.code === "23505" || err.message?.includes("unique")) {
      return Response.json(
        { success: false, message: "CPF ou E-mail já cadastrados." },
        { status: 400 }
      );
    }
    return Response.json(
      { success: false, message: "Erro ao cadastrar: " + err.message },
      { status: 500 }
    );
  }
};

export const config: Config = {
  path: "/api/cadastro",
};
