---
layout: post
type: socratic
title: "Socratic Seminar #9"
description: "A hands-on introduction to LNbits, Lightning APIs, and payment applications."
lang: en
translation_key: socratic-seminar-9
permalink: /en/2026-02-27-socratic-seminar-9
---

### Agenda

14:00–14:20: **Theory: LNbits architecture and model**

**Lightning challenges at the application layer:**

- Channel management
- Inbound and outbound liquidity
- Multi-wallet management
- Security and permissions

**LNbits architecture:**

- LNbits server (wallet server layer)
- Connection to a Lightning backend:
  - **LND**
  - **Core Lightning**
- Modular extension system
- REST and WebSocket APIs

**Security model:**

- Separation of admin key and invoice key
- Wallet isolation
- Option to self-host
- Model limitations and trust assumptions

14:20–14:45: **Theory: Key features and application logic**

- Create invoices through the API.
- Pay external invoices.
- Webhooks and real-time events.

**LNURL and extensions:**

- LNURL-pay
- LNURL-withdraw
- LNURL-auth

**Built-in LNbits extensions:**

- Point of Sale
- Paywall
- TPoS
- Donation page
- Wallet API

**Application use cases:**

- Lightning SaaS
- Marketplace
- Pay-per-request APIs
- Monetized microservices

14:45–15:15: **Workshop 1: Deploying and configuring LNbits**

**Prepare the environment (testnet or regtest).**

**Deploy LNbits:**

- Using Docker
- Connect to a Lightning backend.
- Configure environment variables.

**Create a wallet:**

- Generate API keys.
- Test the endpoints.

**Observe:**

- Dashboard
- Logs
- Permission management

15:15–15:50: **Workshop 2: Building a small application**

**Hands-on tasks:**

- Create an invoice through the API.
- Display it in a frontend.
- Receive a payment.

**Implementation:**

- Confirmation webhook
- Automatic UI update

**Add a module:**

- Enable an extension.
- Simulate a paywall.

**Analysis:**

- API call structure
- Key security
- Horizontal scalability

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
