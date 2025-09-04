import { useEffect, useMemo, useState } from 'react';
setProvider(prov);
}, []);


async function connect() {
if (!provider) return alert('Install MetaMask');
const accs = await provider.send('eth_requestAccounts', []);
const s = await provider.getSigner();
const net = await provider.getNetwork();
setSigner(s);
setAddress(accs[0]);
setNetworkOk(Number(net.chainId) === Number(CHAIN_ID));
if (Number(net.chainId) !== Number(CHAIN_ID)) {
try {
await window.ethereum.request({
method: 'wallet_switchEthereumChain',
params: [{ chainId: '0x' + CHAIN_ID.toString(16) }],
});
setNetworkOk(true);
} catch (e) {
console.warn('Network switch rejected', e);
}
}
await refreshBalance(s);
}


async function refreshBalance(s = signer) {
if (!s || !contract) return;
const me = await s.getAddress();
const bal = await contract.balanceOf(me);
setBalance(ethers.formatUnits(bal, 18));
}


async function claim() {
if (!contract) return alert('Connect first');
try {
setClaiming(true);
const tx = await contract.claim();
setTxHash(tx.hash);
await tx.wait();
await refreshBalance();
alert('Claimed!');
} catch (e) {
console.error(e);
alert(e?.shortMessage || e?.message || 'Tx failed');
} finally {
setClaiming(false);
}
}


return (
<div style={{
maxWidth: 480, margin: '40px auto', padding: 24, border: '1px solid #eee', borderRadius: 16,
fontFamily: 'ui-sans-serif, system-ui, -apple-system, Segoe UI, Roboto, Ubuntu'
}}>
<h2>Soundness POC — Airdrop</h2>
<p style={{opacity: 0.7}}>Claim once and get test tokens (SAT).</p>


<button onClick={connect} style={{padding: '10px 16px', borderRadius: 12, cursor: 'pointer'}}>
{address ? 'Connected' : 'Connect Wallet'}
</button>


<div style={{marginTop: 16}}>
<div><b>Address:</b> {address || '-'}</div>
<div><b>Contract:</b> {CONTRACT_ADDRESS}</div>
<div><b>Chain OK:</b> {networkOk ? 'Yes' : 'No'}</div>
<div><b>Your SAT balance:</b> {balance}</div>
</div>


<button onClick={claim} disabled={!address || !networkOk || claiming}
style={{marginTop: 16, padding: '10px 16px', borderRadius: 12, cursor: 'pointer'}}>
{claiming ? 'Claiming…' : 'Claim Airdrop'}
</button>


{txHash && (
<div style={{marginTop: 16}}>
<div><b>TX:</b> {txHash}</div>
</div>
)}


<p style={{marginTop: 24, fontSize: 12, opacity: 0.7}}>
Tip: If claim fails with "Already claimed", try a different wallet.
</p>
</div>
);
}