"use strict";
/*
 *  @metarpc/nodectrader: Node.js & TypeScript SDK for the MetaRPC cTrader API
 *
 *  Three layers, use any of them:
 *      CTraderAccount   one method per API call
 *      CTraderService   symbol names and plain values
 *      CTraderSugar     one-line trading
 */
var __createBinding = (this && this.__createBinding) || (Object.create ? (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    var desc = Object.getOwnPropertyDescriptor(m, k);
    if (!desc || ("get" in desc ? !m.__esModule : desc.writable || desc.configurable)) {
      desc = { enumerable: true, get: function() { return m[k]; } };
    }
    Object.defineProperty(o, k2, desc);
}) : (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    o[k2] = m[k];
}));
var __exportStar = (this && this.__exportStar) || function(m, exports) {
    for (var p in m) if (p !== "default" && !Object.prototype.hasOwnProperty.call(exports, p)) __createBinding(exports, m, p);
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.decode = exports.encode = exports.pb = void 0;
__exportStar(require("./CTraderAccount"), exports);
__exportStar(require("./CTraderService"), exports);
__exportStar(require("./CTraderSugar"), exports);
__exportStar(require("./errors"), exports);
__exportStar(require("./messages"), exports);
var codec_1 = require("./codec");
Object.defineProperty(exports, "pb", { enumerable: true, get: function () { return codec_1.pb; } });
Object.defineProperty(exports, "encode", { enumerable: true, get: function () { return codec_1.encode; } });
Object.defineProperty(exports, "decode", { enumerable: true, get: function () { return codec_1.decode; } });
