import { ethers } from "hardhat";
import { SAFE_ADDR } from "./constants";

const PROXY_ADMIN_ADDRESSES = [
  "0x14159Bc766AF4879d67CBD6EB72Aa7A9235da269",
  "0x7d93C9Eb39c91cF78e78AaA99bD99AddcBE9A5aB",
  "0x7227Db25a11248B79Ef690FD5DE0E24E7CedcF9b",
  "0x68bB23a756a3B4389f4Ae0423389A2dE0255C76A",
  "0x395822dDe2Ff0dD205bA5Dc3662585F4F496757d",
  "0xa4447e9B2B1A7Ff38c6D0F80ea188E78bf75B817",
  "0xE2B0A088Fc93cAE15FC84C6545Cab1679979FB60",
];

const PROXY_ADMIN_ABI = [
  "function owner() view returns (address)",
  "function transferOwnership(address newOwner)",
];

async function main() {
  const [deployer] = await ethers.getSigners();

  if (!ethers.isAddress(SAFE_ADDR)) {
    throw new Error("SAFE_ADDR is not a valid address");
  }

  console.log("Signer:", await deployer.getAddress());
  console.log("New owner:", SAFE_ADDR);

  for (const proxyAdminAddress of PROXY_ADMIN_ADDRESSES) {
    if (!ethers.isAddress(proxyAdminAddress)) {
      throw new Error(`Invalid ProxyAdmin address: ${proxyAdminAddress}`);
    }

    const proxyAdmin = new ethers.Contract(
      proxyAdminAddress,
      PROXY_ADMIN_ABI,
      deployer
    );
    const currentOwner = await proxyAdmin.owner();

    if (ethers.getAddress(currentOwner) === ethers.getAddress(SAFE_ADDR)) {
      console.log(`${proxyAdminAddress}: already owned by Safe`);
      continue;
    }

    console.log(
      `${proxyAdminAddress}: transferring ownership from ${currentOwner}`
    );
    const tx = await proxyAdmin.transferOwnership(SAFE_ADDR);
    await tx.wait();
    console.log(`${proxyAdminAddress}: ownership transferred`);
  }
}

main()
  .then(() => process.exit(0))
  .catch((error) => {
    console.error(error);
    process.exit(1);
  });
