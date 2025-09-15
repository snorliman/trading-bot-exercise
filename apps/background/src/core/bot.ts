import { ApiResponseTrade } from "../models/Trade";
import { BinanceApiService } from "../services/binanceApiService";
import { DBService } from "../services/dbService";

export class TradingBot {
  private symbol: string;
  private lastPrice: number | null = null;
  private binanceApiService: BinanceApiService;
  private dbService: DBService;

  constructor(
    symbol: string,
    binanceApiService: BinanceApiService,
    dbService: DBService
  ) {
    this.symbol = symbol;
    this.binanceApiService = binanceApiService;
    this.dbService = dbService;
  }

  public async runStrategy(): Promise<void> {
    try {
      const trades: ApiResponseTrade[] | undefined =
        await this.binanceApiService.getRecentTrades(this.symbol);
      if (!trades || trades.length === 0) {
        console.log("[TradingBot]#runStrategy none trade data");
        return;
      }

      await this.dbService.saveTrades(trades);

      const currentPrice = parseFloat(trades[0].price);
      if (this.lastPrice === null) {
        this.lastPrice = currentPrice;
        return;
      }

      const priceChangePercent =
        ((currentPrice - this.lastPrice) / this.lastPrice) * 100;

      if (priceChangePercent <= -0.5) {
        console.log(
          `[TradingBot]#runStrategy: BUY Signal: price is lower by ${priceChangePercent.toFixed(
            2
          )}% for ${this.symbol}.`
        );
      } else if (priceChangePercent >= 1.0) {
        console.log(
          `[TradingBot]#runStrategy: SELL Signal: price is higher by ${priceChangePercent.toFixed(
            2
          )}% for ${this.symbol}.`
        );
      } else {
        console.log(
          `[TradingBot]#runStrategy: price for ${this.symbol} is constant at ${currentPrice}`
        );
      }
      this.lastPrice = currentPrice;
    } catch (error) {
      console.error("[TradingBot]#runStrategy: BOT Error:", error);
    }
  }

  public start(intervalMs: number): void {
    console.log(
      `[TradingBot]#runStrategy: bot track start for symbol ${this.symbol}.`
    );
    setInterval(() => this.runStrategy(), intervalMs);
  }
}
