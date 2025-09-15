import TradeModel, { ITrade } from "../database/TradeModel";
import { ApiResponseTrade, TradeAnalysis } from "../models/Trade";

export class DBService {
  public async saveTrades(trades: ApiResponseTrade[]): Promise<void> {
    try {
      for (const trade of trades) {
        await TradeModel.findOneAndUpdate(
          {
            tradeId: trade.id,
          },
          {
            symbol: trade.symbol,
            price: parseFloat(trade.price),
            quantity: parseFloat(trade.qty),
            timestamp: new Date(trade.time),
            tradeId: trade.id,
            isBuyerMarker: trade.isBuyerMaker,
          },
          { upsert: true }
        );
      }
      console.log(`[DBService]#saveTrades saved ${trades.length} new trades.`);
    } catch (err: unknown) {
      if (err instanceof Error) {
        console.error(`[DBService]#saveTrades DB Error: ${err.message}`);
      }

      throw new Error("[DBService]#saveTrades DB Error");
    }
  }

  public async getPerformanceAnalysis(): Promise<TradeAnalysis> {
    const trades = await TradeModel.find().sort({ timestamp: -1 }).limit(100);
    return {
      totalTrades: trades.length,
      latestPrice: trades[0]?.price,
    };
  }

  public async getLatestTrades(limit: number): Promise<ITrade[]> {
    return TradeModel.find().sort({ timestamp: -1 }).limit(limit);
  }
}
