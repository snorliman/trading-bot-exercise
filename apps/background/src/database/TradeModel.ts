import mongoose, { Schema, Document } from "mongoose";

export interface ITrade extends Document {
  symbol: string;
  price: number;
  quantity: number;
  timestamp: Date;
  tradeId: number;
  isBuyerMaker: boolean;
}

const tradeSchema: Schema = new mongoose.Schema({
  symbol: { type: String, required: true },
  price: { type: Number, required: true },
  quantity: { type: Number, required: true },
  timestamp: { type: Date, default: Date.now },
  tradeId: { type: Number, required: true, unique: true },
  isBuyerMaker: { type: Boolean },
});

export default mongoose.model<ITrade>("Trade", tradeSchema);
