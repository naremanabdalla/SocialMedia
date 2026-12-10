import type z from "zod";
import type { signUpSchema } from "./auth.validation.js";

export type ISignUpDTO = z.infer<typeof signUpSchema.body>;
