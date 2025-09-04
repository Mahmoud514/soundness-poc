// SPDX-License-Identifier: MIT
pragma solidity ^0.8.24;


import "@openzeppelin/contracts/token/ERC20/ERC20.sol";
import "@openzeppelin/contracts/access/Ownable.sol";


/// @title Soundness Airdrop Token (POC)
/// @notice Anyone can claim exactly once. Owner doesn't need to pre-fund.
contract AirdropToken is ERC20, Ownable {
uint256 public immutable claimAmount;
mapping(address => bool) public claimed;


event Claimed(address indexed to, uint256 amount);


constructor(uint256 _claimAmount) ERC20("Soundness Airdrop Token", "SAT") Ownable(msg.sender) {
require(_claimAmount > 0, "amount=0");
claimAmount = _claimAmount;
}


/// @notice Mints `claimAmount` tokens to msg.sender if not claimed before
function claim() external {
require(!claimed[msg.sender], "Already claimed");
claimed[msg.sender] = true;
_mint(msg.sender, claimAmount);
emit Claimed(msg.sender, claimAmount);
}
}