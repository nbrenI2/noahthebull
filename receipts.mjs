// Read-only public feed. No wallet or dependencies required.
const mint = '8U4XNuWgReMshBmEME4QmSdPh5h8scgMv5CwBjqopump';
const response = await fetch('https://solanagenesis.io/api/gcat/status', {
  signal: AbortSignal.timeout(15000), redirect: 'error'
});
if (!response.ok) throw Error(`Status feed returned HTTP ${response.status}`);
const data = await response.json();
if (data.mint !== mint || data.launchStatus !== 'live' || data.walletSync !== 'current' || !data.walletPairs?.length) {
  throw Error('No current matched records for the expected GCAT mint');
}
function format(n, digits) {
  const s = n.toString().padStart(digits + 1, '0');
  return `${s.slice(0,-digits)}.${s.slice(-digits)}`;
}
const seen = new Set();
let spent = 0n, burned = 0n;
const records = data.walletPairs.map(({buy,burn,lamports,units}) => {
  for (const id of [buy,burn]) {
    if (typeof id !== 'string' || !/^[1-9A-HJ-NP-Za-km-z]{64,88}$/.test(id) || seen.has(id)) throw Error('Invalid or repeated signature');
    seen.add(id);
  }
  for (const n of [lamports,units]) {
    if (typeof n !== 'string' || !/^[1-9][0-9]{0,19}$/.test(n)) throw Error('Invalid amount');
  }
  spent += BigInt(lamports);
  burned += BigInt(units);
  return `${format(lamports,9)} SOL → ${format(units,6)} GCAT\nBuy  https://solscan.io/tx/${buy}\nBurn https://solscan.io/tx/${burn}`;
});
console.log(records.join('\n\n'));
console.log(`\n${records.length} matched pairs · ${format(spent,9)} SOL · ${format(burned,6)} GCAT burned`);
