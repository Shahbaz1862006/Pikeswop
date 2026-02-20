import express from 'express';
import cors from 'cors';
import { config } from './config/index.js';
import { healthRouter } from './routes/health.js';
import { authRouter } from './routes/auth.js';
import { p2pRouter } from './routes/p2p.js';
import { bridgeRouter } from './routes/bridge.js';

const app = express();
app.use(cors({
  origin: (origin, cb) => {
    if (!origin) return cb(null, true);
    if (config.allowedOrigins.includes(origin)) return cb(null, true);
    cb(null, false);
  },
  credentials: true,
}));
app.use(express.json());

app.use('/api/health', healthRouter);
app.use('/api/auth', authRouter);
app.use('/api/p2p', p2pRouter);
app.use('/api/bridge', bridgeRouter);

app.listen(config.port, () => {
  console.log(`[Pikeswop Backend] Running on http://localhost:${config.port}`);
});
