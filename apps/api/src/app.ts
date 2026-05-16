import compression from "compression";
import cors from "cors";
import express from "express";
import helmet from "helmet";
import morgan from "morgan";
import { env } from "./config/env.js";
import { errorHandler } from "./middleware/error.js";
import { apiLimiter } from "./middleware/security.js";
import { router } from "./routes/index.js";

export function createApp() {
  const app = express();

  app.set("trust proxy", 1);
  app.use(helmet());
  app.use(cors({ origin: env.WEB_APP_URL, credentials: true }));
  app.use(compression());
  app.use(morgan("tiny"));
  app.use(apiLimiter);
  app.use(
    express.json({
      limit: "1mb",
      verify: (req, _res, buffer) => {
        (req as express.Request).rawBody = Buffer.from(buffer);
      }
    })
  );
  app.use("/api", router);
  app.use(errorHandler);

  return app;
}
