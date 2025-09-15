import { AxiosInstance } from "axios";
import { ApiResponseTrade } from "../models/Trade";

// packages/api/services/binanceService.js
const axios = require("axios");

export class BinanceApiService {
  private api: AxiosInstance;
  private binanceBaseUrl = "https://api.binance.com/api/v3";

  constructor() {
    this.api = axios.create({
      baseURL: this.binanceBaseUrl,
    });
  }

  public async getRecentTrades(
    symbol: string,
    limit: number = 100
  ): Promise<ApiResponseTrade[] | undefined> {
    try {
      const response = await this.api.get("/trades", {
        params: { symbol, limit },
      });
      return response.data;
    } catch (error) {
      if (error instanceof Error) {
        console.error(
          `Error from Binance API to ${symbol} request:[Error: ${error.name}; ErrMessage${error.message}]`,
          error.message
        );
        throw new Error("Error from Binance API");
      }
    }
  }
}
