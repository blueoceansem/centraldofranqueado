import { createServerFn } from "@tanstack/react-start";
import { z } from "zod";

const demoSchema = z.object({
  nome: z.string().trim().min(1),
  email: z.string().trim().email(),
  whatsapp: z.string().trim().min(1),
  rede: z.string().trim().min(1),
  cargo: z.enum(["Sócio/Fundador", "Diretor", "Gerente", "Outro"]),
  unidades: z.enum(["Até 9", "10-49", "50-149", "150+"]),
  comunicacao: z.string().trim().min(1),
  utm_source: z.string(),
  utm_medium: z.string(),
  utm_campaign: z.string(),
  utm_content: z.string(),
  utm_term: z.string(),
});

export const submitDemo = createServerFn({ method: "POST" })
  .inputValidator(demoSchema)
  .handler(async ({ data }) => {
    const response = await fetch("https://hook.us1.make.com/chws7gj7z25m3vfap7m1j5niigaf18hp", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(data),
      signal: AbortSignal.timeout(10000),
    });
    if (!response.ok) throw new Error("Falha no envio ao Make");
    return { ok: true };
  });
