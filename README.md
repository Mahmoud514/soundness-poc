# 🎉 Soundness POC - Airdrop

This project is a **Proof of Concept (POC)** demonstrating a simple **Airdrop Smart Contract** with a **React + Vite frontend**.  
Users can connect their wallet and claim tokens **only once**.  

---

## 📂 Project Structure

soundness-poc/
├─ contracts/
│ └─ AirdropToken.sol
├─ scripts/
│ └─ deploy.js
├─ frontend/
│ ├─ index.html
│ ├─ package.json
│ ├─ vite.config.js
│ └─ src/
│ ├─ App.jsx
│ ├─ main.jsx
│ └─ config.js
├─ hardhat.config.js
├─ package.json
├─ .env.example
└─ README.md



---

## ⚙️ Setup

### 1. Clone & Install (Backend - Hardhat)
```bash
git clone <repo-url>
cd soundness-poc
npm install


Copy .env.example → .env and update values:
⚠️ Use a test wallet (Sepolia ETH).

ALCHEMY_URL="https://eth-sepolia.g.alchemy.com/v2/YOUR_KEY"
PRIVATE_KEY="0xYOUR_TEST_PRIVATE_KEY"



🚀 Deploy Smart Contract

1. Compile
npx hardhat compile


2. Deploy
npx hardhat run scripts/deploy.js --network sepolia



Save the deployed contract address.

Copy the ABI from:

artifacts/contracts/AirdropToken.sol/AirdropToken.json


into:

frontend/abi/AirdropToken.json




Run Frontend (React + Vite)
1. Enter frontend folder


cd frontend


2. Install dependencies


npm install





3. Add contract address

Create a .env file inside frontend/:



VITE_CONTRACT_ADDRESS=0xYourDeployedContract



npm run dev


Open: 👉 http://localhost:5173





 Features

 Connect wallet (MetaMask).

 Claim Airdrop (one time per wallet).

 Transaction hash displayed after success.

 Minimal but production-ready structure to extend further.

 Tech Stack

Smart Contract: Solidity + Hardhat

Frontend: React 18 + Vite

Library: ethers.js v6

 Goal

This POC demonstrates the integration of a simple smart contract with a modern frontend.
It can be extended to support:

Whitelists

Token distribution logic

Dashboard with user history





























