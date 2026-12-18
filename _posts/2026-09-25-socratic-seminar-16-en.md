---
layout: post
type: socratic
title: "Socratic Seminar #16"
description: "A hands-on guide to building, signing, and broadcasting Bitcoin transactions."
lang: en
translation_key: socratic-seminar-16
permalink: /en/2026-09-25-socratic-seminar-16
---

### Agenda

### **Bitcoin without magic: Build and sign your first transaction**

Every Bitcoin transaction is built from UTXOs that you can understand, control, and work with. After setting up our regtest environment in August, this session focuses on manually building a transaction: selecting UTXOs, defining outputs, calculating fees, signing it, and broadcasting it to a local network.

### **14:00–14:20: Bitcoin transaction fundamentals**

- What is a UTXO (Unspent Transaction Output)?
- The anatomy of a transaction: inputs, outputs, and witness
- How UTXO selection and change are handled
- Understanding transaction fees (sat/vByte)

### **14:20–14:45: Preparing the components in regtest**

- Inspect available UTXOs using RPC commands
- Set the destination address and amount
- Calculate transaction size and estimate fees
- Set a change address for the remainder

### **14:45–15:15: Workshop — Building and signing the transaction**

- Create an unsigned raw transaction (`createrawtransaction`)
- Decode and verify its JSON structure (`decoderawtransaction`)
- Cryptographically sign the transaction with private keys (`signrawtransactionwithwallet`)
- Inspect witness data and the unlocking script

### **15:15–15:50: Workshop — Broadcasting, mining, and verification**

- Broadcast the raw transaction to the local network (`sendrawtransaction`)
- Observe the transaction in the mempool before confirmation
- Mine a block to validate the transaction
- Review the confirmed transaction using RPC commands

The goal is simple: **every participant should be able to understand what happens behind a simple “Send” button, master the UTXO model, and assemble a Bitcoin transaction manually from start to finish.**

---

### Location

The event takes place at **Genesis Bar**:

150, Av. Mayimoto, Kyeshero District  
Goma / North Kivu, DRC  
Landmark: DOCS Kyeshero Hospital

[Map](https://goo.gl/maps/6S79eh2rn5RK3BhEA)

---

### Announcements

We continue the Socratic Seminar series for Goma's developer community.  
Next meetup: **Friday, September 25, 2026, from 14:00 to 16:00 at Genesis Bar**.

Sponsored by **Btrust**.

---

### Important reminders

- No photos, videos, or audio recordings.
- [Chatham House Rule](https://www.chathamhouse.org/about-us/chatham-house-rule)
- Suggest topics for our next seminar! [Where to find topics](/en/topics)
