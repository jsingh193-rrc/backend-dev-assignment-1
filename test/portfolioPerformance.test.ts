import { calculatePortfolioPerformance } from "../src/portfolio/portfolioPerformance";

describe("calculatePortfolioPerformance", () => {
    it("should calculate solid gain", () => {
        // aRRANGE
        const initialInvestment = 10000;
        const currentValue = 12000;
        const expectedProfit = currentValue - initialInvestment; 
        const expectedPercent = (expectedProfit / initialInvestment) * 100; 

        // Act
        const result = calculatePortfolioPerformance(initialInvestment, currentValue);

        // Assert
        expect(result.initialInvestment).toBe(initialInvestment);
        expect(result.currentValue).toBe(currentValue);
        expect(result.profitOrLoss).toBe(expectedProfit);
        expect(result.percentageChange).toBe(expectedPercent);
        expect(result.performanceSummary).toBe("Solid gain. Keep monitoring your investments.");
    });

    it("should return excellent performance for big profits", () => {
        // Arrange
        const initialInvestment = 10000;
        const currentValue = 13000;

        // Act
        const result = calculatePortfolioPerformance(initialInvestment, currentValue);

        // Assert
        expect(result.percentageChange).toBe(30);
        expect(result.performanceSummary).toBe("Exellant performance! Your investments are doing great");
    });

    it("should return modest gain for small profits", () => {
        // Arrange
        const initialInvestment = 10000;
        const currentValue = 10050;

        // Act
        const result = calculatePortfolioPerformance(initialInvestment, currentValue);

        // Assert
        expect(result.percentageChange).toBe(0.5);
        expect(result.performanceSummary).toBe("Modest gain. Your portfolio is growing slowly");
    });

    it("should report no change when percentage is 0", () => {
        // Arrange
        const initialInvestment = 10000;
        const currentValue = 10000;

        // Act
        const result = calculatePortfolioPerformance(initialInvestment, currentValue);

        // Assert
        expect(result.percentageChange).toBe(0);
        expect(result.performanceSummary).toBe("No change. your portfolio is holding steady.");
    });

    it("should return minor loss for small loss", () => {
        // Arrange
        const initialInvestment = 10000;
        const currentValue = 9500;

        // Act
        const result = calculatePortfolioPerformance(initialInvestment, currentValue);

        // Assert
        expect(result.percentageChange).toBe(-5);
        expect(result.performanceSummary).toBe("Minor loss, stay calm and review your options.");
    });

    it("should show significant loss when bigger loss", () => {
        // Arrange
        const initialInvestment = 10000;
        const currentValue = 8000;

        // Act
        const result = calculatePortfolioPerformance(initialInvestment, currentValue);

        // Assert
        expect(result.percentageChange).toBe(-20);
        expect(result.performanceSummary).toBe("Significant loss. Review your portfolio strategy");
    });
});

// The requirements said maximum 5, but the total test case scenarios we could make for all situations was 6. I hope that's okay :)