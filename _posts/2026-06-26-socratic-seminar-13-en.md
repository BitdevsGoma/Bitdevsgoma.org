---
layout: post
type: socratic
title: "Socratic Seminar #13"
description: "A workshop on Lightning wallets, mobile payment apps, and TypeScript integrations."
lang: en
translation_key: socratic-seminar-13
permalink: /en/2026-06-26-socratic-seminar-13
---

### Agenda

**14:00–14:20: Theory — Understanding the Lightning Network and its role in Bitcoin**

**Introduction to the Lightning Network:**

- What the Lightning Network is and why it was created
- Differences between on-chain transactions and off-chain payments
- Payment channels and the routing network
- Benefits: speed, low cost, and scalability

**System architecture:**

- Interaction between Bitcoin L1 and Lightning L2
- The role of Lightning nodes
- Channels, liquidity, and payment routing
- Basic concepts: HTLCs (Hash Time-Locked Contracts)

**Modern use cases:**

- Instant payments in e-commerce
- Mobile micropayment applications
- Gaming, paid APIs, and IoT systems

**14:20–14:45: Lightning wallets, payments, and internal logic**

**Managing Lightning wallets:**

- Creating and managing Lightning-compatible wallets
- Opening and closing channels
- Managing inbound and outbound liquidity
- Comparing on-chain and off-chain transactions

**Building payments:**

- Creating Lightning invoices
- Sending and receiving instant payments
- Routing payments through the network
- Managing Lightning fees

**Simulation and testing:**

- Using a Lightning regtest / testnet environment
- Creating local nodes
- Simulating payments across multiple nodes
- Observing channel states

**14:45–15:15: Workshop 1 — Setting up a mobile Lightning application**

**Technology stack:**

- Mobile interface: React Native
- Server side: Node.js / TypeScript
- API interface: Next.js (API routes or server actions)

**Environment setup:**

- Configure the React Native mobile project
- Set up the TypeScript backend
- Integrate a Lightning node (local or testnet)
- Connect the backend API to a Lightning wallet

**First prototype:**

- Generate an invoice from the backend
- Display it in the mobile app
- Scan the QR code to pay
- Track the transaction status

**15:15–15:50: Workshop 2 — Real-time payments and the complete system**

**End-to-end Lightning payment flow:**

- Create an invoice on the backend
- Display and scan it on mobile
- Execute the payment through a Lightning node
- Confirm it instantly in the application

**Automation with TypeScript:**

- Payment management API
- Webhook confirmation
- Real-time synchronization with the mobile app
- Network error handling and retry logic

**System analysis:**

- Understand the full cycle: app → backend → Lightning node → network
- Monitor transactions
- Manage reliability and latency
- Apply best practices for mobile financial applications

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
