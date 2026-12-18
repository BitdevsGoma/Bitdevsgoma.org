---
layout: post
type: socratic
title: "Socratic Seminar #5"
description: "A practical workshop on Bitcoin Script, multisig, and timelocks."
lang: en
translation_key: socratic-seminar-5
permalink: /en/2025-10-31-socratic-seminar-5
---

### Agenda

14:00–14:25: **Theory: Bitcoin spending conditions**

- Quick review: locking script (`scriptPubKey`) and unlocking script (`scriptSig`).
- Introduction to conditional scripts: multisig and timelocks.
- The principles behind `OP_CHECKMULTISIG`, `OP_CHECKLOCKTIMEVERIFY`, and `OP_IF` / `OP_ELSE` / `OP_ENDIF`.
- Why these scripts are fundamental to Bitcoin security and contracts.

14:25–14:45: **Setting up the regtest environment**

- Start a Bitcoin Core node in regtest mode.
- Create three separate wallets representing three participants (Alice, Bob, and Carol).
- Generate blocks and assign initial funds.
- Verify addresses and starting balances.

14:45–15:20: **Workshop 1: Creating and using a 2-of-3 multisig address**

- Generate the three public keys.
- Build a multisig script and create the corresponding P2SH address.
- Send funds to the multisig address.
- Create and sign a transaction requiring 2 of 3 signatures.
- Verify and execute the script in regtest.

15:20–15:50: **Workshop 2: Timelock — locking a transaction until a given time**

- Use `nLockTime` or `OP_CHECKLOCKTIMEVERIFY` to prevent spending before a specified block.
- Create a UTXO locked until a future block.
- Test spending before and after the specified block.
- Check the behavior with `getblockcount` and `sendrawtransaction`.

15:50–16:15: **Workshop 3: A mini Bitcoin Script “smart contract”**

- Write a conditional script: “If Alice signs, pay immediately; otherwise, Bob can recover the funds after 10 blocks.”
- Manually build the script using `OP_IF`, `OP_ELSE`, `OP_ENDIF`, `OP_CHECKSIG`, and `OP_CHECKLOCKTIMEVERIFY`.
- Run and validate the logic in regtest.

16:15–16:30: **Debate, Q&A, and outlook**

- Discussion of the evolution toward Taproot and Miniscript.
- Benefits of Schnorr signatures and simplified scripts.

---

### Location

The event takes place at **Genesis Bar**:

150, Av. Mayi Moto, Kyeshero, Goma, DRC

[Map](https://goo.gl/maps/6S79eh2rn5RK3BhEA)

---

### Announcements

We continue the Socratic Seminar series for Goma's developer community.  
Next meetup: **the last Friday of next month at Genesis Bar**.

---

### Important reminders

- No photos, videos, or audio recordings.
- [Chatham House Rule](https://www.chathamhouse.org/about-us/chatham-house-rule)
- Suggest topics for our next seminar! [Where to find topics](/en/topics)
