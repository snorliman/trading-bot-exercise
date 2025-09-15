"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.TradeController = void 0;
class TradeController {
    constructor(databaseService, binanceService) {
        this.dbService = databaseService;
        this.binanceApiService = binanceService;
    }
    async getRecentTrades(req, res) {
        try {
            const trades = await this.dbService.getLatestTrades(100);
            res.json(trades);
        }
        catch (error) {
            if (error instanceof Error) {
                res.status(500).json({
                    message: "[TradeController]#getRecentTrades Query Trades Error",
                    error: error.message,
                });
            }
        }
    }
    async getPerformance(req, res) {
        try {
            const analysis = await this.dbService.getPerformanceAnalysis();
            res.json(analysis);
        }
        catch (error) {
            if (error instanceof Error) {
                res.status(500).json({
                    message: "[TradeController]#getPerformance Query Performance Error",
                    error: error.message,
                });
            }
        }
    }
}
exports.TradeController = TradeController;
