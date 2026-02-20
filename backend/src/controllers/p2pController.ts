import { Request, Response } from 'express';
import { v4 as uuidv4 } from 'uuid';
import { z } from 'zod';
import { prisma } from '../db/index.js';

const createOrderSchema = z.object({
  adId: z.string().min(1),
  amount: z.number().positive(),
  side: z.enum(['BUY', 'SELL']),
});

export const p2pController = {
  async getAssets(_req: Request, res: Response) {
    const assets = await prisma.asset.findMany();
    return res.json(assets);
  },

  async getPaymentMethods(_req: Request, res: Response) {
    const methods = await prisma.paymentMethod.findMany();
    return res.json(methods);
  },

  async getAds(req: Request, res: Response) {
    const { asset, side, paymentMethod, amount } = req.query;
    const where: Record<string, unknown> = { status: 'ACTIVE' };
    if (asset) {
      const a = await prisma.asset.findFirst({ where: { symbol: String(asset) } });
      if (a) where.assetId = a.id;
    }
    if (side) where.side = String(side).toUpperCase();
    if (paymentMethod) {
      const pm = await prisma.paymentMethod.findFirst({ where: { name: String(paymentMethod) } });
      if (pm) where.paymentMethodId = pm.id;
    }
    const ads = await prisma.ad.findMany({
      where,
      include: { advertiser: true, asset: true, paymentMethod: true },
    });
    let filtered = ads;
    if (amount) {
      const amt = parseFloat(String(amount));
      if (!isNaN(amt)) {
        filtered = ads.filter((ad) => ad.minLimit <= amt && amt <= ad.maxLimit);
      }
    }
    return res.json(filtered);
  },

  async getAdvertiser(req: Request, res: Response) {
    const { id } = req.params;
    const advertiser = await prisma.advertiser.findUnique({
      where: { id },
      include: { ads: { include: { asset: true, paymentMethod: true } } },
    });
    if (!advertiser) return res.status(404).json({ code: 'NOT_FOUND', message: 'Advertiser not found' });
    return res.json(advertiser);
  },

  async createOrder(req: Request, res: Response) {
    try {
      const body = createOrderSchema.parse(req.body);
      const ad = await prisma.ad.findUnique({
        where: { id: body.adId },
        include: { advertiser: true, asset: true, paymentMethod: true },
      });
      if (!ad) return res.status(404).json({ code: 'NOT_FOUND', message: 'Ad not found' });
      if (ad.status !== 'ACTIVE') return res.status(400).json({ code: 'AD_INACTIVE', message: 'Ad is no longer active' });
      if (ad.side !== body.side) return res.status(400).json({ code: 'SIDE_MISMATCH', message: 'Ad side does not match' });
      if (body.amount < ad.minLimit || body.amount > ad.maxLimit) {
        return res.status(400).json({ code: 'AMOUNT_OUT_OF_RANGE', message: `Amount must be between ${ad.minLimit} and ${ad.maxLimit}` });
      }

      const amountCrypto = body.amount / ad.price;
      const orderId = `ord_${uuidv4().replace(/-/g, '').slice(0, 12)}`;

      const order = await prisma.order.create({
        data: {
          orderId,
          adId: ad.id,
          amountFiat: body.amount,
          amountCrypto,
          price: ad.price,
          side: body.side,
          status: 'PENDING_PAYMENT',
        },
        include: { ad: { include: { advertiser: true, paymentMethod: true } } },
      });

      return res.status(201).json({
        id: order.orderId,
        adId: order.adId,
        ad: order.ad,
        amount: order.amountFiat,
        amountCrypto: order.amountCrypto,
        price: order.price,
        side: order.side,
        status: order.status,
        createdAt: order.createdAt.toISOString(),
        expiresAt: new Date(order.createdAt.getTime() + 15 * 60 * 1000).toISOString(),
      });
    } catch (e) {
      if (e instanceof z.ZodError) {
        return res.status(400).json({ code: 'INVALID_INPUT', message: e.errors[0]?.message });
      }
      throw e;
    }
  },

  async getOrders(_req: Request, res: Response) {
    const orders = await prisma.order.findMany({
      orderBy: { createdAt: 'desc' },
      take: 50,
      include: { ad: { include: { paymentMethod: true } } },
    });
    return res.json(
      orders.map((o) => ({
        id: o.orderId,
        adId: o.adId,
        amount: o.amountFiat,
        amountCrypto: o.amountCrypto,
        price: o.price,
        side: o.side,
        status: o.status,
        createdAt: o.createdAt.toISOString(),
        paymentMethod: o.ad?.paymentMethod?.name,
      }))
    );
  },

  async getOrder(req: Request, res: Response) {
    const { orderId } = req.params;
    const order = await prisma.order.findUnique({
      where: { orderId },
      include: { ad: { include: { advertiser: true, paymentMethod: true } } },
    });
    if (!order) return res.status(404).json({ code: 'NOT_FOUND', message: 'Order not found' });
    return res.json({
      id: order.orderId,
      adId: order.adId,
      ad: order.ad,
      amount: order.amountFiat,
      amountCrypto: order.amountCrypto,
      price: order.price,
      side: order.side,
      status: order.status,
      createdAt: order.createdAt.toISOString(),
    });
  },

  async getWallet(_req: Request, res: Response) {
    return res.json({
      balances: [
        { asset: 'USDT', network: 'Tron', balance: 1250.5, locked: 27.4, available: 1223.1 },
        { asset: 'INR', balance: 15000, locked: 0, available: 15000 },
      ],
      depositAddresses: [{ asset: 'USDT', network: 'Tron', address: 'TXYZop...7k9m', memo: null }],
      recentTransactions: [],
    });
  },

  async getAccount(_req: Request, res: Response) {
    return res.json({
      email: 'user@example.com',
      displayName: 'Demo User',
      kycStatus: 'VERIFIED',
      kycLevel: 2,
      createdAt: '2024-01-15T00:00:00Z',
      limits: { dailyLimit: 100000, monthlyLimit: 500000 },
    });
  },
};
