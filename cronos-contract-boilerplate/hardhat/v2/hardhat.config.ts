import * as dotenv from "dotenv";
dotenv.config();

import { HardhatUserConfig, task } from "hardhat/config";
import "@nomicfoundation/hardhat-toolbox";

const privateKey: string = <string>process.env.PRIVATE_KEY;
const accounts: string[] = privateKey ? [privateKey] : [];

task("accounts", "Prints the list of accounts", async (args, hre) => {
    const accounts = await hre.ethers.getSigners();

    for (const account of accounts) {
        console.log(account.address);
    }
});

const config: HardhatUserConfig = {
    networks: {
        hardhat: {},
        cronos: {
            url: "https://evm.cronos.com/",
            chainId: 25,
            accounts,
            gasPrice: 10100000000000,
        },
        cronosTestnet: {
            url: "https://evm-t3.cronos.com/",
            chainId: 338,
            accounts,
            gasPrice: 10100000000000,
        },
    },
    etherscan: {
        // Blockscout does not require an API key, but hardhat-verify needs a
        // non-empty value, so any placeholder string works.
        apiKey: {
            cronos: "empty",
            cronosTestnet: "empty",
        },
        customChains: [
            {
                network: "cronos",
                chainId: 25,
                urls: {
                    apiURL: "https://blockscout.cronos.com/api",
                    browserURL: "https://blockscout.cronos.com",
                },
            },
            {
                network: "cronosTestnet",
                chainId: 338,
                urls: {
                    apiURL: "https://cronos-testnet.blockscout.com/api",
                    browserURL: "https://cronos-testnet.blockscout.com",
                },
            },
        ],
    },
    sourcify: {
        enabled: false,
    },
    solidity: {
        version: "0.8.28",
        settings: {
            optimizer: {
                enabled: true,
                runs: 200,
            },
            evmVersion: "cancun",
        },
    },
};

export default config;
