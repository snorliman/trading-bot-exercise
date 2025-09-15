"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.DBService = void 0;
const TradeModel_1 = require("../database/TradeModel");
class DBService {
    async saveTrades(trades) {
        try {
            for (const trade of trades) {
                await TradeModel_1.TradeModel.findOneAndUpdate({
                    tradeId: trade.id,
                }, {
                    symbol: trade.symbol,
                    price: parseFloat(trade.price),
                    quantity: parseFloat(trade.qty),
                    timestamp: new Date(trade.time),
                    tradeId: trade.id,
                    isBuyerMarker: trade.isBuyerMaker,
                }, { upsert: true });
            }
            console.log(`[DBService]#saveTrades saved ${trades.length} new trades.`);
        }
        catch (err) {
            if (err instanceof Error) {
                console.error(`[DBService]#saveTrades DB Error: ${err.message}`);
            }
            throw new Error("[DBService]#saveTrades DB Error");
        }
    }
    async getPerformanceAnalysis() {
        const trades = await TradeModel_1.TradeModel.find().sort({ timestamp: -1 }).limit(100);
        return {
            totalTrades: trades.length,
            latestPrice: trades[0]?.price,
        };
    }
    async getLatestTrades(limit) {
        return TradeModel_1.TradeModel.find().sort({ timestamp: -1 }).limit(limit);
    }
}
exports.DBService = DBService;
