import { Router } from 'express';
import { p2pController } from '../controllers/p2pController.js';

export const p2pRouter = Router();

p2pRouter.get('/assets', p2pController.getAssets);
p2pRouter.get('/payment-methods', p2pController.getPaymentMethods);
p2pRouter.get('/ads', p2pController.getAds);
p2pRouter.get('/advertisers/:id', p2pController.getAdvertiser);
p2pRouter.post('/orders', p2pController.createOrder);
p2pRouter.get('/orders', p2pController.getOrders);
p2pRouter.get('/orders/:orderId', p2pController.getOrder);
p2pRouter.get('/wallet', p2pController.getWallet);
p2pRouter.get('/account', p2pController.getAccount);
