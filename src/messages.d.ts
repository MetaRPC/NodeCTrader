export type Side = 'buy' | 'sell';
export type OrderType = 'market' | 'limit' | 'stop';
export type Period = 'M1' | 'M5' | 'M15' | 'M30' | 'H1' | 'H4' | 'D1' | 'W1' | 'MN1';
/** `value` sets an absolute price, `clear` removes the stop loss or take profit. Leave the whole field out to keep it unchanged. */
export type ProtectionChange = {
    value: string;
} | {
    clear: true;
};
export declare const CommandState: {
    readonly COMMAND_STATE_UNSPECIFIED: "COMMAND_STATE_UNSPECIFIED";
    readonly ACCEPTED: "ACCEPTED";
    readonly DISPATCHING: "DISPATCHING";
    readonly SUBMITTED: "SUBMITTED";
    readonly COMPLETED: "COMPLETED";
    readonly REJECTED: "REJECTED";
    readonly EXPIRED_BEFORE_DISPATCH: "EXPIRED_BEFORE_DISPATCH";
    readonly EXECUTION_UNKNOWN: "EXECUTION_UNKNOWN";
};
/** A value this SDK version does not know arrives as `UNRECOGNIZED_<number>`. */
export type CommandState = (typeof CommandState)[keyof typeof CommandState] | `UNRECOGNIZED_${number}`;
export interface AuthenticationRequest {
    accessToken?: string;
    refreshToken?: string;
    email?: string;
    password?: string;
    server?: string;
}
export interface ProviderAccount {
    accountId: string;
    accountNumber: string;
    name: string;
    currency: string;
    live: boolean;
}
export interface AuthenticationReply {
    grantId: string;
    accounts: ProviderAccount[];
}
export interface ConnectRequest {
    grantId?: string;
    accountId: string;
}
/**
 * created_ms: when the connection was opened (unix ms). expires_ms: set only for trial connections (omitted = no expiry).
 */
export interface ConnectionData {
    id: string;
    accountId: string;
    environment: string;
    createdMs?: string;
    expiresMs?: string;
}
export interface ConnectionReply {
    data?: ConnectionData;
}
/**
 * Reconnect checks and repairs the broker link of an existing connection. No sign-in data is sent and nothing is sent to the market.
 * force_reconnection builds the link again even if it is alive. Forced reconnects are limited per account: see throttled and retry_after_ms.
 */
export interface ReconnectRequest {
    forceReconnection?: boolean;
}
/**
 * link_was_alive: the link answered before anything was changed; absent when it was not asked (a forced reconnect). link_was_recreated: this call built the link again.
 * throttled: a forced reconnect came too soon; the other fields then describe the last one and retry_after_ms is the wait. completed_ms: unix ms. actions: token_refreshed, account_reauthorized, wire_reopened, account_session_reset.
 */
export interface ReconnectData {
    id: string;
    accountId: string;
    environment: string;
    createdMs?: string;
    expiresMs?: string;
    linkWasAlive?: boolean;
    linkWasRecreated: boolean;
    tokensRefreshed: boolean;
    throttled: boolean;
    completedMs?: string;
    retryAfterMs?: string;
    actions: string[];
}
export interface ReconnectReply {
    data?: ReconnectData;
}
/**
 * Every optional value is omitted when the provider cannot supply it: omitted means unavailable, never zero.
 * equity = balance + the provider's net unrealised P/L; profit = that net unrealised P/L; free_margin = equity - margin;
 * margin_level is a percentage (equity / margin * 100) and only present while margin > 0; leverage is the ratio (500 = 1:500).
 */
export interface AccountSummaryReply {
    accountId: string;
    currency: string;
    balance?: string;
    equity?: string;
    margin?: string;
    freeMargin?: string;
    profit?: string;
    marginLevel?: string;
    leverage?: string;
    accountNumber: string;
    name: string;
}
export interface Instrument {
    id: string;
    name: string;
    digits: number;
    minQuantity?: string;
    maxQuantity?: string;
    quantityStep?: string;
    lotSize?: string;
    infoRouteId: string;
    tradeRouteId: string;
    tickSize?: string;
    tickValue?: string;
    baseCurrency: string;
    quoteCurrency: string;
    swapLong?: string;
    swapShort?: string;
    category: string;
    tradingEnabled?: boolean;
}
export interface InstrumentsReply {
    instruments: Instrument[];
}
export interface SymbolRequest {
    symbolId: string;
}
export interface Quote {
    symbolId: string;
    bid?: string;
    ask?: string;
    timestampMs?: string;
}
/**
 * profit/swap/commission/margin are in the account currency; current_price is the price the position would close at (bid for buy,
 * ask for sell). All five are omitted when unavailable.
 */
export interface Position {
    id: string;
    symbolId: string;
    side: string;
    quantity?: string;
    price?: string;
    stopLoss?: string;
    takeProfit?: string;
    stopLossOrderId: string;
    takeProfitOrderId: string;
    openedMs?: string;
    comment: string;
    profit?: string;
    swap?: string;
    commission?: string;
    margin?: string;
    currentPrice?: string;
}
export interface Order {
    id: string;
    symbolId: string;
    side: string;
    type: string;
    status: string;
    quantity?: string;
    price?: string;
    positionId: string;
    correlationId: string;
    stopLoss?: string;
    takeProfit?: string;
    openedMs?: string;
}
export interface Snapshot {
    positions: Position[];
    orders: Order[];
    timestampMs?: string;
}
export interface PlaceOrderRequest {
    clientRequestId?: string;
    symbolId: string;
    side: Side;
    type: OrderType;
    quantity: string;
    price?: string;
    stopLoss?: string;
    takeProfit?: string;
}
export interface CancelOrderRequest {
    clientRequestId?: string;
    orderId: string;
}
export interface ModifyOrderRequest {
    clientRequestId?: string;
    orderId: string;
    quantity?: string;
    price?: string;
    stopLoss?: ProtectionChange;
    takeProfit?: ProtectionChange;
}
export interface ClosePositionRequest {
    clientRequestId?: string;
    positionId: string;
    quantity: string;
}
export interface ModifyPositionRequest {
    clientRequestId?: string;
    positionId: string;
    stopLoss?: ProtectionChange;
    takeProfit?: ProtectionChange;
}
export interface Command {
    clientRequestId: string;
    operation: string;
    state: CommandState;
    correlationId: string;
    orderId: string;
    positionId: string;
    errorCode: string;
    updatedMs?: string;
    createdMs?: string;
    confirmedPosition?: Position;
    confirmedOrder?: Order;
    /** The connection the trade was sent on. Set by the SDK. Printing, JSON and spreading leave it out: see `commandToPlain`. */
    connectionId?: string;
    /** The type of the order (OrderSend only). Set by the SDK when it knows it. */
    orderType?: OrderType;
}
export interface GetCommandRequest {
    clientRequestId: string;
    operation: string;
}
export interface HistoryRequest {
    fromMs?: string | bigint;
    toMs?: string | bigint;
    limit?: number;
}
/**
 * entry: "in" (opens or adds) or "out" (closes); profit is the gross realised profit of a closing deal. Account currency; omitted when unavailable.
 */
export interface Deal {
    id: string;
    orderId: string;
    positionId: string;
    symbolId: string;
    side: string;
    quantity?: string;
    price?: string;
    timestampMs?: string;
    profit?: string;
    commission?: string;
    swap?: string;
    entry: string;
}
export interface HistoryReply {
    deals: Deal[];
    hasMore: boolean;
    coverage: string;
}
/**
 * A balance operation that is not a deal: type is the cTrader name (e.g. BALANCE_DEPOSIT, BALANCE_WITHDRAW_SWAP). amount is signed
 * (negative takes money out), balance is the balance after it, both in the account currency. cash_flow: money the owner moved in or
 * out (deposit, withdrawal, bonus, transfers with a cTrader Copy subaccount), which is neither profit nor loss; the others (fees,
 * rebates, dividends, swap and commission postings) are trading results.
 */
export interface BalanceOperation {
    id: string;
    timestampMs?: string;
    type: string;
    amount?: string;
    balance?: string;
    cashFlow: boolean;
    note: string;
}
/**
 * Oldest first. limit is not used (cTrader returns every operation of the range).
 */
export interface BalanceOperationsReply {
    operations: BalanceOperation[];
}
export interface BarsRequest {
    symbolId: string;
    period: Period;
    fromMs?: string | bigint;
    toMs?: string | bigint;
    limit?: number;
}
export interface Bar {
    timestampMs?: string;
    open?: string;
    high?: string;
    low?: string;
    close?: string;
    volume: string;
}
export interface BarsReply {
    bars: Bar[];
    hasMore: boolean;
}
export interface SubscribeRequest {
    symbolIds: string[];
}
export interface StreamEvent {
    sequence: string;
    kind: string;
    delivery: string;
    snapshot?: Snapshot;
    quote?: Quote;
    timestampMs?: string;
    account?: AccountSummaryReply;
}
export interface RequiredMarginRequest {
    symbolId: string;
    side: Side;
    quantity: string;
}
/**
 * margin is in `currency` (the account currency); source says where the number comes from ("provider").
 */
export interface RequiredMarginReply {
    margin?: string;
    currency: string;
    source: string;
}
/**
 * kind: "connection" (lifecycle) or "command". code: stable machine code when there is one (a command's error code), else empty.
 */
export interface JournalEntry {
    timestampMs?: string;
    kind: string;
    message: string;
    code: string;
}
export interface JournalReply {
    entries: JournalEntry[];
}
export interface CapabilitiesReply {
    provider: string;
    environment: string;
    quoteDelivery: string;
    tradeDelivery: string;
    orderTypes: string[];
    quantityUnit: string;
    liveVerified: boolean;
    quantityMappingVerified: boolean;
    configurationStatus: string;
    features: string[];
}
/** [accessor name, kind, label, required in a request] of every field. Used by codec.ts. */
export type FieldSpec = readonly [string, string, string, boolean];
export declare const FIELDS: Record<string, Record<string, FieldSpec>>;
