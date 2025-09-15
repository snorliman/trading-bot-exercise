import "dotenv/config";
import express from "express";
import cors from "cors";
import mongoose from "mongoose";
import { BinanceApiService } from "./services/binanceApiService";
import { DBService } from "./services/dbService";
import { TradingBot } from "./core/bot";
import { TradeController } from "./core/controllers/trade.controller";

class AppServer {
  public app: express.Application;
  private readonly MONGO_URI: string =
    process.env.MONGO_URI || "mongodb://localhost:270017/trading_bot";
  private readonly SYMBOL: string = "BTCUSDT";
  private readonly BOT_INTERVAL: number = 5000;

  private binanceService: BinanceApiService;
  private databaseService: DBService;
  private tradeController: TradeController;
  constructor() {
    this.app = express();
    this.connectToDatabase();

    this.binanceService = new BinanceApiService();
    this.databaseService = new DBService();

    this.initializeTradingBot();
    this.app.use(cors({ origin: "http://localhost:5173" }));
    //{ origin: "http://localhost:5173" }
    this.tradeController = new TradeController(
      this.databaseService,
      this.binanceService
    );
    this.initializeControllers();
  }

  private initializeControllers(): void {
    this.app.get("/api/trades", (req, res) =>
      this.tradeController.getRecentTrades(req, res)
    );
    this.app.get("/api/performance", (req, res) =>
      this.tradeController.getPerformance(req, res)
    );
  }

  private async connectToDatabase(): Promise<void> {
    try {
      await mongoose.connect(this.MONGO_URI);
      console.log("[AppServer]#connectToDatabase: DB connected");
    } catch (error) {
      console.error("[AppServer]#connectToDatabase: DB Error:", error);
      process.exit(1);
    }
  }

  private initializeTradingBot(): void {
    const tradingBot = new TradingBot(
      this.SYMBOL,
      this.binanceService,
      this.databaseService
    );

    tradingBot.start(this.BOT_INTERVAL);
  }

  public listen(): void {
    const PORT = process.env.PORT || 3000;
    this.app.listen(PORT, () => {
      console.log(`[AppServer]#listen: Server is listening on port: ${PORT}`);
    });
  }
}

const app = new AppServer();
app.listen();
