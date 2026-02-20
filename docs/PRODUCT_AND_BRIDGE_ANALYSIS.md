# Pikeswop: Product & Site Analysis + Fiat-to-Crypto Deposit Bridge Design

**Document Version:** 1.0  
**Date:** February 2026  
**Classification:** Investor-Grade | Merchant-Ready | Compliance-Aware  

---

# PART 1 — PRODUCT & SITE ANALYSIS

---

## 1. Executive Summary

### What is Pikeswop?

**Pikeswop** is a **P2P USDT marketplace on the TRON network.** It enables users to trade Indian Rupees (INR) for USDT (TRC20) via a peer-to-peer advertiser model. The platform acts as an escrow facilitator rather than a direct counterparty.

### Public Marketing Surface

The public marketing surface is **thin.** The primary domain (pikeswop.com) presents minimal public-facing content. The core visible functionality is the **P2P Buy/Sell** interface—a dark-themed UI with a segmented control (BUY/SELL), filter bar, and advertiser table.

### Core Visible Functionality

| Feature | Status | Visibility |
|---------|--------|------------|
| P2P Buy/Sell UI | ✅ Primary | High |
| Wallet | ✅ | Sidebar |
| Account | ✅ | Sidebar |
| Deposit | ✅ | Sidebar (Bridge entry) |
| Notifications | Inferred | Header |
| Language | Inferred | EN dropdown |
| Bridge | In development | Via Deposit flow |

---

## 2. Core Purpose

- **Enable INR ↔ USDT conversion** via P2P.
- **Focus:** USDT (TRC20) on TRON.
- **Liquidity model:** Advertiser-based. Buyers and sellers post orders; platform facilitates matching and escrow.
- **No direct counterparty risk:** Platform does not hold inventory; trades are peer-to-peer.

---

## 3. Business Model Breakdown

### Revenue Streams

| Revenue Stream | Description | Assumed Model |
|----------------|-------------|---------------|
| **P2P Marketplace Fees** | Maker/taker fees on completed trades | 0.1–0.5% per side |
| **Spread Monetization** | Bid-ask spread capture where applicable | Variable |
| **Withdrawal/Network Fees** | Fees charged when users withdraw to external wallet | 1–5 USDT + network fee |
| **Merchant Bridge Fees (B2B)** | Fee charged to merchants for deposit bridge integration | % of volume or flat per transaction |
| **KYC-Tier Unlock Revenue** | Higher limits unlocked with verified identity | Tiered unlock fees or subscription |
| **Liquidity Provider Incentives** | Rebates or incentives for high-volume advertisers | Negative fee (rebate) |

### Revenue Assumptions (Illustrative)

| Metric | Assumption |
|--------|------------|
| P2P fee per trade | 0.2% avg |
| Bridge fee (merchant) | 0.5–1% of deposit volume |
| Withdrawal fee | 2–3 USDT + network |
| KYC unlock | One-time or tier-based |
| Target volume (Y1) | 10M USD equivalent |

---

## 4. Services Overview

| Service | Status | Evidence |
|---------|--------|----------|
| **P2P Marketplace** | ✅ Observed | Primary UI (buy/sell, filters, table) |
| **Wallet** | ✅ Observed | Sidebar nav item |
| **Account** | ✅ Observed | Sidebar nav item |
| **Deposit (Bridge)** | ✅ Observed | Sidebar nav, `/bridge/intro` flow |
| **Notifications** | Inferred | Bell icon in header |
| **Language Support** | Inferred | EN dropdown |
| **Support** | Inferred | Headset FAB (bottom-left) |
| **AI Assistant** | Inferred | Brain icon FAB (bottom-right) |
| **Escrow** | Unspecified | Expected for P2P; no public docs |
| **Dispute Resolution** | Unspecified | Expected; no public docs |

**Legend:** Observed = visible in UI; Inferred = suggested by UI elements; Unspecified = not publicly documented.

---

## 5. Target Audience Analysis

### Primary

| Segment | Description | Age | Region |
|---------|-------------|-----|--------|
| **Retail Crypto Buyers** | Individuals seeking INR → USDT conversion | 18+ | India (primary corridor) |
| **Liquidity Providers** | Advertisers posting buy/sell orders | 18+ | India (primary) |

### Secondary

| Segment | Description | Use Case |
|---------|-------------|----------|
| **High-Risk Merchants** | Forex brokers, trading platforms | Need deposit bridge to avoid chargebacks |
| **Forex/Trading Cabinets** | Platforms needing instant fiat-to-crypto deposits | Bridge integration for user funding |

### Regional & Regulatory Constraints

- **India:** FIU-IND registration required for VDA providers. AML/KYC expectations under PMLA. Bank rail fragility possible.
- **Pakistan:** Bank rail restrictions; P2P often used as workaround.
- **Age:** 18+ assumed per standard terms.

---

## 6. Compliance Risk Analysis

| Risk Area | Description | Mitigation |
|-----------|-------------|------------|
| **AML/KYC (India)** | FIU-IND expects VDA providers to comply with PMLA | Implement tiered KYC; maintain transaction records |
| **FIU-IND** | Mandatory registration for VDA providers | Ensure registration and ongoing compliance |
| **Bank Rail Fragility** | UPI/bank accounts may be frozen or restricted | Diversify payment rails; monitor partner health |
| **Escrow & Dispute Flow** | P2P requires clear escrow and dispute resolution | Document escrow logic; implement dispute flow |
| **Chargeback Risk** | Fiat deposits can be reversed | Bridge design enforces verification before credit |
| **Ghost Orders** | Credits without verified fiat | Hard stop: Verify button disabled until Reference ID validated |

---

## 7. Competitive Benchmark

| Platform | P2P | Trust/Compliance | Escrow | Notes |
|----------|-----|------------------|--------|-------|
| **Binance P2P** | ✅ | ✅ Public pages | ✅ | Market leader; strong trust signals |
| **Bybit P2P** | ✅ | ✅ Public pages | ✅ | Clear compliance section |
| **OKX P2P** | ✅ | ✅ Public pages | ✅ | Strong regional presence |
| **NoOnes** | ✅ | Partial | ✅ | Emerging |
| **Pikeswop** | ✅ | ⚠️ Thin | Unspecified | Needs trust pages, compliance signals |

### Gaps Identified

- **Missing trust pages:** Public compliance, AML/KYC, escrow transparency.
- **Missing public compliance signals:** FIU-IND registration, policy links.
- **Need for escrow transparency:** Clear user-facing explanation of escrow flow.

---

# PART 2 — FIAT-TO-CRYPTO DEPOSIT BRIDGE DESIGN

---

## Bridge Philosophy

### Core Logic

**Cryptocurrency as utility vehicle, not destination.**

- **For the Merchant:** Receive crypto; eliminate chargeback risk and high merchant fees from traditional Forex processing.
- **For the User:** Familiar fiat checkout (UPI/Netbanking); crypto handled "under the hood."

### Steering Logic

| Path | Friction | Fees | Outcome |
|------|---------|------|---------|
| **Send to Merchant** | Zero | Zero | Capital retained in merchant ecosystem |
| **Withdraw to Wallet** | High (KYC) | Network + processing | Capital leaves ecosystem |

**By design:** 95%+ of users will choose Send to Merchant due to frictionless path.

---

## Minimum-Screen UX Design

### Screen 1 — Merchant Disclosure

| Element | Specification |
|---------|---------------|
| **Headline** | Deposit Fiat via Crypto Bridge |
| **Description** | To provide you with a secure and instant funding experience, your UPI/Netbanking deposit will be processed via our digital asset partner, Pikeswop. By proceeding, you will use your fiat funds to purchase crypto-credits, which will be instantly credited to your trading account. |
| **Button** | [Proceed to Pikeswop] |
| **Purpose** | Transparent redirection; trust building; reduce drop-off |

---

### Screen 2 — Payment + Mandatory Verification

| Element | Specification |
|---------|---------------|
| **Display** | UPI ID, Bank Details |
| **Input** | [Enter 12-digit Reference Number] |
| **Label** | Reference ID (UTR or Transaction Number) |
| **Hard Stop** | Verify button disabled until input populated |
| **Validation** | Backend must match ID + amount + timestamp |
| **Errors** | Invalid reference; Not found; Session expired |
| **Button** | [Verify Payment] |

---

### Screen 3 — Success + Decision Hub

| Element | Specification |
|---------|---------------|
| **Notification** | ✅ Crypto Purchased Successfully! |
| **Option A** | Send to Merchant (Recommended) — Zero friction, zero fees |
| **Option B** | Withdraw to Private Wallet — Requires KYC; network + processing fees |
| **Visual** | Option A more prominent (green accent, "Recommended" badge) |

---

### Screen 4 (Conditional) — KYC Gate

| Element | Specification |
|---------|---------------|
| **Warning** | ⚠️ Identity Verification Required |
| **Copy** | To withdraw funds to an external wallet, you must first create a Pikeswop account and complete a 2-minute KYC verification. Standard blockchain network fees will be deducted from your total. |
| **Button** | [Create & Verify Pikeswop Account] |

---

### Final State — Merchant Success

| Element | Specification |
|---------|---------------|
| **Message** | 🚀 Transfer Complete! Your funds have been successfully sent to the merchant. Your trading balance will update momentarily. |
| **Button** | [Go to Merchant Cabinet] |
| **Closed-loop** | Redirect to merchant URL with query params |

---

## System Guardrails

| Guardrail | Implementation |
|-----------|----------------|
| **Empty field** | Disable Verify if input blank |
| **Invalid ID** | Lock user on verification screen; show error message |
| **Attempt limit** | Max 5 attempts; cooldown after lock |
| **Session expiry** | Countdown badge; refresh prompt |
| **Ghost orders** | No credit until Reference ID validated |
| **Rate locking** | Quote locked for session duration |

---

## Design Language Rules

| Token | Value |
|-------|-------|
| **Background** | Deep navy (#1F2638 base, #272b38 sidebar) |
| **Panels** | Lighter navy (#2F3951, #2F3850) |
| **Primary accent** | Neon green #88BF40 |
| **Danger** | #F05B5B |
| **Warning** | #fbbf24 |
| **Border radius** | 6px |
| **Font** | Inter (400, 500, 600, 700) |
| **Buttons** | Sharp fintech style; no glow on default |
| **Icons** | Outline style (stroke 1.75px) |

---

## Mermaid Flowchart

```mermaid
flowchart TD
    A[Merchant Deposit Page] --> B[Screen 1: Disclosure]
    B --> C{Proceed to Pikeswop}
    C --> D[Screen 2: Payment + Verification]
    D --> E[Enter Reference ID]
    E --> F{Valid?}
    F -->|No| G[Show Error]
    G --> E
    F -->|Yes| H[Screen 3: Decision Hub]
    H --> I{User Choice}
    I -->|Send to Merchant| J[Transfer to Merchant]
    J --> K[Screen: Transfer Complete]
    K --> L[Go to Merchant Cabinet]
    I -->|Withdraw to Wallet| M[Screen 4: KYC Gate]
    M --> N[Create & Verify Account]
    N --> O[External Pikeswop Signup]
```

---

## Revenue Model Table (Bridge)

| Revenue Stream | Source | Assumed Rate |
|----------------|--------|--------------|
| **Merchant integration fee** | B2B contract | 0.5–1% of deposit volume |
| **Per-transaction fee** | Merchant pays per deposit | 0.1–0.3% |
| **Withdrawal fee** | User pays to withdraw to wallet | 2–5 USDT + network |
| **KYC unlock** | User pays for tier upgrade | One-time or tier-based |

---

## Strategic Recommendations

### Product

1. **Publish trust pages:** Compliance, AML/KYC, escrow, dispute resolution.
2. **Add public compliance signals:** FIU-IND registration, policy links.
3. **Document escrow flow:** User-facing explanation of how funds are held.

### Bridge

1. **Merchant onboarding:** Clear integration docs for merchant API.
2. **Rate transparency:** Show locked rate and expiry to user.
3. **Error recovery:** Clear paths for session expiry and invalid reference.

### Compliance

1. **FIU-IND:** Ensure registration and ongoing reporting.
2. **AML/KYC:** Tiered verification; transaction monitoring.
3. **Audit trail:** Log all bridge events for reconciliation.

### Business

1. **Merchant sales:** Target Forex brokers, trading platforms.
2. **Volume incentives:** Tiered fees for high-volume merchants.
3. **Liquidity:** Ensure P2P liquidity supports bridge demand.

---

## Deliverable Summary

| Section | Status |
|---------|--------|
| 1. Executive Summary | ✅ |
| 2. Business Model Table | ✅ |
| 3. Services Table | ✅ |
| 4. Target Audience Section | ✅ |
| 5. Compliance Risk Section | ✅ |
| 6. Competitive Comparison Table | ✅ |
| 7. Bridge UX Flow | ✅ |
| 8. Mermaid Flowchart | ✅ |
| 9. Revenue Model Table | ✅ |
| 10. Strategic Recommendations | ✅ |

---

*Document prepared for Pikeswop product and bridge design. All assumptions are illustrative and subject to regulatory and business validation.*
