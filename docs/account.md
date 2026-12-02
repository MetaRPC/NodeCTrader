# CTraderAccount

One method per API call. Requests and replies are plain objects. The last argument of every call is an options object:

| Option | Meaning |
| :-- | :-- |
| `signal` | an `AbortSignal` that cancels the call |
| `connectionId` | the connection to use; default: the current one at the moment of the call |
| `timeoutMs` | time limit of this call |

```ts
import { CTraderAccount } from '@metarpc/nodectrader';

const account = new CTraderAccount({
  apiKey: 'your_mrpc_api_key',
  grpcServer: 'ct.mrpc.pro:443',
  id: '0f8fad5b-d9cb-469f-a165-70867728950e', // your own GUID, to use the same connection on every run
  callTimeoutMs: 30_000,
  streamSilenceMs: 45_000,
  channelOptions: {},
});
```

All options can be left out. `grpcServer` is `ct.mrpc.pro:443` by default.

Properties: `id`, `connectionIds`, `grantId`, `accounts`, `apiKey`, `isTrial`, `grpcServer`.

## Sign-in and connection

- `authenticateWithTokens(accessToken, refreshToken?)`: a refresh token is used up
- `beginBrowserSignIn()` and `completeBrowserSignIn(signIn)`
- `authenticate(request)`: the raw call
- `connect(accountId, grantId?)`, `connectByToken()`, `reconnect(force?)`, `disconnect(connectionId?)`, `disconnectAll()`
- `close()`: closes the network channel; it does not disconnect

## Reads

- `getCapabilities()`: needs no connection
- `accountSummary()`, `openedOrders()`, `journal()`
- `history({ fromMs, toMs, limit })`: limit 1 to 1000, at most 31 days
- `balanceOperations({ fromMs, toMs })`
- `symbols()`, `symbolInfo(symbolId)`, `quote(symbolId)`
- `requiredMargin({ symbolId, side, quantity })`
- `bars({ symbolId, period, fromMs, toMs, limit })`: limit 1 to 1000, at most 31 days
- `getCommand(operation, clientRequestId, { connectionId })`

## Trading

Each is sent exactly once. See [Trading safely](trading-safely.md).

- `orderSend({ symbolId, side, type, quantity, price, stopLoss, takeProfit })`
- `orderCancel({ orderId })`
- `orderModify({ orderId, quantity, price, stopLoss, takeProfit })`
- `positionClose({ positionId, quantity })`: the quantity is required
- `positionModify({ positionId, stopLoss, takeProfit })`

In `orderModify` and `positionModify` a stop loss or take profit is `{ value: '1.05' }` or `{ clear: true }`. Leave it out to keep it.

## Streams

`onQuotes(symbolIds)`, `onTrade()`, `onAccount()`. See [Streaming](streaming.md).

## Generated stubs

The gRPC clients are exported as `grpcPb` and the protobuf messages as `pb`. They live in `package/`. `npm run generate` writes them again from `proto/`. In this folder 64-bit integers are marked `jstype = JS_STRING`, so they stay exact.
