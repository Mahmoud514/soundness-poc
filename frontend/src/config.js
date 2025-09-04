// Paste your deployed contract address here after running deploy
export const CONTRACT_ADDRESS = import.meta.env.VITE_CONTRACT_ADDRESS || "0xYourDeployedAddress";




// If you change networks, set the right chainId here (Sepolia = 11155111)
export const CHAIN_ID = 11155111;




export const ABI = [
{
"inputs": [
{
"internalType": "uint256",
"name": "_claimAmount",
"type": "uint256"
}
],
"stateMutability": "nonpayable",
"type": "constructor"
},
{
"anonymous": false,
"inputs": [
{ "indexed": true, "internalType": "address", "name": "to", "type": "address" },
{ "indexed": false, "internalType": "uint256", "name": "amount", "type": "uint256" }
],
"name": "Claimed",
"type": "event"
},
{
"inputs": [],
"name": "claim",
"outputs": [],
"stateMutability": "nonpayable",
"type": "function"
},
{
"inputs": [],
"name": "claimAmount",
"outputs": [ { "internalType": "uint256", "name": "", "type": "uint256" } ],
"stateMutability": "view",
"type": "function"
},
{
"inputs": [ { "internalType": "address", "name": "", "type": "address" } ],
"name": "claimed",
"outputs": [ { "internalType": "bool", "name": "", "type": "bool" } ],
"stateMutability": "view",
"type": "function"
},
// ERC20 minimal
{ "inputs": [], "name": "name", "outputs": [{"internalType":"string","name":"","type":"string"}], "stateMutability": "view", "type": "function" },
{ "inputs": [], "name": "symbol", "outputs": [{"internalType":"string","name":"","type":"string"}], "stateMutability": "view", "type": "function" },
{ "inputs": [], "name": "decimals", "outputs": [{"internalType":"uint8","name":"","type":"uint8"}], "stateMutability": "view", "type": "function" },
{ "inputs": [{"internalType":"address","name":"","type":"address"}], "name": "balanceOf", "outputs": [{"internalType":"uint256","name":"","type":"uint256"}], "stateMutability": "view", "type": "function" },
];