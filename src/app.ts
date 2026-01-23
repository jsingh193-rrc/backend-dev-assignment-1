import express, { Request, Response } from "express";
// import { calculatePortfolioPerformance } from "./portfolio/portfolioPerformance";
import healthRouter from "./routes/health";
import portfolioRouter from "./routes/portfolio"

const app = express();

app.get("/", (req: Request, res: Response): void => {
    res.status(200).json({ message: "Hello World" });
});

// app.get("/api/v1/health", (req, res) => {
//     res.json({
//         status: "OK",
//         uptime: process.uptime(),
//         timestamp: new Date().toISOString(),
//         version: "1.0.0",
//     });
// });

// app.get("/api/v1/portfolio/performance", (req: Request, res: Response) => {
//   const { initialInvestment, currentValue } = req.query;
//   const initial = Number(initialInvestment);
//   const current = Number(currentValue);

//   const result = calculatePortfolioPerformance(initial, current);
//   res.json(result);
// });

app.get("/api/v1/health", healthRouter)
app.get("/api/v1/portfolio/performance", portfolioRouter)


export default app;