import { Request, Response } from "express";
import { DBService } from "../../services/dbService";
import { BinanceApiService } from "../../services/binanceApiService";

export class TradeController {
  private dbService: DBService;
  private binanceApiService: BinanceApiService;

  constructor(databaseService: DBService, binanceService: BinanceApiService) {
    this.dbService = databaseService;
    this.binanceApiService = binanceService;
  }

  public async getRecentTrades(req: Request, res: Response): Promise<void> {
    try {
      const trades = await this.dbService.getLatestTrades(100);
      res.json(trades);
    } catch (error) {
      if (error instanceof Error) {
        res.status(500).json({
          message: "[TradeController]#getRecentTrades Query Trades Error",
          error: error.message,
        });
      }
    }
  }

  public async getPerformance(req: Request, res: Response): Promise<void> {
    try {
      const analysis = await this.dbService.getPerformanceAnalysis();
      res.json(analysis);
    } catch (error) {
      if (error instanceof Error) {
        res.status(500).json({
          message: "[TradeController]#getPerformance Query Performance Error",
          error: error.message,
        });
      }
    }
  }
}
