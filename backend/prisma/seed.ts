import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

async function main() {
  await prisma.ad.deleteMany({});
  await prisma.bankTransaction.deleteMany({});
  await prisma.advertiser.deleteMany({});

  const asset = await prisma.asset.upsert({
    where: { symbol: 'USDT_TRON' },
    create: { symbol: 'USDT_TRON', network: 'Tron' },
    update: {},
  });

  const paymentMethods = await Promise.all([
    prisma.paymentMethod.upsert({ where: { name: 'GooglePay' }, create: { name: 'GooglePay' }, update: {} }),
    prisma.paymentMethod.upsert({ where: { name: 'UPI' }, create: { name: 'UPI' }, update: {} }),
    prisma.paymentMethod.upsert({ where: { name: 'Bank Transfer' }, create: { name: 'Bank Transfer' }, update: {} }),
  ]);

  const advs = await Promise.all([
    prisma.advertiser.create({ data: { displayName: 'Kunal Ransing', isVerified: true, completionRate: 98, ordersCount: 124 } }),
    prisma.advertiser.create({ data: { displayName: 'Rahul Sharma', isVerified: true, completionRate: 95, ordersCount: 89 } }),
    prisma.advertiser.create({ data: { displayName: 'Priya Patel', isVerified: false, completionRate: 88, ordersCount: 45 } }),
    prisma.advertiser.create({ data: { displayName: 'Amit Kumar', isVerified: true, completionRate: 100, ordersCount: 256 } }),
  ]);

  const advIds = advs;
  const pmIds = await prisma.paymentMethod.findMany({ select: { id: true, name: true } });

  const googlePay = pmIds.find((p) => p.name === 'GooglePay')!;
  const upi = pmIds.find((p) => p.name === 'UPI')!;
  const bank = pmIds.find((p) => p.name === 'Bank Transfer')!;

  const adData = [
    { adv: advIds[0], price: 110, available: 50000, minLimit: 50, maxLimit: 5000, pm: googlePay },
    { adv: advIds[0], price: 109, available: 25000, minLimit: 100, maxLimit: 10000, pm: upi },
    { adv: advIds[1], price: 111, available: 75000, minLimit: 500, maxLimit: 25000, pm: googlePay },
    { adv: advIds[1], price: 110.5, available: 100000, minLimit: 1000, maxLimit: 50000, pm: bank },
    { adv: advIds[2], price: 108, available: 15000, minLimit: 50, maxLimit: 3000, pm: googlePay },
    { adv: advIds[2], price: 109.5, available: 30000, minLimit: 200, maxLimit: 15000, pm: upi },
    { adv: advIds[3], price: 110, available: 200000, minLimit: 100, maxLimit: 100000, pm: googlePay },
    { adv: advIds[3], price: 110, available: 50000, minLimit: 50, maxLimit: 5000, pm: bank },
  ];

  for (const a of adData) {
    await prisma.ad.create({
      data: {
        advertiserId: a.adv.id,
        assetId: asset.id,
        side: 'BUY',
        price: a.price,
        available: a.available,
        minLimit: a.minLimit,
        maxLimit: a.maxLimit,
        paymentMethodId: a.pm.id,
        status: 'ACTIVE',
      },
    });
  }

  const sellAdData = [
    { adv: advIds[0], price: 109.5, available: 30000, minLimit: 100, maxLimit: 15000, pm: googlePay },
    { adv: advIds[0], price: 110, available: 45000, minLimit: 200, maxLimit: 20000, pm: upi },
    { adv: advIds[1], price: 111, available: 80000, minLimit: 500, maxLimit: 30000, pm: bank },
    { adv: advIds[1], price: 110.5, available: 60000, minLimit: 1000, maxLimit: 25000, pm: googlePay },
    { adv: advIds[2], price: 108.5, available: 20000, minLimit: 50, maxLimit: 5000, pm: upi },
    { adv: advIds[3], price: 110, available: 100000, minLimit: 100, maxLimit: 50000, pm: googlePay },
  ];
  for (const a of sellAdData) {
    await prisma.ad.create({
      data: {
        advertiserId: a.adv.id,
        assetId: asset.id,
        side: 'SELL',
        price: a.price,
        available: a.available,
        minLimit: a.minLimit,
        maxLimit: a.maxLimit,
        paymentMethodId: a.pm.id,
        status: 'ACTIVE',
      },
    });
  }

  const receiverKey = 'pikeswop@upi';
  const now = new Date();
  const refs = [
    { referenceId: '123456789012', amountFiat: 10000 },
    { referenceId: '987654321098', amountFiat: 10000 },
    { referenceId: '111122223333', amountFiat: 10000 },
    { referenceId: '555566667777', amountFiat: 5000 },
  ];
  for (const r of refs) {
    await prisma.bankTransaction.create({
      data: {
        referenceId: r.referenceId,
        amountFiat: r.amountFiat,
        receiverKey,
        createdAt: now,
      },
    });
  }

  console.log('Seed completed');
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(() => prisma.$disconnect());
