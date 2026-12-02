// Balance and a quote: node examples/quickstart.js
const { CTraderService } = require('../src/index.js');
const { run } = require('./connection.js');

run(async (account) => {
  const summary = await account.accountSummary();
  console.log(`balance ${summary.balance ?? 'not available'} ${summary.currency}, equity ${summary.equity ?? 'not available'}`);
  const { bid, ask } = await new CTraderService(account).quote(process.env.SYMBOL || 'EURUSD');
  console.log(`bid ${bid ?? 'not available'}, ask ${ask ?? 'not available'}`);
});
