# ⚙️ Block Explorer and API Keys

### Block Explorers

{% tabs %}
{% tab title="Cronos Mainnet" %}
* **Cronos Explorer (Blockscout):** [https://blockscout.cronos.com/](https://blockscout.cronos.com/)
{% endtab %}

{% tab title="Testnet" %}
* **Cronos Testnet Explorer (Blockscout):** [https://cronos-testnet.blockscout.com/](https://cronos-testnet.blockscout.com/)
{% endtab %}
{% endtabs %}

[Blockscout](https://www.blockscout.com/) is the official block explorer for Cronos EVM. Use it to browse blocks, transactions, addresses and tokens, look up Cronos ID names, and verify smart contracts.

{% hint style="warning" %}
**The previous Cronos Explorer (`explorer.cronos.com`) will be sunset by the end of January 2027.** Blockscout will then be the official explorer for Cronos EVM. Before then:

* **API migration:** if your project uses the previous Cronos Explorer API (`explorer-api.cronos.org`), switch to the Blockscout API below.
* **Contract verification:** check that your contracts show as verified on Blockscout. If any don't, [verify them directly on Blockscout](contract-verification.md).
* **Links:** update any links to `explorer.cronos.com` in your dApp, docs and socials to Blockscout.
* **Data:** if you rely on data or exports from the previous explorer (e.g. CSV transaction history), save a copy before it is sunset.
{% endhint %}

### Explorer APIs

The main base URL for the Cronos Explorer API is the Blockscout **REST API**:

* Mainnet: `https://blockscout.cronos.com/api/v2`
* Testnet: `https://cronos-testnet.blockscout.com/api/v2`

Blockscout also offers an **Etherscan-compatible API**, used for contract verification (Hardhat, Foundry) and for Etherscan-style queries:

* Mainnet: `https://blockscout.cronos.com/api`
* Testnet: `https://cronos-testnet.blockscout.com/api`

Every Etherscan-compatible request needs `module` and `action` parameters. Opening the base URL on its own returns an error.

- Example: get the balance of an address (Etherscan-compatible API)

```bash
curl 'https://blockscout.cronos.com/api?module=account&action=balance&address={address}'
```

- Example: get a token's details (REST API)

```bash
curl 'https://blockscout.cronos.com/api/v2/tokens/{token_address}'
```

Because the Etherscan-compatible API follows the same `module` / `action` format as the previous Cronos Explorer API, most integrations only need the base URL changed.

### API Keys and Rate Limits

No API key is needed to use the Cronos Explorer API, including for contract verification.

Requests without an API key are rate limited per IP address, currently to **10 requests per second**. Each response includes `x-ratelimit-limit` and `x-ratelimit-remaining` headers so you can see how much headroom is left, and requests over the limit get a `429 Too Many Requests` response. For higher request volumes, use an API key (see below). See Blockscout's [API rate limits](https://docs.blockscout.com/rate-limits) for plans and per-endpoint credit costs.

#### Getting a Blockscout API key (optional)

An API key gives you higher rate limits. Keys are used with the Blockscout Multichain API (`api.blockscout.com`), which serves Cronos and other EVM chains through one endpoint.

1. Go to the [Blockscout Developer Portal](https://dev.blockscout.com/) and click **Get started**.

<figure><img src="../.gitbook/assets/blockscout-api-key-1-devportal.png" alt="Blockscout Developer Portal home page"><figcaption></figcaption></figure>

2. Log in with your email, Google or GitHub account, or click **Sign up** to create an account.

<figure><img src="../.gitbook/assets/blockscout-api-key-2-login.png" alt="Blockscout login page"><figcaption></figcaption></figure>

3. On the **Dashboard**, click **Create API key**. The dashboard also shows your plan, credit usage and API call history.

<figure><img src="../.gitbook/assets/blockscout-api-key-3-dashboard.png" alt="Blockscout Developer Portal dashboard"><figcaption></figcaption></figure>

4. Read and accept the Blockscout API Terms & Conditions.

<figure><img src="../.gitbook/assets/blockscout-api-key-4-terms.png" alt="Blockscout API Terms and Conditions dialog"><figcaption></figcaption></figure>

5. Enter an application name for the key, optionally set an expiration date, and click **Generate API key**.

<figure><img src="../.gitbook/assets/blockscout-api-key-5-new-key.png" alt="New API key dialog"><figcaption></figcaption></figure>

6. Copy the key and store it somewhere safe. It is only shown once, so copy it before closing the dialog.

<figure><img src="../.gitbook/assets/blockscout-api-key-6-copy-key.png" alt="Copy the new API key"><figcaption></figcaption></figure>

Pass the key as the `apikey` parameter, using Cronos's chain ID (`25`) in the URL:

```bash
curl 'https://api.blockscout.com/25/api/v2/addresses/{address}/transactions?apikey={api-key}'
```

{% hint style="info" %}
The 300 / 500 requests per minute limits described in the [FAQ](../cronos-chain-protocol/cronos-general-faq.md) apply to the public JSON-RPC endpoints (`evm.cronos.com` / `evm-t3.cronos.com`), not to the explorer API.
{% endhint %}

### API Documentation

See the [Blockscout API documentation](https://docs.blockscout.com/devs/apis) for the full list of endpoints.