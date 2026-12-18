# ⚖️ Contract Verification

In order to enable users and fellow developers to do their own research, it is imperative that you publish your smart contract code on the Cronos Explorer ([Blockscout](https://blockscout.cronos.com/)). This is called verifying your contracts.

Blockscout supports smart contract verification either through the web interface or programmatically via its API, Hardhat or Foundry (we recommend Hardhat or Foundry).



#### **Contract Verification Via Explorer Interface:**

To verify a contract in the browser, open the **Verify & publish contract** page:

* Mainnet: [https://blockscout.cronos.com/contract-verification](https://blockscout.cronos.com/contract-verification)
* Testnet: [https://cronos-testnet.blockscout.com/contract-verification](https://cronos-testnet.blockscout.com/contract-verification)

Enter the contract address, choose a license (optional), then choose a verification method (compiler type) and fill in the details it asks for.

<figure><img src="../.gitbook/assets/blockscout-verify-1-form.png" alt="Blockscout Verify and publish contract page"><figcaption></figcaption></figure>

Once verified, your contract appears in the list of verified contracts:

* Mainnet: [https://blockscout.cronos.com/verified-contracts](https://blockscout.cronos.com/verified-contracts)
* Testnet: [https://cronos-testnet.blockscout.com/verified-contracts](https://cronos-testnet.blockscout.com/verified-contracts)

<figure><img src="../.gitbook/assets/blockscout-verify-2-verified-contracts.png" alt="Verified contracts list on Blockscout"><figcaption></figcaption></figure>

The **Contract** tab on the contract's page then shows its source code, compiler settings, ABI and constructor arguments, and lets users read from and write to the contract.

<figure><img src="../.gitbook/assets/blockscout-verify-3-contract-details.png" alt="Verified contract details on Blockscout"><figcaption></figcaption></figure>

#### Contract Verification Via Explorer API:

The [Cronos Explorer](https://blockscout.cronos.com/) is powered by [Blockscout](https://github.com/blockscout/blockscout) and supports contract verification via the Blockscout Etherscan-compatible API. This allows you to verify contracts programmatically as part of your deployment script, without using the UI. No API key is required for verification.

**Step 1: Prepare your contract details**

Before calling the API, gather the following from your deployment:

* **Contract address**: the deployed contract address on Cronos EVM.
* **Contract name**: the name of the contract (e.g. `MyContract`).
* **Compiler version**: the full compiler version used to compile the contract, including the commit hash (e.g. `v0.8.23+commit.f704f362`). You can find it in `artifacts/build-info/*.json` (`solcLongVersion`) for Hardhat projects.
* **Constructor arguments**: ABI-encoded constructor arguments, if any.
* **Standard JSON input**: the JSON input used to compile the contract. See the [Solidity documentation](https://docs.soliditylang.org/en/latest/using-the-compiler.html#input-description) for the format. For Hardhat projects, the Standard JSON input is in `artifacts/build-info/*.json`.

**Step 2: Submit verification via API**

**Endpoint**

* Mainnet

```
POST https://blockscout.cronos.com/api
```

* Testnet

```
POST https://cronos-testnet.blockscout.com/api
```

**Parameters**

* `module` (required): set to `contract`.
* `action` (required): set to `verifysourcecode`.
* `contractname` (required): contract name, or source path and name (e.g. `contracts/MyContract.sol:MyContract`).
* `contractaddress` (required): deployed contract address.
* `compilerversion` (required): full compiler version (e.g. `v0.8.23+commit.f704f362`).
* `constructorArguments` (optional): ABI-encoded constructor arguments.
* `codeformat` (required): set to `solidity-standard-json-input`.
* `sourceCode` (required): the Standard JSON input as a string.

**Example**

{% code overflow="wrap" %}
```shell
curl --location 'https://blockscout.cronos.com/api' \
 --header 'Content-Type: application/x-www-form-urlencoded' \
 --data-urlencode 'module=contract' \
 --data-urlencode 'action=verifysourcecode' \
 --data-urlencode 'contractname={contractname}' \
 --data-urlencode 'contractaddress={contractaddress}' \
 --data-urlencode 'compilerversion={compilerversion}' \
 --data-urlencode 'constructorArguments={constructorArguments}' \
 --data-urlencode 'codeformat=solidity-standard-json-input' \
 --data-urlencode 'sourceCode={"language":"Solidity","sources":{"contracts/test.sol":{"content":"..."}},"settings":{"viaIR":true,"optimizer":{"enabled":true,"runs":1},"evmVersion":"paris","outputSelection":{"*":{"*":["evm.bytecode","evm.deployedBytecode","devdoc","userdoc","metadata","abi"]}}}}'
```
{% endcode %}

A successful response returns a GUID for checking the verification status:

```json
{
  "status": "1",
  "message": "OK",
  "result": "a1c52885-740d-4de5-9068-22001bde8307"
}
```

**Check verification status**

{% code overflow="wrap" %}
```shell
curl --request GET 'https://blockscout.cronos.com/api?module=contract&action=checkverifystatus&guid={guid}'
```
{% endcode %}

Possible responses:

* `Pending in queue`: the request is still being processed.
* `Pass - Verified`: the contract has been verified successfully.
* `Fail - Unable to verify`: verification failed. Check your source code and compilation settings.
* `Unknown UID`: the GUID was not recognised. Check that you are using the correct GUID from the verification response.

#### **Contract Verification Via Remix and Explorer:**

For contracts developed in Remix, follow the steps below to verify them on the Cronos Explorer:

1. Compile and deploy the contract in Remix.
2. Download the JSON file under `artifacts/build-info/`. The Standard JSON input is the `input` object in that file. Save it as its own `.json` file, and make sure it follows this [format](https://docs.soliditylang.org/en/latest/using-the-compiler.html#input-description). The same file's `solcLongVersion` field is the compiler version to select.
3. Open the **Verify & publish contract** page ([Mainnet](https://blockscout.cronos.com/contract-verification) / [Testnet](https://cronos-testnet.blockscout.com/contract-verification)), enter the contract address, choose **Solidity (Standard JSON input)** as the verification method, select the compiler version, upload the JSON file and submit.

#### **Contract Verification Via Foundry:**

{% content-ref url="framework-integration/foundry-integration.md" %}
[foundry-integration.md](framework-integration/foundry-integration.md)
{% endcontent-ref %}

#### **Contract Verification Via Hardhat 3:**

{% content-ref url="framework-integration/hardhat-3-integration.md" %}
[hardhat-3-integration.md](framework-integration/hardhat-3-integration.md)
{% endcontent-ref %}

#### **Contract Verification Via Hardhat 2:**

{% content-ref url="framework-integration/hardhat-2-integration.md" %}
[hardhat-2-integration.md](framework-integration/hardhat-2-integration.md)
{% endcontent-ref %}
