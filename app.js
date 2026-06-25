import express from "express";
import cors from "cors";
import helmet from "helmet";
import morgan from "morgan";
import compression from "compression";
import dotenv from "dotenv";
import swaggerUI from "swagger-ui-express";
import cookieParser from "cookie-parser";

import { swaggerSpec } from "./config/swagger.js";
import { errorHandler, notFoundHandler } from "./middlewares/errorHandler.js";
dotenv.config();

const app = express();

app.use(cookieParser());

app.use(helmet());

app.use(cors());
app.use(morgan("dev"));
app.use(compression());

app.use(express.json());

// GLOBAL RATE LIMITER
// app.use(limiter)

app.use("/api/docs", swaggerUI.serve, swaggerUI.setup(swaggerSpec));

app.get("/health", (req, res) => {
  res.json({
    status: "ok",
    message: "Server is healthy",
  });
});

app.use(notFoundHandler)
app.use(errorHandler)

export default app;
