import express, { Express, type Request, type Response } from "express";
import helmet from "helmet";
import cors from "cors";
import { env } from "./config/config.service.js";
import { corsOptions } from "./Utils/cors/cors.js";
import rateLimit, { type RateLimitRequestHandler } from "express-rate-limit";
import {
  globalErrorHandler,
  NotFoundException,
} from "./Utils/response/error.response.js";
import { authcontroller } from "./Modules/index.js";
import connectDB from "./DB/connection.js";
import { UserModel, type HUserDocument } from "./DB/Models/user.model.js";

// rate limit
const limiter: RateLimitRequestHandler = rateLimit({
  windowMs: 15 * 60 * 1000, //15m,
  limit: 50,
  message: {
    status: 129,
    message: "Too many requests , please try again later",
  },
  standardHeaders: "draft-8",
  legacyHeaders: false,
});

export const bootstrap = async (): Promise<void> => {
  const app: Express = express();

  app.use(helmet(), limiter, cors(corsOptions));
  app.use(express.json());
  await connectDB();
  app.get("/", (req: Request, res: Response) => {
    return res
      .status(200)
      .json({ message: `welcome to ${env.APPLICATION_NAME} app` });
  });
  app.use("/api/v1/auth", authcontroller);
  const user: HUserDocument = await new UserModel({
    userName:"narllleman abdallah",
    email:"ndlsdmsl@g.com",
    password:"12354568745"
  });
  user.save()
  app.use((req: Request, res: Response) => {
    throw new NotFoundException("Route NotFound");
  });
  app.use(globalErrorHandler);

  app.listen(env.PORT, () => {
    console.log(`server is running on http://127.0.0.1:${env.PORT}`);
  });
};
