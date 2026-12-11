import { ethers } from "hardhat";
import { SAFE_ADDR } from "../configs/constants";

async function main() {
  const [deployer] = await ethers.getSigners();

  const ERC20MockFactory = await ethers.getContractFactory(
    "ERC20Mock",
    deployer
  );
  const ERC20MockContract = await ERC20MockFactory.deploy();
  await ERC20MockContract.waitForDeployment();
  const tokenAddress = await ERC20MockContract.getAddress();
  console.log("ERC20Mock deployed to:", tokenAddress);

  const mintTx = await ERC20MockContract.mint(SAFE_ADDR, "500000000000"); // 500k tokens
  await mintTx.wait();
  console.log("Minted 500k tokens to", SAFE_ADDR);
}

main()
  .then(() => process.exit(0))
  .catch((error) => {
    console.error(error);
    process.exit(1);
  });
