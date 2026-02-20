import { Router } from 'express';
import { bridgeController } from '../controllers/bridgeController.js';

export const bridgeRouter = Router();

bridgeRouter.post('/sessions', bridgeController.createSession);
bridgeRouter.get('/sessions/:sessionId', bridgeController.getSession);
bridgeRouter.post('/sessions/:sessionId/refresh', bridgeController.refreshSession);
bridgeRouter.post('/sessions/:sessionId/verify', bridgeController.verify);
bridgeRouter.post('/sessions/:sessionId/transfer-to-merchant', bridgeController.transferToMerchant);
bridgeRouter.post('/sessions/:sessionId/select-withdraw', bridgeController.selectWithdraw);
bridgeRouter.get('/sessions/:sessionId/kyc-status', bridgeController.getKycStatus);
