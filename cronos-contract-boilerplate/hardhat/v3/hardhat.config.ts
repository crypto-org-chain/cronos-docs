import "dotenv/config";
import hardhatToolboxViem from "@nomicfoundation/hardhat-toolbox-viem";
import { configVariable, defineConfig } from "hardhat/config";
import hardhatVerify from "@nomicfoundation/hardhat-verify";

const networkArg = process.argv[process.argv.indexOf('--network') + 1] ?? 'hardhat';
console.log('Network:', networkArg);

export default defineConfig({
    plugins: [hardhatToolboxViem, hardhatVerify,],
    solidity: {
        profiles: {
            default: {
                version: "0.8.28",
            },
            production: {
                version: "0.8.28",
                settings: {
                    optimizer: {
                        enabled: true,
                        runs: 200,
                    },
                },
            },
        },
    },
    networks: {
        cronos: {
            type: "http",
            chainType: "l1",
            url: "https://evm.cronos.com/",
            chainId: 25,
            accounts: [configVariable("PRIVATE_KEY")],
            gasPrice: 10100000000000,
        },
        cronosTestnet: {
            type: "http",
            chainType: "l1",
            url: "https://evm-t3.cronos.com/",
            chainId: 338,
            accounts: [configVariable("PRIVATE_KEY")],
            gasPrice: 10100000000000,
        },
    },
    chainDescriptors: {
        25: {
            name: "cronos",
            blockExplorers: {
                blockscout: {
                    name: "Cronos Explorer",
                    url: "https://blockscout.cronos.com",
                    apiUrl: "https://blockscout.cronos.com/api",
                },
            },
        },
        338: {
            name: "cronosTestnet",
            blockExplorers: {
                blockscout: {
                    name: "Cronos Explorer Testnet",
                    url: "https://cronos-testnet.blockscout.com",
                    apiUrl: "https://cronos-testnet.blockscout.com/api",
                },
            },
        },
    },
    verify: {
        blockscout: {
            enabled: true,
        },
        etherscan: {
            enabled: false,
        },
        sourcify: {
            enabled: false,
        },
    },
});
