# Table of contents

## Introduction

* [📖 Introduction](README.md)
* [📝 Network Specifications](introduction/introduction.md)
* [🏠 Faucets and Community](introduction/architecture.md)

## FOR USERS

* [🔥 Crypto Wallets](for-users/crypto-wallets.md)
* [🌉 Bridges](for-users/bridge/README.md)
  * [Centralized Exchanges: Crypto.com App Deposit & Withdrawal](for-users/bridge/cdcapp.md)
  * [Centralized Exchanges: Crypto.com Exchange Deposit & Withdrawal](for-users/bridge/cdcex.md)
  * [IBC (Cronos POS Chain, other Cosmos chains)](for-users/bridge/other_chain.md)
  * [Cronos Bridge Web App](for-users/bridge/webapp.md)
  * [Ethereum ↔ Cronos EVM bridging](for-users/bridge/independent-bridges.md)
  * [Bridge FAQs](for-users/bridge/bridge-faqs.md)
  * [FAQs for Bridge transfers](for-users/faq.md)
  * [FAQs for transactions from/to centralized exchanges](for-users/bridge/faqs-for-erc20-only-transaction-support.md)
* [💡 Usage and Troubleshooting](for-users/usage-and-troubleshooting.md)
* [🦊 MetaMask Configuration](for-users/metamask.md)
* [🦁 Brave Wallet](for-users/brave-wallet.md)
* [🚰 Testnet Faucet](for-users/testnet-faucet.md)
* [💡 Tips & FAQs](for-users/tips-and-faqs.md)
* [👮 Key Principles for Wallet Security](for-users/key-principles-for-wallet-security.md)

## FOR NODE HOSTS

* [📔 Running Nodes in Cronos EVM Mainnet](for-node-hosts/cronos-mainnet/README.md)
  * [Upgrade Guide](for-node-hosts/cronos-mainnet/upgrade-guide/README.md)
    * [The "Huygen" upgrade guide (v0.6.\* to v0.7.\*)](for-node-hosts/cronos-mainnet/upgrade-guide/huygen.md)
    * [The "v0.7.0-hotfix" upgrade guide (v0.7.\* to v0.8.\*)](for-node-hosts/cronos-mainnet/upgrade-guide/huygen-1.md)
    * [The "Galileo" upgrade guide (v0.8.\* to v1.0.\*)](for-node-hosts/cronos-mainnet/upgrade-guide/huygen-2.md)
    * [The "Titan" upgrade guide (v1.0.\* to v1.1.0)](for-node-hosts/cronos-mainnet/upgrade-guide/huygen-3.md)
    * [The "v1.2" upgrade guide (v1.1.\* to v1.2.0)](for-node-hosts/cronos-mainnet/upgrade-guide/the-v1.2-upgrade-guide-v1.1.-to-v1.2.0.md)
    * [The "v1.3" upgrade guide (v1.2.\* to v1.3.0)](for-node-hosts/cronos-mainnet/upgrade-guide/the-v1.3-upgrade-guide-v1.2.-to-v1.3.0.md)
    * [The "v1.4" Pallene upgrade guide (v1.3.\* to v1.4.1)](for-node-hosts/cronos-mainnet/upgrade-guide/the-v1.4-pallene-upgrade-guide-v1.3.-to-v1.4.1.md)
    * [The "v1.5" Smarturn upgrade guide (v1.4.\* to v1.5.1)](for-node-hosts/cronos-mainnet/upgrade-guide/the-v1.5-smarturn-upgrade-guide-v1.4.-to-v1.5.1.md)
    * [The "v1.6" upgrade guide (v1.5.\* to v1.6.1)](for-node-hosts/cronos-mainnet/upgrade-guide/the-v1.6-upgrade-guide-v1.5.-to-v1.6.1.md)
    * [The "v1.7" upgrade guide (v1.6.1 to v1.7.0)](for-node-hosts/cronos-mainnet/upgrade-guide/the-v1.7-upgrade-guide-v1.6.1-to-v1.7.0.md)
  * [Patching Unlucky & Duplicate Tx](for-node-hosts/cronos-mainnet/patching-unlucky-tx.md)
  * [debug\_trace Methods - Gas Simulation Bug (Fixed in v1.7.8)](for-node-hosts/cronos-mainnet/debug_trace-methods-gas-simulation-bug-fixed-in-v1.7.8.md)
* [📓 Running Nodes in Cronos EVM Testnet](for-node-hosts/cronos-testnet.md)
* [📒 Running Nodes With Cronos EVM Snapshots](for-node-hosts/cronos-evm-snapshots/README.md)
  * [Cronos Native Snapshots](for-node-hosts/cronos-evm-snapshots/cronos-native-snapshots.md)
  * [Snapshot Downloader](for-node-hosts/cronos-evm-snapshots/snapshot-downloader.md)
  * [Quicksync](for-node-hosts/cronos-evm-snapshots/quicksync.md)
  * [State Sync](for-node-hosts/cronos-evm-snapshots/state-sync.md)
  * [Public Node](for-node-hosts/cronos-evm-snapshots/public-node.md)
  * [KSYNC](for-node-hosts/cronos-evm-snapshots/ksync/README.md)
    * [Cosmovisor Setup](for-node-hosts/cronos-evm-snapshots/ksync/cosmovisor-setup.md)
* [Set Up a Local Devnet](for-node-hosts/set-up-a-local-devnet/README.md)
  * [Single-node Devnet](for-node-hosts/set-up-a-local-devnet/single-node-devnet.md)
  * [Multi-validator Devnet](for-node-hosts/set-up-a-local-devnet/multi-validator-devnet.md)
* [🔊 Other Ways To Run Nodes](for-node-hosts/running-nodes/README.md)
  * [Local State Sync](for-node-hosts/running-nodes/local-state-sync.md)
  * [Cronosd build with Nix](for-node-hosts/running-nodes/cronosd-build-with-nix.md)
  * [VersionDB](for-node-hosts/running-nodes/versiondb.md)
  * [MemIAVL](for-node-hosts/running-nodes/memiavl.md)
  * [Hardware Specification](for-node-hosts/running-nodes/hardware-specification.md)
  * [Binary Installation](for-node-hosts/running-nodes/binary-installation.md)
  * [Genesis Synchronization](for-node-hosts/running-nodes/genesis-synchronization.md)
  * [Devnet](for-node-hosts/running-nodes/local-devnet.md)
  * [Monitoring: Prometheus metrics](for-node-hosts/running-nodes/monitoring-prometheus-metrics.md)
* [📑 Best Practices](for-node-hosts/cronos-node-best-practises.md)
* [⛓️ Cronosd](for-node-hosts/cli.md)

## FOR DAPP DEVELOPERS

* [✈️ 5-Minute Quick Start with Remix IDE](for-dapp-developers/5-minute-quick-start-with-remix-ide.md)
* [⚙️ Block Explorer and API Keys](for-dapp-developers/block-explorer-and-api-keys.md)
* [🏢 Framework Integration](for-dapp-developers/framework-integration/README.md)
  * [Foundry Integration](for-dapp-developers/framework-integration/foundry-integration.md)
  * [Hardhat 3 Integration](for-dapp-developers/framework-integration/hardhat-3-integration.md)
  * [Hardhat 2 Integration](for-dapp-developers/framework-integration/hardhat-2-integration.md)
  * [Truffle](for-dapp-developers/framework-integration/truffle.md)
* [📃 Token Contracts](for-dapp-developers/token-contracts/README.md)
  * [Foundry Boilerplate](for-dapp-developers/token-contracts/foundry-boilerplate.md)
  * [Hardhat 3 Boilerplate](for-dapp-developers/token-contracts/hardhat-3-boilerplate.md)
  * [Hardhat 2 Boilerplate](for-dapp-developers/token-contracts/hardhat-2-boilerplate.md)
* [⚖️ Contract Verification](for-dapp-developers/contract-verification.md)
* [⚒️ Best Practices](for-dapp-developers/defi-practice.md)
* [⚙️ Dev Tools & Integrations](for-dapp-developers/dev-tools-and-integrations/README.md)
  * [All Dev Tools & Integrations](for-dapp-developers/useful-projects-on-cronos/overview-of-dev-tools-and-integrations.md)
  * [Oracles: Chainlink](for-dapp-developers/dev-tools-and-integrations/oracles-chainlink.md)
  * [Oracles: Band](for-dapp-developers/useful-projects-on-cronos/band-protocol.md)
  * [Oracles: Pyth](for-dapp-developers/dev-tools-and-integrations/pyth.md)
  * [Account Abstraction](for-dapp-developers/dev-tools-and-integrations/account-abstraction-experimental.md)
  * [Banxa](for-dapp-developers/useful-projects-on-cronos/banxa.md)
  * [Blockdaemon](for-dapp-developers/dev-tools-and-integrations/blockdaemon.md)
  * [Chainstack](for-dapp-developers/dev-tools-and-integrations/chainstack.md)
  * [Caldera](for-dapp-developers/dev-tools-and-integrations/caldera.md)
  * [DWELLIR](for-dapp-developers/dev-tools-and-integrations/caldera-1.md)
  * [GetBlock](for-dapp-developers/dev-tools-and-integrations/getblock.md)
  * [GoldRush](for-dapp-developers/useful-projects-on-cronos/covalent.md)
  * [Cronos Safe](for-dapp-developers/useful-projects-on-cronos/cronos-safe.md)
  * [Flair](for-dapp-developers/dev-tools-and-integrations/flair.md)
  * [Google Bigquery](for-dapp-developers/dev-tools-and-integrations/google-bigquery.md)
  * [AWS S3 - Cronos EVM Public Dataset](for-dapp-developers/dev-tools-and-integrations/aws-s3-cronos-evm-public-dataset.md)
  * [Moralis](for-dapp-developers/useful-projects-on-cronos/moralis.md)
  * [RockX](for-dapp-developers/dev-tools-and-integrations/rockx.md)
  * [Secret Network](for-dapp-developers/dev-tools-and-integrations/secret-network.md)
  * [SubQuery](for-dapp-developers/dev-tools-and-integrations/subquery.md)
  * [Witnet](for-dapp-developers/useful-projects-on-cronos/witnet.md)
* [💻 dApp Creation](for-dapp-developers/chain-integration/README.md)
  * [JSON-RPC methods](for-dapp-developers/chain-integration/json-rpc.md)
  * [Token Contract Addresses](for-dapp-developers/chain-integration/token-contract-addresses.md)
  * [Free and commercial RPC endpoints](for-dapp-developers/chain-integration/public-rpc-endpoints.md)
  * [Wallet integrations](for-dapp-developers/chain-integration/web-extension-integration.md)
  * [Web3-wallet](for-dapp-developers/chain-integration/web3-wallet.md)
* [🔃 Cronos IBC Bridge Activity API](for-dapp-developers/cronos-ibc-bridge-activity-api.md)
* [⏰ Cronos EVM: Differences from Ethereum](for-dapp-developers/cronos-evm-differences-from-ethereum/README.md)
  * [Address Conversion](for-dapp-developers/cronos-evm-differences-from-ethereum/adress-conversion.md)
  * [Gas Mechanics](for-dapp-developers/cronos-evm-differences-from-ethereum/gas-mechanics.md)
  * [EVM Opcode: COINBASE](for-dapp-developers/cronos-evm-differences-from-ethereum/evm-opcode-coinbase.md)
  * [EVM Opcode: DIFFICULTY / PREVRANDAO](for-dapp-developers/cronos-evm-differences-from-ethereum/evm-opcode-difficulty-prevrandao.md)
  * [EIP-4844 Blob Transactions](for-dapp-developers/cronos-evm-differences-from-ethereum/eip-4844-blob-transactions.md)
  * [JSON-RPC: Batch Request Limits](for-dapp-developers/cronos-evm-differences-from-ethereum/json-rpc-batch-request-limits.md)
* [Crypto.com AI Agent SDK](for-dapp-developers/crypto.com-ai-agent-sdk.md)
* [💡 Founder FAQs](for-dapp-developers/founder-faqs.md)
* [🏅 Hacker's Getting Started Resources](for-dapp-developers/hacker-resources.md)
* [📃 Smart Contracts](for-dapp-developers/cronos-smart-contract/README.md)
  * [Contract Verification Export: Cronoscan To Cronos Explorer](for-dapp-developers/cronos-smart-contract/contract-verification-export-cronoscan-to-cronos-explorer.md)
  * [Contract Verification Export: Etherscan To Cronos Explorer](for-dapp-developers/cronos-smart-contract/contract-verification-export-etherscan-to-cronos-explorer.md)

## Block Explorers

```yaml
hidden: true
```

* [Cronos Explorer](https://blockscout.cronos.com)

## CRONOS CHAIN PROTOCOL

```yaml
hidden: true
```

* [Chain ID and Address Format](cronos-chain-protocol/chain-id.md)
* [Cronos General FAQ](cronos-chain-protocol/cronos-general-faq.md)
* [Genesis](cronos-chain-protocol/genesis_file.md)
* [Modules](cronos-chain-protocol/module_overview/README.md)
  * [module\_bank](cronos-chain-protocol/module_overview/module_bank.md)
  * [module\_distribution](cronos-chain-protocol/module_overview/module_distribution.md)
  * [module\_slashing](cronos-chain-protocol/module_overview/module_slashing.md)
  * [module\_feemarket](cronos-chain-protocol/module_overview/module_feemarket.md)
  * [Module Account Addresses](cronos-chain-protocol/module_overview/module-account-addresses.md)
* [Chain Details](cronos-chain-protocol/chain-details/README.md)
  * [List of parameters](cronos-chain-protocol/chain-details/parameters.md)
  * [Technical glossary](cronos-chain-protocol/chain-details/technical-glossary.md)
  * [Protocol Documentation](cronos-chain-protocol/chain-details/cosmos-grpc-docs.md)
* [Common IBC Commands](cronos-chain-protocol/common-ibc-commands.md)

## Cronos X402 Facilitator

```yaml
hidden: true
```

* [Introduction](cronos-x402-facilitator/introduction.md)
* [How It Works](cronos-x402-facilitator/how-it-works.md)
* [API Reference](cronos-x402-facilitator/api-reference.md)
* [Quick Start for Buyers](cronos-x402-facilitator/quick-start-for-buyers.md)
* [Quick Start for Sellers](cronos-x402-facilitator/quick-start-for-sellers.md)
* [Resources & Next Steps](cronos-x402-facilitator/resources-and-next-steps.md)

## AMBASSADORS

* [💫 Start Here](ambassadors/start-here.md)
* [🎓 About the Ambassador Program](ambassadors/about-the-ambassador-program.md)
* [🤝 Ambassador List](ambassadors/ambassador-list.md)
* [🎖️ Hall Of CROwns](ambassadors/hall-of-crowns.md)
* [🧠 Essential Links and Info](ambassadors/essential-links-and-info.md)
* [🚀 Program Overview](ambassadors/program-overview.md)
* [🏎️ Contribution Tracks](ambassadors/contribution-tracks.md)
* [🏆 Ranks & Benefits](ambassadors/ranks-and-benefits.md)
* [🧑‍🚀 Missions & XP](ambassadors/missions-and-points.md)
* [📖 Rules & Code of Conduct](ambassadors/rules-and-code-of-conduct.md)

## Brand Kit

```yaml
hidden: true
```

* [Brand Kit](brand-kit/brand-kit.md)
