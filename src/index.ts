/*
 *  @metarpc/nodectrader: Node.js & TypeScript SDK for the MetaRPC cTrader API
 *
 *  Three layers, use any of them:
 *      CTraderAccount   one method per API call
 *      CTraderService   symbol names and plain values
 *      CTraderSugar     one-line trading
 */

export * from './CTraderAccount';
export * from './CTraderService';
export * from './CTraderSugar';
export { ApiException, TradeOutcomeUnknownError, commandToPlain } from './errors';
export type { CloseResult } from './errors';
export { EventStream } from './stream';
export type { StreamName, StreamReconnect } from './stream';
export * from './messages';
export { pb, encode, decode } from './codec';
