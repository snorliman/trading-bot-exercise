export interface ApiResponseTrade {
  id: string;
  symbol: string;
  price: string;
  qty: string;
  time: Date;
  isBuyerMaker: boolean;
}

export interface TradeAnalysis {
  totalTrades: number;
  latestPrice: number;
}
