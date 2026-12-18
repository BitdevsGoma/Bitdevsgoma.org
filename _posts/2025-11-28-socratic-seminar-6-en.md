---
layout: post
type: socratic
title: "Socratic Seminar #6"
description: "An advanced workshop on multisig, timelocks, and conditional Bitcoin scripts."
lang: en
translation_key: socratic-seminar-6
permalink: /en/2025-11-28-socratic-seminar-6
---

### Agenda

14:00–14:20: **Advanced theory: Multisig and conditional scripts**

- Quick review: 2-of-3 multisig and timelocks.
- Introduction to conditional scripts combining multisig and timelocks.
- Practical scenario: “Two signatures before block X; otherwise, one alternative signature after block X.”

14:20–14:40: **Preparing the test environment**

- Start a Bitcoin Core node on a computer.
- Create three wallets representing three participants (Alice, Bob, and Carol).
- Generate blocks and assign initial funds.
- Verify balances and addresses.

14:40–15:25: **Workshop 1: In-depth 2-of-3 multisig**

- Create and combine public keys for a 2-of-3 multisig.
- Build a P2SH multisig address and send funds to it.
- Create and sign a multisig transaction.
- Verify and execute the complete transaction.

15:25–15:55: **Workshop 2: Multisig + timelock (mini-contract)**

- Build a script combining multisig and a timelock: “Two signatures before block X; otherwise, one signature from another participant after block X.”
- Simulate and test spending before and after the specified block.
- Validate the behavior with Bitcoin Core commands.

15:55–16:20: **Workshop 3: Advanced conditional script (mini smart contract)**

- Script: “If Alice signs, pay immediately; otherwise, after 5 blocks, Bob or Carol can recover the funds.”
- Manually build the script with `OP_IF`, `OP_ELSE`, `OP_ENDIF`, `OP_CHECKSIG`, and `OP_CHECKLOCKTIMEVERIFY`.
- Test the complete logic flow and validate it.

16:20–16:30: **Debate, Q&A, and outlook**

- Discussion of Taproot and Miniscript.
- Benefits of Schnorr signatures for multisig and complex contracts.
- Real-world applications: safeguards, escrow, and simplified DAOs.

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
