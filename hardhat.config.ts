import "@nomicfoundation/hardhat-ethers";
import "@openzeppelin/hardhat-upgrades";
import "@nomicfoundation/hardhat-verify";
import "@typechain/hardhat";
import "@typechain/hardhat";
import "hardhat-gas-reporter";
import "@nomicfoundation/hardhat-chai-matchers";
import { HardhatUserConfig } from "hardhat/types/config";
import "solidity-coverage";
import { config as dotEnvConfig } from "dotenv";
dotEnvConfig();

const SIGNER_PRIVATE_KEY = process.env.SIGNER_PRIVATE_KEY || "";
const ETHERSCAN_API_KEY = process.env.ETHERSCAN_API_KEY || "";
const GAS_REPORT_ENABLED = process.env.GAS_REPORT === "true" || false;
const accounts = SIGNER_PRIVATE_KEY ? [SIGNER_PRIVATE_KEY] : undefined;

const config: HardhatUserConfig = {
  solidity: {
    version: "0.8.22",
    settings: {
      optimizer: {
        enabled: true,
        runs: 50,
      },
    },
  },
  paths: {
    tests: "./test",
  },
  networks: {
    hardhat: {
      chainId: 1337,
      initialDate: "2025-02-02T15:00:00Z",
    },
    baseSepolia: {
      chainId: 84532,
      url:
        process.env.BASE_SEPOLIA_RPC_URL ||
        "https://base-sepolia.gateway.tenderly.co",
      accounts,
    },
    base: {
      chainId: 8453,
      url: process.env.BASE_RPC_URL || "https://base.gateway.tenderly.co",
      accounts,
    },
  },
  gasReporter: {
    offline: true,
    enabled: GAS_REPORT_ENABLED,
    currency: "EUR",
    token: "ETH",
    L2: "base",
    trackGasDeltas: true,
    etherscan: ETHERSCAN_API_KEY,
  },
  mocha: {
    timeout: 480000,
    parallel: false,
  },
  etherscan: {
    apiKey: ETHERSCAN_API_KEY,
    customChains: [
      {
        network: "baseSepolia",
        chainId: 84532,
        urls: {
          apiURL: "https://api-sepolia.basescan.org/api",
          browserURL: "https://sepolia.basescan.org",
        },
      },
      {
        network: "base",
        chainId: 8453,
        urls: {
          apiURL: "https://api.basescan.org/api",
          browserURL: "https://basescan.org",
        },
      },
    ],
  },
  sourcify: {
    enabled: true,
  },
};

export default config;
//require("hardhat-contract-sizer");
