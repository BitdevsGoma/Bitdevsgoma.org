---
layout: post
type: socratic
title: "Socratic Seminar #7"
description: "A workshop on nested Bitcoin Script branches, CLTV, CSV, and Miniscript."
lang: en
translation_key: socratic-seminar-7
permalink: /en/2025-12-26-socratic-seminar-7
---

### Agenda

14:00–14:15: **Review and take things further**

- A very brief review of the script from the previous BitDevs meetup.
- Limitations of the “If Alice... otherwise Bob” model.
- Why complex scripts require careful security analysis (malicious branches, failure paths, signature counts, etc.).

14:15–14:40: **Theory: Nested branches and multiple conditions**

**Building a script with two or three levels:**

- `IF (condition1) { ... } ELSE { IF (condition2) ... }`
- Combining:
  - `OP_CHECKSIG`
  - `OP_CHECKMULTISIG`
  - `OP_CHECKLOCKTIMEVERIFY` (CLTV)
  - `OP_CHECKSEQUENCEVERIFY` (CSV)
- Understanding multiple conditions:
  - “Alice before block X; otherwise Bob with two signatures; otherwise Carol after delay Y.”

14:40–15:15: **Workshop 1: A three-level nested script**

- Script to build:
  - “If Alice signs, pay immediately;
  - otherwise, if Bob and Carol sign, pay before block X;
  - otherwise, after block X+5, Carol alone can recover the funds.”
- Build the script step by step.
- Analyze execution paths.
- Prevent errors (unreachable branches, stack errors).

15:15–15:45: **Workshop 2: Combining CLTV + CSV (absolute and relative locks)**

**Practical scenario:**

- “If Alice signs, spend immediately;
  otherwise, Bob can spend after block X, but only after waiting five blocks from his transaction (CSV).”
- Create and test in Bitcoin Core.
- Validate by simulating blocks.
- Analyze the security trade-offs.

15:45–16:10: **Workshop 3: Analyzing and translating the script into Miniscript**

- From raw Script to Miniscript to a Taproot script path.
- Brief introduction: why Miniscript?
- Translate the nested script into Miniscript.
- Automatically verify its properties:
  - completeness
  - non-malleability
  - branch safety
- Build a Taproot script path using this Miniscript.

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
