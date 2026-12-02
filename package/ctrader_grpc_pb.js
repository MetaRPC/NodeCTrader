// GENERATED CODE -- DO NOT EDIT!

'use strict';
var grpc = require('@grpc/grpc-js');
var ctrader_pb = require('./ctrader_pb.js');

function serialize_ctrader_api_v1_AccountSummaryReply(arg) {
  if (!(arg instanceof ctrader_pb.AccountSummaryReply)) {
    throw new Error('Expected argument of type ctrader_api.v1.AccountSummaryReply');
  }
  return Buffer.from(arg.serializeBinary());
}

function deserialize_ctrader_api_v1_AccountSummaryReply(buffer_arg) {
  return ctrader_pb.AccountSummaryReply.deserializeBinary(new Uint8Array(buffer_arg));
}

function serialize_ctrader_api_v1_AuthenticationReply(arg) {
  if (!(arg instanceof ctrader_pb.AuthenticationReply)) {
    throw new Error('Expected argument of type ctrader_api.v1.AuthenticationReply');
  }
  return Buffer.from(arg.serializeBinary());
}

function deserialize_ctrader_api_v1_AuthenticationReply(buffer_arg) {
  return ctrader_pb.AuthenticationReply.deserializeBinary(new Uint8Array(buffer_arg));
}

function serialize_ctrader_api_v1_AuthenticationRequest(arg) {
  if (!(arg instanceof ctrader_pb.AuthenticationRequest)) {
    throw new Error('Expected argument of type ctrader_api.v1.AuthenticationRequest');
  }
  return Buffer.from(arg.serializeBinary());
}

function deserialize_ctrader_api_v1_AuthenticationRequest(buffer_arg) {
  return ctrader_pb.AuthenticationRequest.deserializeBinary(new Uint8Array(buffer_arg));
}

function serialize_ctrader_api_v1_BalanceOperationsReply(arg) {
  if (!(arg instanceof ctrader_pb.BalanceOperationsReply)) {
    throw new Error('Expected argument of type ctrader_api.v1.BalanceOperationsReply');
  }
  return Buffer.from(arg.serializeBinary());
}

function deserialize_ctrader_api_v1_BalanceOperationsReply(buffer_arg) {
  return ctrader_pb.BalanceOperationsReply.deserializeBinary(new Uint8Array(buffer_arg));
}

function serialize_ctrader_api_v1_BarsReply(arg) {
  if (!(arg instanceof ctrader_pb.BarsReply)) {
    throw new Error('Expected argument of type ctrader_api.v1.BarsReply');
  }
  return Buffer.from(arg.serializeBinary());
}

function deserialize_ctrader_api_v1_BarsReply(buffer_arg) {
  return ctrader_pb.BarsReply.deserializeBinary(new Uint8Array(buffer_arg));
}

function serialize_ctrader_api_v1_BarsRequest(arg) {
  if (!(arg instanceof ctrader_pb.BarsRequest)) {
    throw new Error('Expected argument of type ctrader_api.v1.BarsRequest');
  }
  return Buffer.from(arg.serializeBinary());
}

function deserialize_ctrader_api_v1_BarsRequest(buffer_arg) {
  return ctrader_pb.BarsRequest.deserializeBinary(new Uint8Array(buffer_arg));
}

function serialize_ctrader_api_v1_CancelOrderRequest(arg) {
  if (!(arg instanceof ctrader_pb.CancelOrderRequest)) {
    throw new Error('Expected argument of type ctrader_api.v1.CancelOrderRequest');
  }
  return Buffer.from(arg.serializeBinary());
}

function deserialize_ctrader_api_v1_CancelOrderRequest(buffer_arg) {
  return ctrader_pb.CancelOrderRequest.deserializeBinary(new Uint8Array(buffer_arg));
}

function serialize_ctrader_api_v1_CapabilitiesReply(arg) {
  if (!(arg instanceof ctrader_pb.CapabilitiesReply)) {
    throw new Error('Expected argument of type ctrader_api.v1.CapabilitiesReply');
  }
  return Buffer.from(arg.serializeBinary());
}

function deserialize_ctrader_api_v1_CapabilitiesReply(buffer_arg) {
  return ctrader_pb.CapabilitiesReply.deserializeBinary(new Uint8Array(buffer_arg));
}

function serialize_ctrader_api_v1_ClosePositionRequest(arg) {
  if (!(arg instanceof ctrader_pb.ClosePositionRequest)) {
    throw new Error('Expected argument of type ctrader_api.v1.ClosePositionRequest');
  }
  return Buffer.from(arg.serializeBinary());
}

function deserialize_ctrader_api_v1_ClosePositionRequest(buffer_arg) {
  return ctrader_pb.ClosePositionRequest.deserializeBinary(new Uint8Array(buffer_arg));
}

function serialize_ctrader_api_v1_Command(arg) {
  if (!(arg instanceof ctrader_pb.Command)) {
    throw new Error('Expected argument of type ctrader_api.v1.Command');
  }
  return Buffer.from(arg.serializeBinary());
}

function deserialize_ctrader_api_v1_Command(buffer_arg) {
  return ctrader_pb.Command.deserializeBinary(new Uint8Array(buffer_arg));
}

function serialize_ctrader_api_v1_ConnectRequest(arg) {
  if (!(arg instanceof ctrader_pb.ConnectRequest)) {
    throw new Error('Expected argument of type ctrader_api.v1.ConnectRequest');
  }
  return Buffer.from(arg.serializeBinary());
}

function deserialize_ctrader_api_v1_ConnectRequest(buffer_arg) {
  return ctrader_pb.ConnectRequest.deserializeBinary(new Uint8Array(buffer_arg));
}

function serialize_ctrader_api_v1_ConnectionReply(arg) {
  if (!(arg instanceof ctrader_pb.ConnectionReply)) {
    throw new Error('Expected argument of type ctrader_api.v1.ConnectionReply');
  }
  return Buffer.from(arg.serializeBinary());
}

function deserialize_ctrader_api_v1_ConnectionReply(buffer_arg) {
  return ctrader_pb.ConnectionReply.deserializeBinary(new Uint8Array(buffer_arg));
}

function serialize_ctrader_api_v1_Empty(arg) {
  if (!(arg instanceof ctrader_pb.Empty)) {
    throw new Error('Expected argument of type ctrader_api.v1.Empty');
  }
  return Buffer.from(arg.serializeBinary());
}

function deserialize_ctrader_api_v1_Empty(buffer_arg) {
  return ctrader_pb.Empty.deserializeBinary(new Uint8Array(buffer_arg));
}

function serialize_ctrader_api_v1_GetCommandRequest(arg) {
  if (!(arg instanceof ctrader_pb.GetCommandRequest)) {
    throw new Error('Expected argument of type ctrader_api.v1.GetCommandRequest');
  }
  return Buffer.from(arg.serializeBinary());
}

function deserialize_ctrader_api_v1_GetCommandRequest(buffer_arg) {
  return ctrader_pb.GetCommandRequest.deserializeBinary(new Uint8Array(buffer_arg));
}

function serialize_ctrader_api_v1_HistoryReply(arg) {
  if (!(arg instanceof ctrader_pb.HistoryReply)) {
    throw new Error('Expected argument of type ctrader_api.v1.HistoryReply');
  }
  return Buffer.from(arg.serializeBinary());
}

function deserialize_ctrader_api_v1_HistoryReply(buffer_arg) {
  return ctrader_pb.HistoryReply.deserializeBinary(new Uint8Array(buffer_arg));
}

function serialize_ctrader_api_v1_HistoryRequest(arg) {
  if (!(arg instanceof ctrader_pb.HistoryRequest)) {
    throw new Error('Expected argument of type ctrader_api.v1.HistoryRequest');
  }
  return Buffer.from(arg.serializeBinary());
}

function deserialize_ctrader_api_v1_HistoryRequest(buffer_arg) {
  return ctrader_pb.HistoryRequest.deserializeBinary(new Uint8Array(buffer_arg));
}

function serialize_ctrader_api_v1_Instrument(arg) {
  if (!(arg instanceof ctrader_pb.Instrument)) {
    throw new Error('Expected argument of type ctrader_api.v1.Instrument');
  }
  return Buffer.from(arg.serializeBinary());
}

function deserialize_ctrader_api_v1_Instrument(buffer_arg) {
  return ctrader_pb.Instrument.deserializeBinary(new Uint8Array(buffer_arg));
}

function serialize_ctrader_api_v1_InstrumentsReply(arg) {
  if (!(arg instanceof ctrader_pb.InstrumentsReply)) {
    throw new Error('Expected argument of type ctrader_api.v1.InstrumentsReply');
  }
  return Buffer.from(arg.serializeBinary());
}

function deserialize_ctrader_api_v1_InstrumentsReply(buffer_arg) {
  return ctrader_pb.InstrumentsReply.deserializeBinary(new Uint8Array(buffer_arg));
}

function serialize_ctrader_api_v1_JournalReply(arg) {
  if (!(arg instanceof ctrader_pb.JournalReply)) {
    throw new Error('Expected argument of type ctrader_api.v1.JournalReply');
  }
  return Buffer.from(arg.serializeBinary());
}

function deserialize_ctrader_api_v1_JournalReply(buffer_arg) {
  return ctrader_pb.JournalReply.deserializeBinary(new Uint8Array(buffer_arg));
}

function serialize_ctrader_api_v1_ModifyOrderRequest(arg) {
  if (!(arg instanceof ctrader_pb.ModifyOrderRequest)) {
    throw new Error('Expected argument of type ctrader_api.v1.ModifyOrderRequest');
  }
  return Buffer.from(arg.serializeBinary());
}

function deserialize_ctrader_api_v1_ModifyOrderRequest(buffer_arg) {
  return ctrader_pb.ModifyOrderRequest.deserializeBinary(new Uint8Array(buffer_arg));
}

function serialize_ctrader_api_v1_ModifyPositionRequest(arg) {
  if (!(arg instanceof ctrader_pb.ModifyPositionRequest)) {
    throw new Error('Expected argument of type ctrader_api.v1.ModifyPositionRequest');
  }
  return Buffer.from(arg.serializeBinary());
}

function deserialize_ctrader_api_v1_ModifyPositionRequest(buffer_arg) {
  return ctrader_pb.ModifyPositionRequest.deserializeBinary(new Uint8Array(buffer_arg));
}

function serialize_ctrader_api_v1_PlaceOrderRequest(arg) {
  if (!(arg instanceof ctrader_pb.PlaceOrderRequest)) {
    throw new Error('Expected argument of type ctrader_api.v1.PlaceOrderRequest');
  }
  return Buffer.from(arg.serializeBinary());
}

function deserialize_ctrader_api_v1_PlaceOrderRequest(buffer_arg) {
  return ctrader_pb.PlaceOrderRequest.deserializeBinary(new Uint8Array(buffer_arg));
}

function serialize_ctrader_api_v1_Quote(arg) {
  if (!(arg instanceof ctrader_pb.Quote)) {
    throw new Error('Expected argument of type ctrader_api.v1.Quote');
  }
  return Buffer.from(arg.serializeBinary());
}

function deserialize_ctrader_api_v1_Quote(buffer_arg) {
  return ctrader_pb.Quote.deserializeBinary(new Uint8Array(buffer_arg));
}

function serialize_ctrader_api_v1_ReconnectReply(arg) {
  if (!(arg instanceof ctrader_pb.ReconnectReply)) {
    throw new Error('Expected argument of type ctrader_api.v1.ReconnectReply');
  }
  return Buffer.from(arg.serializeBinary());
}

function deserialize_ctrader_api_v1_ReconnectReply(buffer_arg) {
  return ctrader_pb.ReconnectReply.deserializeBinary(new Uint8Array(buffer_arg));
}

function serialize_ctrader_api_v1_ReconnectRequest(arg) {
  if (!(arg instanceof ctrader_pb.ReconnectRequest)) {
    throw new Error('Expected argument of type ctrader_api.v1.ReconnectRequest');
  }
  return Buffer.from(arg.serializeBinary());
}

function deserialize_ctrader_api_v1_ReconnectRequest(buffer_arg) {
  return ctrader_pb.ReconnectRequest.deserializeBinary(new Uint8Array(buffer_arg));
}

function serialize_ctrader_api_v1_RequiredMarginReply(arg) {
  if (!(arg instanceof ctrader_pb.RequiredMarginReply)) {
    throw new Error('Expected argument of type ctrader_api.v1.RequiredMarginReply');
  }
  return Buffer.from(arg.serializeBinary());
}

function deserialize_ctrader_api_v1_RequiredMarginReply(buffer_arg) {
  return ctrader_pb.RequiredMarginReply.deserializeBinary(new Uint8Array(buffer_arg));
}

function serialize_ctrader_api_v1_RequiredMarginRequest(arg) {
  if (!(arg instanceof ctrader_pb.RequiredMarginRequest)) {
    throw new Error('Expected argument of type ctrader_api.v1.RequiredMarginRequest');
  }
  return Buffer.from(arg.serializeBinary());
}

function deserialize_ctrader_api_v1_RequiredMarginRequest(buffer_arg) {
  return ctrader_pb.RequiredMarginRequest.deserializeBinary(new Uint8Array(buffer_arg));
}

function serialize_ctrader_api_v1_Snapshot(arg) {
  if (!(arg instanceof ctrader_pb.Snapshot)) {
    throw new Error('Expected argument of type ctrader_api.v1.Snapshot');
  }
  return Buffer.from(arg.serializeBinary());
}

function deserialize_ctrader_api_v1_Snapshot(buffer_arg) {
  return ctrader_pb.Snapshot.deserializeBinary(new Uint8Array(buffer_arg));
}

function serialize_ctrader_api_v1_StreamEvent(arg) {
  if (!(arg instanceof ctrader_pb.StreamEvent)) {
    throw new Error('Expected argument of type ctrader_api.v1.StreamEvent');
  }
  return Buffer.from(arg.serializeBinary());
}

function deserialize_ctrader_api_v1_StreamEvent(buffer_arg) {
  return ctrader_pb.StreamEvent.deserializeBinary(new Uint8Array(buffer_arg));
}

function serialize_ctrader_api_v1_SubscribeRequest(arg) {
  if (!(arg instanceof ctrader_pb.SubscribeRequest)) {
    throw new Error('Expected argument of type ctrader_api.v1.SubscribeRequest');
  }
  return Buffer.from(arg.serializeBinary());
}

function deserialize_ctrader_api_v1_SubscribeRequest(buffer_arg) {
  return ctrader_pb.SubscribeRequest.deserializeBinary(new Uint8Array(buffer_arg));
}

function serialize_ctrader_api_v1_SymbolRequest(arg) {
  if (!(arg instanceof ctrader_pb.SymbolRequest)) {
    throw new Error('Expected argument of type ctrader_api.v1.SymbolRequest');
  }
  return Buffer.from(arg.serializeBinary());
}

function deserialize_ctrader_api_v1_SymbolRequest(buffer_arg) {
  return ctrader_pb.SymbolRequest.deserializeBinary(new Uint8Array(buffer_arg));
}


var AuthenticationService = exports.AuthenticationService = {
  authenticate: {
    path: '/ctrader_api.v1.Authentication/Authenticate',
    requestStream: false,
    responseStream: false,
    requestType: ctrader_pb.AuthenticationRequest,
    responseType: ctrader_pb.AuthenticationReply,
    requestSerialize: serialize_ctrader_api_v1_AuthenticationRequest,
    requestDeserialize: deserialize_ctrader_api_v1_AuthenticationRequest,
    responseSerialize: serialize_ctrader_api_v1_AuthenticationReply,
    responseDeserialize: deserialize_ctrader_api_v1_AuthenticationReply,
  },
};

exports.AuthenticationClient = grpc.makeGenericClientConstructor(AuthenticationService, 'Authentication');
var ConnectionService = exports.ConnectionService = {
  connect: {
    path: '/ctrader_api.v1.Connection/Connect',
    requestStream: false,
    responseStream: false,
    requestType: ctrader_pb.ConnectRequest,
    responseType: ctrader_pb.ConnectionReply,
    requestSerialize: serialize_ctrader_api_v1_ConnectRequest,
    requestDeserialize: deserialize_ctrader_api_v1_ConnectRequest,
    responseSerialize: serialize_ctrader_api_v1_ConnectionReply,
    responseDeserialize: deserialize_ctrader_api_v1_ConnectionReply,
  },
  connectByToken: {
    path: '/ctrader_api.v1.Connection/ConnectByToken',
    requestStream: false,
    responseStream: false,
    requestType: ctrader_pb.Empty,
    responseType: ctrader_pb.ConnectionReply,
    requestSerialize: serialize_ctrader_api_v1_Empty,
    requestDeserialize: deserialize_ctrader_api_v1_Empty,
    responseSerialize: serialize_ctrader_api_v1_ConnectionReply,
    responseDeserialize: deserialize_ctrader_api_v1_ConnectionReply,
  },
  reconnect: {
    path: '/ctrader_api.v1.Connection/Reconnect',
    requestStream: false,
    responseStream: false,
    requestType: ctrader_pb.ReconnectRequest,
    responseType: ctrader_pb.ReconnectReply,
    requestSerialize: serialize_ctrader_api_v1_ReconnectRequest,
    requestDeserialize: deserialize_ctrader_api_v1_ReconnectRequest,
    responseSerialize: serialize_ctrader_api_v1_ReconnectReply,
    responseDeserialize: deserialize_ctrader_api_v1_ReconnectReply,
  },
  disconnect: {
    path: '/ctrader_api.v1.Connection/Disconnect',
    requestStream: false,
    responseStream: false,
    requestType: ctrader_pb.Empty,
    responseType: ctrader_pb.Empty,
    requestSerialize: serialize_ctrader_api_v1_Empty,
    requestDeserialize: deserialize_ctrader_api_v1_Empty,
    responseSerialize: serialize_ctrader_api_v1_Empty,
    responseDeserialize: deserialize_ctrader_api_v1_Empty,
  },
};

exports.ConnectionClient = grpc.makeGenericClientConstructor(ConnectionService, 'Connection');
var AccountHelperService = exports.AccountHelperService = {
  accountSummary: {
    path: '/ctrader_api.v1.AccountHelper/AccountSummary',
    requestStream: false,
    responseStream: false,
    requestType: ctrader_pb.Empty,
    responseType: ctrader_pb.AccountSummaryReply,
    requestSerialize: serialize_ctrader_api_v1_Empty,
    requestDeserialize: deserialize_ctrader_api_v1_Empty,
    responseSerialize: serialize_ctrader_api_v1_AccountSummaryReply,
    responseDeserialize: deserialize_ctrader_api_v1_AccountSummaryReply,
  },
  openedOrders: {
    path: '/ctrader_api.v1.AccountHelper/OpenedOrders',
    requestStream: false,
    responseStream: false,
    requestType: ctrader_pb.Empty,
    responseType: ctrader_pb.Snapshot,
    requestSerialize: serialize_ctrader_api_v1_Empty,
    requestDeserialize: deserialize_ctrader_api_v1_Empty,
    responseSerialize: serialize_ctrader_api_v1_Snapshot,
    responseDeserialize: deserialize_ctrader_api_v1_Snapshot,
  },
  history: {
    path: '/ctrader_api.v1.AccountHelper/History',
    requestStream: false,
    responseStream: false,
    requestType: ctrader_pb.HistoryRequest,
    responseType: ctrader_pb.HistoryReply,
    requestSerialize: serialize_ctrader_api_v1_HistoryRequest,
    requestDeserialize: deserialize_ctrader_api_v1_HistoryRequest,
    responseSerialize: serialize_ctrader_api_v1_HistoryReply,
    responseDeserialize: deserialize_ctrader_api_v1_HistoryReply,
  },
  balanceOperations: {
    path: '/ctrader_api.v1.AccountHelper/BalanceOperations',
    requestStream: false,
    responseStream: false,
    requestType: ctrader_pb.HistoryRequest,
    responseType: ctrader_pb.BalanceOperationsReply,
    requestSerialize: serialize_ctrader_api_v1_HistoryRequest,
    requestDeserialize: deserialize_ctrader_api_v1_HistoryRequest,
    responseSerialize: serialize_ctrader_api_v1_BalanceOperationsReply,
    responseDeserialize: deserialize_ctrader_api_v1_BalanceOperationsReply,
  },
  journal: {
    path: '/ctrader_api.v1.AccountHelper/Journal',
    requestStream: false,
    responseStream: false,
    requestType: ctrader_pb.Empty,
    responseType: ctrader_pb.JournalReply,
    requestSerialize: serialize_ctrader_api_v1_Empty,
    requestDeserialize: deserialize_ctrader_api_v1_Empty,
    responseSerialize: serialize_ctrader_api_v1_JournalReply,
    responseDeserialize: deserialize_ctrader_api_v1_JournalReply,
  },
};

exports.AccountHelperClient = grpc.makeGenericClientConstructor(AccountHelperService, 'AccountHelper');
var MarketInfoService = exports.MarketInfoService = {
  symbols: {
    path: '/ctrader_api.v1.MarketInfo/Symbols',
    requestStream: false,
    responseStream: false,
    requestType: ctrader_pb.Empty,
    responseType: ctrader_pb.InstrumentsReply,
    requestSerialize: serialize_ctrader_api_v1_Empty,
    requestDeserialize: deserialize_ctrader_api_v1_Empty,
    responseSerialize: serialize_ctrader_api_v1_InstrumentsReply,
    responseDeserialize: deserialize_ctrader_api_v1_InstrumentsReply,
  },
  symbolInfo: {
    path: '/ctrader_api.v1.MarketInfo/SymbolInfo',
    requestStream: false,
    responseStream: false,
    requestType: ctrader_pb.SymbolRequest,
    responseType: ctrader_pb.Instrument,
    requestSerialize: serialize_ctrader_api_v1_SymbolRequest,
    requestDeserialize: deserialize_ctrader_api_v1_SymbolRequest,
    responseSerialize: serialize_ctrader_api_v1_Instrument,
    responseDeserialize: deserialize_ctrader_api_v1_Instrument,
  },
  quote: {
    path: '/ctrader_api.v1.MarketInfo/Quote',
    requestStream: false,
    responseStream: false,
    requestType: ctrader_pb.SymbolRequest,
    responseType: ctrader_pb.Quote,
    requestSerialize: serialize_ctrader_api_v1_SymbolRequest,
    requestDeserialize: deserialize_ctrader_api_v1_SymbolRequest,
    responseSerialize: serialize_ctrader_api_v1_Quote,
    responseDeserialize: deserialize_ctrader_api_v1_Quote,
  },
  requiredMargin: {
    path: '/ctrader_api.v1.MarketInfo/RequiredMargin',
    requestStream: false,
    responseStream: false,
    requestType: ctrader_pb.RequiredMarginRequest,
    responseType: ctrader_pb.RequiredMarginReply,
    requestSerialize: serialize_ctrader_api_v1_RequiredMarginRequest,
    requestDeserialize: deserialize_ctrader_api_v1_RequiredMarginRequest,
    responseSerialize: serialize_ctrader_api_v1_RequiredMarginReply,
    responseDeserialize: deserialize_ctrader_api_v1_RequiredMarginReply,
  },
};

exports.MarketInfoClient = grpc.makeGenericClientConstructor(MarketInfoService, 'MarketInfo');
var TradingHelperService = exports.TradingHelperService = {
  orderSend: {
    path: '/ctrader_api.v1.TradingHelper/OrderSend',
    requestStream: false,
    responseStream: false,
    requestType: ctrader_pb.PlaceOrderRequest,
    responseType: ctrader_pb.Command,
    requestSerialize: serialize_ctrader_api_v1_PlaceOrderRequest,
    requestDeserialize: deserialize_ctrader_api_v1_PlaceOrderRequest,
    responseSerialize: serialize_ctrader_api_v1_Command,
    responseDeserialize: deserialize_ctrader_api_v1_Command,
  },
  orderCancel: {
    path: '/ctrader_api.v1.TradingHelper/OrderCancel',
    requestStream: false,
    responseStream: false,
    requestType: ctrader_pb.CancelOrderRequest,
    responseType: ctrader_pb.Command,
    requestSerialize: serialize_ctrader_api_v1_CancelOrderRequest,
    requestDeserialize: deserialize_ctrader_api_v1_CancelOrderRequest,
    responseSerialize: serialize_ctrader_api_v1_Command,
    responseDeserialize: deserialize_ctrader_api_v1_Command,
  },
  orderModify: {
    path: '/ctrader_api.v1.TradingHelper/OrderModify',
    requestStream: false,
    responseStream: false,
    requestType: ctrader_pb.ModifyOrderRequest,
    responseType: ctrader_pb.Command,
    requestSerialize: serialize_ctrader_api_v1_ModifyOrderRequest,
    requestDeserialize: deserialize_ctrader_api_v1_ModifyOrderRequest,
    responseSerialize: serialize_ctrader_api_v1_Command,
    responseDeserialize: deserialize_ctrader_api_v1_Command,
  },
  positionClose: {
    path: '/ctrader_api.v1.TradingHelper/PositionClose',
    requestStream: false,
    responseStream: false,
    requestType: ctrader_pb.ClosePositionRequest,
    responseType: ctrader_pb.Command,
    requestSerialize: serialize_ctrader_api_v1_ClosePositionRequest,
    requestDeserialize: deserialize_ctrader_api_v1_ClosePositionRequest,
    responseSerialize: serialize_ctrader_api_v1_Command,
    responseDeserialize: deserialize_ctrader_api_v1_Command,
  },
  positionModify: {
    path: '/ctrader_api.v1.TradingHelper/PositionModify',
    requestStream: false,
    responseStream: false,
    requestType: ctrader_pb.ModifyPositionRequest,
    responseType: ctrader_pb.Command,
    requestSerialize: serialize_ctrader_api_v1_ModifyPositionRequest,
    requestDeserialize: deserialize_ctrader_api_v1_ModifyPositionRequest,
    responseSerialize: serialize_ctrader_api_v1_Command,
    responseDeserialize: deserialize_ctrader_api_v1_Command,
  },
  getCommand: {
    path: '/ctrader_api.v1.TradingHelper/GetCommand',
    requestStream: false,
    responseStream: false,
    requestType: ctrader_pb.GetCommandRequest,
    responseType: ctrader_pb.Command,
    requestSerialize: serialize_ctrader_api_v1_GetCommandRequest,
    requestDeserialize: deserialize_ctrader_api_v1_GetCommandRequest,
    responseSerialize: serialize_ctrader_api_v1_Command,
    responseDeserialize: deserialize_ctrader_api_v1_Command,
  },
};

exports.TradingHelperClient = grpc.makeGenericClientConstructor(TradingHelperService, 'TradingHelper');
var QuoteHistoryService = exports.QuoteHistoryService = {
  bars: {
    path: '/ctrader_api.v1.QuoteHistory/Bars',
    requestStream: false,
    responseStream: false,
    requestType: ctrader_pb.BarsRequest,
    responseType: ctrader_pb.BarsReply,
    requestSerialize: serialize_ctrader_api_v1_BarsRequest,
    requestDeserialize: deserialize_ctrader_api_v1_BarsRequest,
    responseSerialize: serialize_ctrader_api_v1_BarsReply,
    responseDeserialize: deserialize_ctrader_api_v1_BarsReply,
  },
};

exports.QuoteHistoryClient = grpc.makeGenericClientConstructor(QuoteHistoryService, 'QuoteHistory');
var SubscriptionServiceService = exports.SubscriptionServiceService = {
  onQuotes: {
    path: '/ctrader_api.v1.SubscriptionService/OnQuotes',
    requestStream: false,
    responseStream: true,
    requestType: ctrader_pb.SubscribeRequest,
    responseType: ctrader_pb.StreamEvent,
    requestSerialize: serialize_ctrader_api_v1_SubscribeRequest,
    requestDeserialize: deserialize_ctrader_api_v1_SubscribeRequest,
    responseSerialize: serialize_ctrader_api_v1_StreamEvent,
    responseDeserialize: deserialize_ctrader_api_v1_StreamEvent,
  },
  onTrade: {
    path: '/ctrader_api.v1.SubscriptionService/OnTrade',
    requestStream: false,
    responseStream: true,
    requestType: ctrader_pb.Empty,
    responseType: ctrader_pb.StreamEvent,
    requestSerialize: serialize_ctrader_api_v1_Empty,
    requestDeserialize: deserialize_ctrader_api_v1_Empty,
    responseSerialize: serialize_ctrader_api_v1_StreamEvent,
    responseDeserialize: deserialize_ctrader_api_v1_StreamEvent,
  },
  onAccount: {
    path: '/ctrader_api.v1.SubscriptionService/OnAccount',
    requestStream: false,
    responseStream: true,
    requestType: ctrader_pb.Empty,
    responseType: ctrader_pb.StreamEvent,
    requestSerialize: serialize_ctrader_api_v1_Empty,
    requestDeserialize: deserialize_ctrader_api_v1_Empty,
    responseSerialize: serialize_ctrader_api_v1_StreamEvent,
    responseDeserialize: deserialize_ctrader_api_v1_StreamEvent,
  },
};

exports.SubscriptionServiceClient = grpc.makeGenericClientConstructor(SubscriptionServiceService, 'SubscriptionService');
var CapabilitiesService = exports.CapabilitiesService = {
  getCapabilities: {
    path: '/ctrader_api.v1.Capabilities/GetCapabilities',
    requestStream: false,
    responseStream: false,
    requestType: ctrader_pb.Empty,
    responseType: ctrader_pb.CapabilitiesReply,
    requestSerialize: serialize_ctrader_api_v1_Empty,
    requestDeserialize: deserialize_ctrader_api_v1_Empty,
    responseSerialize: serialize_ctrader_api_v1_CapabilitiesReply,
    responseDeserialize: deserialize_ctrader_api_v1_CapabilitiesReply,
  },
};

exports.CapabilitiesClient = grpc.makeGenericClientConstructor(CapabilitiesService, 'Capabilities');
