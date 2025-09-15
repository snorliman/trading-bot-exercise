"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
require("dotenv/config");
const express_1 = __importDefault(require("express"));
const express_2 = __importDefault(require("express"));
const mongoose_1 = __importDefault(require("mongoose"));
const binanceApiService_1 = require("./services/binanceApiService");
const dbService_1 = require("./services/dbService");
const bot_1 = require("./core/bot");
const trade_controller_1 = require("./core/controllers/trade.controller");
class AppServer {
    constructor() {
        this.MONGO_URI = process.env.MONGO_URI || "mongodb://localhost:270017/trading_bot";
        this.SYMBOL = "BTCUSDT";
        this.BOT_INTERVAL = 5000;
        this.app = (0, express_1.default)();
        this.connectToDatabase();
        this.binanceService = new binanceApiService_1.BinanceApiService();
        this.databaseService = new dbService_1.DBService();
        this.initializeTradingBot();
        this.app.use((0, express_2.default)());
        //{ origin: "http://localhost:5173" }
        this.tradeController = new trade_controller_1.TradeController(this.databaseService, this.binanceService);
        this.initializeControllers();
    }
    initializeControllers() {
        this.app.get("/api/trades", (req, res) => this.tradeController.getRecentTrades(req, res));
        this.app.get("/api/performance", (req, res) => this.tradeController.getPerformance(req, res));
    }
    async connectToDatabase() {
        try {
            await mongoose_1.default.connect(this.MONGO_URI);
            console.log("[AppServer]#connectToDatabase: DB connected");
        }
        catch (error) {
            console.error("[AppServer]#connectToDatabase: DB Error:", error);
            process.exit(1);
        }
    }
    initializeTradingBot() {
        const tradingBot = new bot_1.TradingBot(this.SYMBOL, this.binanceService, this.databaseService);
        tradingBot.start(this.BOT_INTERVAL);
    }
    listen() {
        const PORT = process.env.PORT || 3000;
        this.app.listen(PORT, () => {
            console.log(`[AppServer]#listen: Server is listening on port: ${PORT}`);
        });
    }
}
const app = new AppServer();
app.listen();
