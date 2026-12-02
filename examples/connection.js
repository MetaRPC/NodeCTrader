// Signs in with settings from environment variables, lets you choose a demo account, and always disconnects at the end.
const readline = require('node:readline/promises');
const { CTraderAccount } = require('../src/index.js');

async function signIn(account) {
  // Only the access token: a refresh token would be used up by the sign-in.
  if (process.env.CTRADER_ACCESS_TOKEN) return account.authenticateWithTokens(process.env.CTRADER_ACCESS_TOKEN);
  const started = await account.beginBrowserSignIn();
  console.log('Open this address in your own browser and allow access:\n' + started.authorizeUrl);
  await account.completeBrowserSignIn(started);
}

/** Shows the accounts and asks for one. Live accounts are refused. */
async function choose(accounts) {
  if (accounts.length === 0) throw new Error('This sign-in has no accounts.');
  accounts.forEach((a, i) => console.log(`${i + 1}: ${a.accountNumber} ${a.name} ${a.currency} ${a.live ? 'LIVE' : 'demo'}`));
  const input = readline.createInterface({ input: process.stdin, output: process.stdout });
  const closed = new Promise((_, reject) => input.once('close', () => reject(new Error('No account was chosen.'))));
  let answer;
  try { answer = await Promise.race([input.question('Which account (number in this list)? '), closed]); } finally { closed.catch(() => {}); input.close(); }
  const chosen = /^\d+$/.test(answer.trim()) ? accounts[Number(answer) - 1] : undefined;
  if (!chosen) throw new Error('No such account in the list.');
  if (chosen.live) throw new Error('This is a live account. The examples use demo accounts only.');
  return chosen;
}

/** Signs in, connects, runs `work(account)` and disconnects, also after an error or Ctrl+C. */
async function run(work) {
  // The API key comes from MRPC_API_KEY. Without one this is a trial of about 15 minutes.
  const account = new CTraderAccount({ grpcServer: process.env.MRPC_SERVER });
  if (account.isTrial) console.log('No MRPC_API_KEY: this is a short trial.');
  const stop = new AbortController();
  const interrupt = () => { console.log('Stopping...'); stop.abort(); };
  process.once('SIGINT', interrupt);
  try {
    await signIn(account);
    const chosen = await choose(account.accounts);
    await account.connect(chosen.accountId);
    await work(account, stop.signal);
  } catch (e) {
    console.error(e.code ?? e.name, e.message);
    process.exitCode = 1;
  } finally {
    process.removeListener('SIGINT', interrupt);
    // An open connection is billed until it is disconnected.
    for (const id of account.connectionIds) {
      await account.disconnect(id).catch((e) => {
        if (e.code === 'TERMINAL_INSTANCE_NOT_FOUND') return; // already closed
        process.exitCode = 1;
        console.error(`Connection ${id} could not be closed (${e.code}). It stays open and is billed until you disconnect it.`);
      });
    }
    account.close();
  }
}

module.exports = { run };
