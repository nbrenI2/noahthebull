<img src="./noah.jpg" width="245" align="right" alt="Noah as a black bull in a baseball cap">

# NoahB · The NVIDIA Bull

**Building [Solana Genesis](https://solanagenesis.io) on Solana.**

The bull is Noah’s personal mascot. The work behind it started with a simple question: if two coins have the same name, how do you know which one a community actually launched?

Noah’s approach is to start with the mint, trace the original trading pair and give people receipts they can check themselves. This repo is a public introduction to that work, with a small tool you can run without a wallet.

<br clear="right">

## What you can try

- **[Explorer](https://solanagenesis.io/)** — Explore community launches and distinguish the original quote asset from later markets.
- **[Launchpad](https://solanagenesis.io/launchpad)** — Review a launch before approving it with your own wallet. Eligible SOLG launches offer a separate, optional creator-fee split.
- **[Genesis Cat](https://solanagenesis.io/gcat)** — Follow developer-wallet purchases matched to burns. Open both transactions to compare the GCAT amounts.

## Run the receipt reader

With Node.js 20 or newer, run this in the repository folder:

```sh
node receipts.mjs
```

It reads the public GCAT status feed, checks the official mint, rejects duplicate signatures and totals the matched records using integer arithmetic. It prints Solscan links for each purchase and burn. It summarizes the site's data, not an independent audit of Solana. These records alone don't establish the source of funds or automated execution.

## What comes next

Noah wants Genesis Cat to answer questions like “What changed since yesterday?” and link each answer to a transaction. That assistant is a goal, not a feature of this reader.

**$NOAH development pledge:** Noah plans to put 100% of any $NOAH creator fees he receives toward Solana Genesis development. This repository announces no mint and routes no fees.

The NVIDIA Bull is an independent community identity. NVIDIA does not sponsor or endorse this project. This is a public companion repo, not the full Solana Genesis application.
