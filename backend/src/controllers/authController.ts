import { Request, Response } from 'express';
import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import { z } from 'zod';
import { prisma } from '../db/index.js';
import { config } from '../config/index.js';

const registerSchema = z.object({
  email: z.string().email(),
  password: z.string().min(6),
  name: z.string().optional(),
});

const loginSchema = z.object({
  email: z.string().email(),
  password: z.string(),
});

export const authController = {
  async register(req: Request, res: Response) {
    try {
      const body = registerSchema.parse(req.body);
      const existing = await prisma.user.findUnique({ where: { email: body.email } });
      if (existing) {
        return res.status(409).json({ code: 'EMAIL_EXISTS', message: 'Email already registered' });
      }
      const passwordHash = await bcrypt.hash(body.password, 10);
      const user = await prisma.user.create({
        data: {
          email: body.email,
          passwordHash,
          profile: body.name ? { create: { name: body.name } } : undefined,
        },
        include: { profile: true },
      });
      const token = jwt.sign({ userId: user.id }, config.jwtSecret);
      return res.status(201).json({ token, user: { id: user.id, email: user.email, profile: user.profile } });
    } catch (e) {
      if (e instanceof z.ZodError) {
        return res.status(400).json({ code: 'INVALID_INPUT', message: e.errors[0]?.message });
      }
      throw e;
    }
  },

  async login(req: Request, res: Response) {
    try {
      const body = loginSchema.parse(req.body);
      const user = await prisma.user.findUnique({ where: { email: body.email }, include: { profile: true } });
      if (!user) {
        return res.status(401).json({ code: 'INVALID_CREDENTIALS', message: 'Invalid email or password' });
      }
      const valid = await bcrypt.compare(body.password, user.passwordHash);
      if (!valid) {
        return res.status(401).json({ code: 'INVALID_CREDENTIALS', message: 'Invalid email or password' });
      }
      const token = jwt.sign({ userId: user.id }, config.jwtSecret);
      return res.json({ token, user: { id: user.id, email: user.email, profile: user.profile } });
    } catch (e) {
      if (e instanceof z.ZodError) {
        return res.status(400).json({ code: 'INVALID_INPUT', message: e.errors[0]?.message });
      }
      throw e;
    }
  },

  async me(req: Request, res: Response) {
    const auth = req.headers.authorization;
    if (!auth?.startsWith('Bearer ')) {
      return res.status(401).json({ code: 'UNAUTHORIZED', message: 'Missing token' });
    }
    try {
      const payload = jwt.verify(auth.slice(7), config.jwtSecret) as { userId: string };
      const user = await prisma.user.findUnique({
        where: { id: payload.userId },
        include: { profile: true },
        select: { id: true, email: true, profile: true },
      });
      if (!user) return res.status(401).json({ code: 'UNAUTHORIZED', message: 'User not found' });
      return res.json(user);
    } catch {
      return res.status(401).json({ code: 'UNAUTHORIZED', message: 'Invalid token' });
    }
  },
};
