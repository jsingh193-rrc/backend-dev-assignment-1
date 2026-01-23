import { Router, Request, Response } from "express";
import { calculatePortfolioPerformance } from "../portfolio/portfolioPerformance";

const portfolioRouter: Router = Router();

portfolioRouter.get("/api/v1/portfolio/performance", (req: Request, res: Response) => {
  const { initialInvestment, currentValue } = req.query;
  const initial = Number(initialInvestment);
  const current = Number(currentValue);

  const result = calculatePortfolioPerformance(initial, current);
  res.json(result);
});

export default portfolioRouter;
