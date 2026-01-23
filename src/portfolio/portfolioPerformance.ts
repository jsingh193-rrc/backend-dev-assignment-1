export interface PortfolioPerformanceResult {
    initialInvestment: number;
    currentValue: number;
    profitOrLoss: number;
    percentageChange: number;
    performanceSummary: string;
    performanceRating: number;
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
                    return "Significant loss. Review your portfolio strategy";
                default:
                    return "Minor loss, stay calm and review your options.";
            }
        })()
    );
    const performanceRating: number = (
        (() =>{
            switch (true) {
                case percentageChange >= 30:
                    return 5;
                case percentageChange >= 10:
                    return 4;
                case percentageChange >= 0:
                    return 3;
                case percentageChange >= -10:
                    return 2;
                default:
                    return 1;
            }
        })()
    )

    return {
        initialInvestment,
        currentValue,
        profitOrLoss,
        percentageChange,
        performanceSummary,
        performanceRating,
    };
}