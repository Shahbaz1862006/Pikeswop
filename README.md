# Pikeswop Fiat→Crypto Deposit Bridge

Production-ready Fiat-to-Crypto Deposit Bridge with minimum screens, strict guardrails, and Pikeswop design language (dark navy, neon green, coral/red accents).

## Flow (State Machine)

```
MERCHANT_DISCLOSURE (/bridge/intro)
    → Create Session → PIKE_PAYMENT (/bridge/:sessionId)
        → Verify Reference (HARD STOP) → DECISION_HUB (/bridge/:sessionId/next)
            → Option A: MERCHANT_TRANSFER_SUCCESS (inline) → Redirect to merchant
            → Option B: KYC_GATE (inline) → Create account + KYC
```

## Screens

1. **Bridge Intro** (`/bridge/intro`) – Disclosure, "Proceed to Pikeswop"
2. **Payment** (`/bridge/:sessionId`) – UPI/Bank details, Reference ID verification
3. **Decision Hub** (`/bridge/:sessionId/next`) – Send to Merchant (recommended) vs Withdraw
4. **Inline states** – Merchant success, KYC gate (no extra routes)

## Design System

- **Background**: `#0f172a` (pike-navy)
- **Cards**: `#2b3444` (pike-navy-card)
- **Primary**: `#22c55e` (pike-green)
- **Danger**: `#f87171` (pike-coral)
- **Layout**: Left sidebar + main content

## Components

- `DashboardShell` – Sidebar + main area
- `Card`, `SectionHeader`, `PillTabs`
- `PrimaryButton`, `DangerButton`
- `Toast`, `InlineError`, `CountdownBadge`

## API (Mock)

All endpoints use in-memory mocks. Set `VITE_BRIDGE_API_URL` for real backend.

- `GET /api/bridge/sessions/:sessionId`
- `POST /api/bridge/sessions` (create)
- `POST /api/bridge/sessions/:sessionId/verify`
- `POST /api/bridge/sessions/:sessionId/transfer-to-merchant`
- `POST /api/bridge/sessions/:sessionId/refresh`

## Guardrails

- Verify button disabled until valid input (digits, configurable length)
- Rate limit: 5 attempts → 60s cooldown
- Session timeout with countdown + Refresh Session
- Error messages per spec (Invalid Reference, Not Found, etc.)

## Demo

```bash
npm install
npm run dev
```

1. Go to `/bridge/intro` → Click "Proceed to Pikeswop"
2. Enter `123456789012` → Click "Verify Payment"
3. Choose "Confirm Deposit to Merchant" or "Withdraw to External Wallet"

## Analytics Events

- `bridge_disclosure_view`, `bridge_proceed_to_pikeswop_click`
- `bridge_payment_view`, `bridge_verify_click`, `bridge_verify_success` / `bridge_verify_fail`
- `bridge_decision_view`, `bridge_choose_merchant` / `bridge_choose_withdraw`
- `bridge_transfer_success` / `bridge_transfer_fail`
- `bridge_session_expired`, `bridge_session_refresh`
