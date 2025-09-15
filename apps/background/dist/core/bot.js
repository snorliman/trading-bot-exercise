"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.TradingBot = void 0;
class TradingBot {
    constructor(symbol, binanceApiService, dbService) {
        this.lastPrice = null;
        this.symbol = symbol;
        this.binanceApiService = binanceApiService;
        this.dbService = dbService;
    }
    async runStrategy() {
        try {
            const trades = await this.binanceApiService.getRecentTrades(this.symbol);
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
            const priceChangePercent = ((currentPrice - this.lastPrice) / this.lastPrice) * 100;
            if (priceChangePercent <= -0.5) {
                console.log(`[TradingBot]#runStrategy: BUY Signal: price is lower by ${priceChangePercent.toFixed(2)}% for ${this.symbol}.`);
            }
            else if (priceChangePercent >= 1.0) {
                console.log(`[TradingBot]#runStrategy: SELL Signal: price is higher by ${priceChangePercent.toFixed(2)}% for ${this.symbol}.`);
            }
            else {
                console.log(`[TradingBot]#runStrategy: price for ${this.symbol} is constant at ${currentPrice}`);
            }
            this.lastPrice = currentPrice;
        }
        catch (error) {
            console.error("[TradingBot]#runStrategy: BOT Error:", error);
        }
    }
    start(intervalMs) {
        console.log(`[TradingBot]#runStrategy: bot track start for symbol ${this.symbol}.`);
        setInterval(() => this.runStrategy(), intervalMs);
    }
}
exports.TradingBot = TradingBot;
