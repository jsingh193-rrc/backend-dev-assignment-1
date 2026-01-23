import { Router, Request, Response } from "express";

const healthRouter: Router = Router();

healthRouter.get("/api/v1/health", (req: Request, res: Response): void => {
    res.status(200).json({
        status: "OK",
        uptime: process.uptime(),
        timestamp: new Date().toISOString(),
        version: "1.0.0",
    });
});

export default healthRouter;
