"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.TradeModel = void 0;
const mongoose = require("mongoose");
exports.TradeModel = new mongoose.Schema({
    symbol: { type: String, required: true },
    price: { type: Number, required: true },
    quantity: { type: Number, required: true },
    timestamp: { type: Date, default: Date.now },
    tradeId: { type: String, unique: true },
    isBuyerMaker: { type: Boolean },
});
