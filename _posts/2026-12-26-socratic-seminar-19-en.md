---
layout: post
type: socratic
title: "Socratic Seminar #19"
description: "A seminar on Lightning, sidechains, modern architectures, and Bitcoin development SDKs."
lang: en
translation_key: socratic-seminar-19
permalink: /en/2026-12-26-socratic-seminar-19
---

### **Program**

### **Welcome and introductions**

**Opening remarks: Zed**

- Welcome and introduction of participants
- Framing the question: can we build modern payment applications while ignoring Lightning and higher layers?
- Introduction to today's execution architectures and SDKs

### **First presentation: Beyond the base layer: Lightning, sidechains, and modern architectures**

**Speaker: CUBAKA BIRATO Israël**

**Layer 1 limitations and the need for an execution layer**

- The structural costs of Layer 1 (blocks every ~10 minutes, limited capacity) for everyday use
- The trade-offs among security, decentralization, speed, and liquidity across Layer 1, Layer 2, and sidechains
- Socratic question: what trade-offs do we accept when moving from L1 (final settlement) to Lightning or Liquid?

**A survey of architectures (Greenlight, Spark, Liquid, and alternatives)**

- **Greenlight**: cloud-hosted Lightning nodes (CLN) with private keys held locally by a signer; benefits and dependencies
- **Spark**: off-chain UTXO transfers (statechains) and Lightning interoperability; lessons from availability, operator transitions, signing thresholds, LSP liquidity, and the trust model
- **Liquid Network**: a federated sidechain (Strong Federations, ~60-second blocks), Confidential Transactions, issued assets, and swaps
- **Other approaches**: embedded nodes (LDK), Ark Protocol (vTXOs), Chaumian ecash (Fedimint, Cashu), and hosted or custodial channels
- Socratic question: how do we balance theoretical decentralization with the realities of mobile use?

### **Second presentation: Application ecosystem and SDK comparison (Breez SDK, BDK, LNDK, WDK)**

**Speaker: MUMBERE SALUMU Chrispin**

**Comparing development kits**

- **BDK (Bitcoin Dev Kit)**: on-chain Layer 1, descriptors, UTXOs, PSBTs, and Miniscript
- **LDK (Lightning Dev Kit)**: modular Rust implementation of an embedded or server-based Lightning node
- **LNDK (LND Dev Kit)**: modular tools and daemons for extending an existing LND node
- **Breez SDK (Nodeless)**: unified multi-engine API (Greenlight, Liquid, Spark) and swaps
- **WDK (Wallet Dev Kit)**: unified integration for self-custodial wallets (Bitcoin, Lightning, and stable assets)
- **Core Lightning / LND APIs**: backend infrastructure (gRPC / REST) for merchants, exchanges, and LSPs

**Complementarity, maturity, and technical discussion**

- Combining storage and savings (L1 / BDK) with instant payments (L2 / SDKs)
- Assessing infrastructure maturity and planning production fallback mechanisms
- Socratic question: do SDK abstractions come at the cost of understanding underlying transactions when something fails?
- Questions, answers, and outlook for 2027

---

### Venue

The event takes place at **Genesis Bar**

150, Av. Mayimoto, Kyeshero District  
Goma / North Kivu, DRC  
Landmark: DOCS Kyeshero Hospital

[Map](https://goo.gl/maps/6S79eh2rn5RK3BhEA)

---

### Announcements

We continue the Socratic Seminar series for Goma's developer community.  
Next meetup: **January 2027**

Sponsored by **Btrust**.

---

### Important reminders

- No photos, videos, or audio recordings.
- [Chatham House Rule](https://www.chathamhouse.org/about-us/chatham-house-rule)
- Suggest topics for our next seminar! [Where to find topics](/en/topics)
