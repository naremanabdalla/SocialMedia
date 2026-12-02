import type { ZodType } from "zod";
import { Request, Response, NextFunction } from "express";
import { BadRequsetException } from "../Utils/response/error.response.js";

type keyRequestType = keyof Request; //body | params |query | headers | file |files
type schemaType = Partial<Record<keyRequestType, ZodType>>;

export const validation = (schema: schemaType) => {
  return (req: Request, res: Response, next: NextFunction) => {
    const validationErrors: Array<{
      key: keyRequestType;
      issues: Array<{ message: string; path: (string | number | symbol)[] }>;
    }> = [];

    for (const key of Object.keys(schema) as keyRequestType[]) {
      const keySchema = schema[key];
      if (!keySchema) continue;

      const validationResults = keySchema.safeParse(req[key]);
      if (!validationResults.success) {
        validationErrors.push({
          key,
          issues: validationResults.error.issues.map((issue) => ({
            message: issue.message,
            path: issue.path,
          })),
        });
      }
      continue;
    }
    if (validationErrors.length > 0) {
      throw new BadRequsetException("validation Error", {
        cause: validationErrors,
      });
    }
    next();
  };
};
