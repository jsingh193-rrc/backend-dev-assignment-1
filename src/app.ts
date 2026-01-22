import express, { Application, Request, Response } from "express";
import healthRouter from "./routes/health";

const app: Application = express();

app.use(express.json());

app.get("/", (req: Request, res: Response): void => {
    res.status(200).json({ message: "Hello World" });
});

app.use("/api/v1/health", healthRouter);

app.get("/api/v1/portfolio/performance", (req, res) => {
    
});

export default app;