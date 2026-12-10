import { z } from "zod";

export const loginSchema = {
  body: z.strictObject({
    email: z.email({ error: "Invalid email address" }),
    password: z
      .string({ error: "Password must be required" })
      .min(8, { error: "Password must be at least 8 character long" })
      .max(64, { error: "Password must be at most 64 character long" }),
  }),
};
export const confirmEmailSchema = {
  body: z.strictObject({
    email: z.email(),
    otp: z.string().regex(/^\d{6}$/),
  }),
};
export const signUpSchema = {
  body: loginSchema.body
    .extend({
      username: z
        .string({ error: "UserName must be required" })
        .min(2, { error: "UserName must be at least 2 character long" })
        .max(25, { error: "UserName must be at most 25 character long" }),
      ConfirmPassword: z
        .string({ error: "ConfirmPassword must be required" })
        .min(8, { error: "ConfirmPassword must be at least 8 character long" })
        .max(64, {
          error: "ConfirmPassword must be at most 64 character long",
        }),
      role: z.enum(["USER", "ADMIN"]).default("USER"),
      gender: z.enum(["MALE", "FEMALE"]).default("FEMALE"),
    })
    .superRefine((data, ctx) => {
      if (data.password !== data.ConfirmPassword) {
        ctx.addIssue({
          code: "custom",
          path: ["ConfirmPassword"],
          message: "Password missmatch",
        });
      }
    }),
};
