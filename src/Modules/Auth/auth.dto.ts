import type z from "zod";
import type { confirmEmailSchema, loginSchema, signUpSchema } from "./auth.validation.js";

export type ISignUpDTO = z.infer<typeof signUpSchema.body>;
export type IConfirmEmailDTO = z.infer<typeof confirmEmailSchema.body>;
export type ILoginDTO = z.infer<typeof loginSchema.body>;
