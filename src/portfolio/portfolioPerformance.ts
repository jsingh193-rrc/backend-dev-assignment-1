export interface PortfolioPerformanceResult {
    initialInvestment: number;
    currentValue: number;
    profitOrLoss: number;
    percentageChange: number;
    performanceSummary: string;
}

export function calculatePortfolioPerformance( initialInvestment: number, currentValue: number): PortfolioPerformanceResult {
    const profitOrLoss: number = currentValue - initialInvestment;
    const percentageChange: number = (profitOrLoss / initialInvestment) * 100;

    const performanceSummary: string = (
        (() => {
            switch (true) {
                case percentageChange === 0:
                    return "No change. your portfolio is holding steady.";
                case percentageChange >= 30:
                    return "Exellant performance! Your investments are doing great";
                case percentageChange >= 10:
                    return "Solid gain. Keep monitoring your investments.";
                case percentageChange >= 0.001:
                    return "Modest gain. Your portfolio is growing slowly";
                case percentageChange <= -10:
                    return "Significang loss. Review your portfolio strategy";
                default:
                    return "Minor loss, stay calm and review your options.";
            }
        })()
    );

    return {
        initialInvestment,
        currentValue,
        profitOrLoss,
        percentageChange,
        performanceSummary,
    };
}