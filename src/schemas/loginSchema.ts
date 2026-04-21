import { z } from "zod";

export const loginSchema = z.object({
  email: z
    .string({
      required_error: "Campo obrigatório",
    })
    .email("E-mail inválido"),
  password: z
    .string({
      required_error: "Campo obrigatório",
    })
    .min(6, "O mínimo de caracteres é de 6"),
});

export type LoginDTO = z.infer<typeof loginSchema>;
