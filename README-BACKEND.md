# Pikeswop Backend

## Quick Start

### 1. Start PostgreSQL (Docker)

```bash
cd backend
docker-compose up -d
```

### 2. Setup & Run

```bash
cd backend
cp .env.example .env
npm install
npx prisma migrate dev --name init
npm run seed
npm run dev
```

Backend runs at http://localhost:3001

### 3. Frontend

From project root:

```bash
npm run dev
```

Vite proxies `/api` to the backend. Set `VITE_API_BASE_URL=/api` (default) for proxy mode.

## API Endpoints

- `GET /api/health` - Health check
- `POST /api/auth/register` - Register
- `POST /api/auth/login` - Login
- `GET /api/auth/me` - Current user (Bearer token)
- `GET /api/p2p/assets` - List assets
- `GET /api/p2p/payment-methods` - List payment methods
- `GET /api/p2p/ads?asset=&side=&paymentMethod=&amount=` - List ads
- `GET /api/p2p/advertisers/:id` - Advertiser details
- `POST /api/bridge/sessions` - Create bridge session
- `GET /api/bridge/sessions/:sessionId` - Get session
- `POST /api/bridge/sessions/:sessionId/refresh` - Refresh quote
- `POST /api/bridge/sessions/:sessionId/verify` - Verify reference
- `POST /api/bridge/sessions/:sessionId/transfer-to-merchant` - Transfer to merchant
- `POST /api/bridge/sessions/:sessionId/select-withdraw` - Select withdraw
- `GET /api/bridge/sessions/:sessionId/kyc-status` - KYC status

## Bridge Verification (Dev)

Seed creates BankTransaction rows. Use reference ID `123456789012` with amount `10000` to verify successfully.

## Mock Fallback

When backend is down, the frontend automatically falls back to mock data. Set `VITE_FORCE_MOCK=true` to always use mock.
