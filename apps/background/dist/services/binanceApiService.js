"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.BinanceApiService = void 0;
// packages/api/services/binanceService.js
const axios = require("axios");
class BinanceApiService {
    constructor() {
        this.binanceBaseUrl = "https://api.binance.com/api/v3";
        this.api = axios.create({
            baseURL: this.binanceBaseUrl,
        });
    }
    async getRecentTrades(symbol, limit = 100) {
        try {
            const response = await this.api.get("/trades", {
                params: { symbol, limit },
            });
            return response.data;
        }
        catch (error) {
            if (error instanceof Error) {
                console.error(`Error from Binance API to ${symbol} request:[Error: ${error.name}; ErrMessage${error.message}]`, error.message);
                throw new Error("Error from Binance API");
            }
        }
    }
}
exports.BinanceApiService = BinanceApiService;
