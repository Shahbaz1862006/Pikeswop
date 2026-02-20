import { Request, Response } from 'express';
import { v4 as uuidv4 } from 'uuid';
import { z } from 'zod';
import { prisma } from '../db/index.js';

const MAX_VERIFY_ATTEMPTS = 5;
const COOLDOWN_MS = 60_000;
const GRACE_MS = 5 * 60 * 1000;

const createSessionSchema = z.object({
  merchantId: z.string().min(1).optional().default('demo_merchant'),
  amountFiat: z.number().positive(),
  fiatCurrency: z.string().default('INR'),
  merchantReturnUrl: z.string().url().optional(),
  returnUrl: z.string().url().optional(),
  merchantName: z.string().optional(),
}).transform((d) => ({
  ...d,
  merchantReturnUrl: d.merchantReturnUrl || d.returnUrl || 'http://localhost:5173/',
}));

const verifySchema = z.object({
  referenceId: z.string(),
});

function toSessionResponse(row: {
  sessionId: string;
  merchantId: string;
  merchantName: string | null;
  merchantReturnUrl: string;
  amountFiat: number;
  fiatCurrency: string;
  asset: string;
  quoteRate: number;
  expiresAt: Date;
  paymentInstructions: unknown;
  status: string;
  verifiedReferenceId: string | null;
  vaultAmount: number | null;
  verifyAttempts: number;
  cooldownUntil: Date | null;
  createdAt: Date;
  updatedAt: Date;
}) {
  const cryptoCreditAmount = Math.round(row.amountFiat / row.quoteRate);
  const pi = row.paymentInstructions as Record<string, unknown>;
  return {
    sessionId: row.sessionId,
    merchantId: row.merchantId,
    merchantName: row.merchantName,
    merchantReturnUrl: row.merchantReturnUrl,
    amountFiat: row.amountFiat,
    fiatCurrency: row.fiatCurrency,
    asset: row.asset,
    cryptoCreditAmount,
    paymentInstructions: pi || {},
    quote: { rate: row.quoteRate, expiresAt: row.expiresAt.toISOString() },
    rules: { refDigitsOnly: true, refMinLen: 12, refMaxLen: 12, refIdMinLen: 12, refIdMaxLen: 12, digitsOnly: true },
    status: row.status,
    verifiedReferenceId: row.verifiedReferenceId,
    vaultBalance: row.vaultAmount != null ? { asset: row.asset, amount: row.vaultAmount } : undefined,
    attempts: { verifyCount: row.verifyAttempts, cooldownUntil: row.cooldownUntil?.toISOString() ?? null },
    createdAt: row.createdAt.toISOString(),
    updatedAt: row.updatedAt?.toISOString(),
  };
}

export const bridgeController = {
  async createSession(req: Request, res: Response) {
    try {
      const body = createSessionSchema.parse(req.body);
      const sessionId = `br_${uuidv4().replace(/-/g, '').slice(0, 16)}`;
      const expiresAt = new Date(Date.now() + 15 * 60 * 1000);
      const rate = 83.33;
      const paymentInstructions = {
        upiId: 'pikeswop@upi',
        bank: { accountName: 'Pikeswop Pvt Ltd', accountNumber: '****1234', ifsc: 'HDFC0001234', bankName: 'HDFC Bank' },
        bankDetails: { accountName: 'Pikeswop Pvt Ltd', accountNumber: '****1234', ifsc: 'HDFC0001234' },
      };

      const row = await prisma.bridgeSession.create({
        data: {
          sessionId,
          merchantId: body.merchantId,
          merchantName: body.merchantName,
          merchantReturnUrl: body.merchantReturnUrl,
          amountFiat: body.amountFiat,
          fiatCurrency: body.fiatCurrency,
          asset: 'USDT_TRON',
          quoteRate: rate,
          expiresAt,
          paymentInstructions,
          status: 'PAYMENT_PENDING',
        },
      });

      return res.status(201).json({ sessionId: row.sessionId });
    } catch (e) {
      if (e instanceof z.ZodError) {
        return res.status(400).json({ code: 'INVALID_INPUT', message: e.errors[0]?.message });
      }
      throw e;
    }
  },

  async getSession(req: Request, res: Response) {
    const { sessionId } = req.params;
    const row = await prisma.bridgeSession.findUnique({ where: { sessionId } });
    if (!row) {
      return res.status(404).json({ code: 'NOT_FOUND', message: 'Session not found' });
    }
    return res.json(toSessionResponse(row));
  },

  async refreshSession(req: Request, res: Response) {
    const { sessionId } = req.params;
    const row = await prisma.bridgeSession.findUnique({ where: { sessionId } });
    if (!row) {
      return res.status(404).json({ code: 'NOT_FOUND', message: 'Session not found' });
    }
    const expiresAt = new Date(Date.now() + 15 * 60 * 1000);
    await prisma.bridgeSession.update({
      where: { sessionId },
      data: { expiresAt, quoteRate: 83.33 },
    });
    return res.json({
      quote: { rate: 83.33, expiresAt: expiresAt.toISOString() },
      paymentInstructions: row.paymentInstructions,
    });
  },

  async verify(req: Request, res: Response) {
    const { sessionId } = req.params;
    try {
      const { referenceId } = verifySchema.parse(req.body);
      const row = await prisma.bridgeSession.findUnique({ where: { sessionId } });
      if (!row) {
        return res.status(404).json({ code: 'NOT_FOUND', message: 'Session not found' });
      }

      if (row.status !== 'PAYMENT_PENDING' && row.status !== 'PENDING') {
        return res.status(410).json({ code: 'EXPIRED_SESSION', message: 'Session already used' });
      }

      const now = Date.now();
      if (row.cooldownUntil && row.cooldownUntil.getTime() > now) {
        return res.status(429).json({ code: 'TOO_MANY_ATTEMPTS', message: 'Too many attempts. Please try again later.' });
      }

      if (!/^\d{12}$/.test(referenceId)) {
        const attempts = row.verifyAttempts + 1;
        const cooldownUntil = attempts >= MAX_VERIFY_ATTEMPTS ? new Date(now + COOLDOWN_MS) : null;
        await prisma.bridgeSession.update({
          where: { sessionId },
          data: { verifyAttempts: attempts, cooldownUntil },
        });
        return res.status(400).json({ code: 'INVALID_REFERENCE', message: 'Invalid reference format' });
      }

      const pi = row.paymentInstructions as { upiId?: string; bank?: { accountNumber?: string } };
      const receiverKey = pi?.upiId || pi?.bank?.accountNumber || 'pikeswop@upi';
      const graceEnd = new Date(row.expiresAt.getTime() + GRACE_MS);

      const tx = await prisma.bankTransaction.findFirst({
        where: {
          referenceId,
          amountFiat: row.amountFiat,
          receiverKey,
          createdAt: { gte: row.createdAt, lte: graceEnd },
          matchedSessionId: null,
        },
      });

      if (!tx) {
        const attempts = row.verifyAttempts + 1;
        const cooldownUntil = attempts >= MAX_VERIFY_ATTEMPTS ? new Date(now + COOLDOWN_MS) : null;
        await prisma.bridgeSession.update({
          where: { sessionId },
          data: { verifyAttempts: attempts, cooldownUntil },
        });
        return res.status(404).json({ code: 'NOT_FOUND', message: 'Transaction not found' });
      }

      const vaultAmount = Math.round(row.amountFiat / row.quoteRate);
      await prisma.$transaction([
        prisma.bridgeSession.update({
          where: { sessionId },
          data: {
            status: 'VERIFIED',
            verifiedReferenceId: referenceId,
            vaultAmount,
            verifyAttempts: 0,
            cooldownUntil: null,
          },
        }),
        prisma.bankTransaction.update({
          where: { id: tx.id },
          data: { matchedSessionId: row.id },
        }),
      ]);

      return res.json({
        status: 'VERIFIED',
        verifiedReferenceId: referenceId,
        vaultBalance: { asset: 'USDT_TRON', amount: vaultAmount },
        verifiedAt: new Date().toISOString(),
      });
    } catch (e) {
      if (e instanceof z.ZodError) {
        return res.status(400).json({ code: 'INVALID_INPUT', message: e.errors[0]?.message });
      }
      throw e;
    }
  },

  async transferToMerchant(req: Request, res: Response) {
    const { sessionId } = req.params;
    const row = await prisma.bridgeSession.findUnique({ where: { sessionId } });
    if (!row) {
      return res.status(404).json({ code: 'NOT_FOUND', message: 'Session not found' });
    }
    if (row.status !== 'VERIFIED') {
      return res.status(409).json({ code: 'INVALID_STATE', message: 'Session must be verified first' });
    }

    await prisma.bridgeSession.update({
      where: { sessionId },
      data: { status: 'COMPLETED_MERCHANT' },
    });

    const redirectUrl = `${row.merchantReturnUrl}?bridgeSessionId=${sessionId}&status=success&credited=true`;
    return res.json({
      status: 'COMPLETED_MERCHANT',
      merchantCreditId: `mc_${Date.now()}`,
      redirectUrl,
    });
  },

  async selectWithdraw(req: Request, res: Response) {
    const { sessionId } = req.params;
    const row = await prisma.bridgeSession.findUnique({ where: { sessionId } });
    if (!row) {
      return res.status(404).json({ code: 'NOT_FOUND', message: 'Session not found' });
    }
    if (row.status !== 'VERIFIED') {
      return res.status(409).json({ code: 'INVALID_STATE', message: 'Session must be verified first' });
    }

    await prisma.bridgeSession.update({
      where: { sessionId },
      data: { status: 'WITHDRAW_SELECTED' },
    });

    return res.json({ status: 'WITHDRAW_SELECTED' });
  },

  async getKycStatus(req: Request, res: Response) {
    const { sessionId } = req.params;
    const row = await prisma.bridgeSession.findUnique({ where: { sessionId } });
    if (!row) {
      return res.status(404).json({ code: 'NOT_FOUND', message: 'Session not found' });
    }
    return res.json({ kyc: 'NOT_STARTED' });
  },
};
