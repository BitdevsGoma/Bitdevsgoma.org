---
layout: post
type: socratic
title: "Socratic Seminar #11"
description: "A local regtest workshop for building and testing a Lightning network."
lang: en
translation_key: socratic-seminar-11
permalink: /en/2026-04-24-socratic-seminar-11
---

### Agenda

**14:00–14:20: Theory — Understanding regtest and local Lightning architecture**

**Introduction to regtest:**

- An isolated, controlled Bitcoin environment
- No real-world value and freedom to experiment
- Its role in Lightning development and testing

**Overall architecture:**

- How Bitcoin Core works in regtest mode
- Interaction with LND or Core Lightning
- Nodes, blocks, and private-chain logic

**Local Lightning fundamentals:**

- Creating wallets and managing keys
- Requirements for payment channels
- The role of blocks in transaction activation

**14:20–14:45: Channels, blocks, and simulation logic**

**Channel mechanics:**

- Opening and closing local channels
- Initial funding and locking funds
- Channel state in a simulated environment

**Block production:**

- Manually generating blocks in regtest
- Confirming transactions immediately
- Accelerating test cycles

**Simulating the Lightning Network:**

- Creating several local nodes
- Payment paths between nodes
- Observing liquidity flows

**14:45–15:15: Workshop 1 — Setting up a complete Lightning node in regtest**

**Environment setup:**

- Run Bitcoin Core in regtest mode
- Configure the local network

**Lightning deployment:**

- Start LND or Core Lightning
- Connect to the local Bitcoin node
- Initialize wallets

**First tests:**

- Generate blocks
- Verify connections
- Inspect logs and network status

**15:15–15:50: Workshop 2 — Channels, payments, and a complete simulation**

**Opening the local Lightning Network:**

- Create channels between nodes
- Allocate inbound and outbound liquidity
- Validate channel states

**Payment simulation:**

- Generate invoices
- Execute Lightning payments
- Propagate transactions across the local network

**System analysis:**

- Observe payment routes
- See how channels behave in real time
- Understand the full cycle: block → channel → payment → confirmation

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
