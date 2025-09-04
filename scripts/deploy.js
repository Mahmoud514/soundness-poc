const { ethers } = require("hardhat");


async function main() {
const decimals = 18;
const amountHuman = process.env.CLAIM_AMOUNT || "100"; // 100 SAT by default
const claimAmount = ethers.parseUnits(amountHuman, decimals);


const Token = await ethers.getContractFactory("AirdropToken");
const token = await Token.deploy(claimAmount);
await token.waitForDeployment();


const addr = await token.getAddress();
console.log("AirdropToken deployed:", addr);
console.log("Claim amount:", amountHuman, "SAT");
}


main().catch((e) => {
console.error(e);
process.exit(1);
});