import { ethers } from "hardhat";
import { SAFE_ADDR } from "./constants";

const PROXY_ADMIN_ADDRESSES = [
  "0x07711aAF642F98de6b6D4cBA319F411fdf8a1514",
  "0x7729B763a8769BDA1cf42dA722E7D2fAca3bea05",
  "0xBb9Ce2500f27aC85a76E8f9eB987DD1C4808d242",
  "0xC604d317551d1F5E5d8d7750e9FE1444796C4093",
  "0x1dB1e246395641fDBFf90411078b1b80Ae99Ad5b",
  "0xc3d1F7DC3e5866f6aDdE797d2599291B7Ea18D49",
  "0x41de5D51954bA29F9F39B52b6e6e75F65a8dcAE2",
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
