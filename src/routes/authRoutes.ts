import { Router } from 'express';
import { login, register } from '../controllers/authController';
import { optionalAuthMiddleware } from '../middleware/optionalAuthMiddleware';
import { loginRateLimiter } from '../middleware/rateLimiter';
import { validateRequest } from '../middleware/validate';
import { loginSchema, registerSchema } from '../validations/authValidation';

const router = Router();

/**
 * @openapi
 * /auth/register:
 *   post:
 *     tags: [Auth]
 *     summary: Register user (bootstrap without token, or ADMIN Bearer after first user)
 *     description: |
 *       - **Empty database:** call without `Authorization` to create the first user (use role ADMIN).
 *       - **After users exist:** send `Authorization: Bearer <ADMIN_JWT>` to register additional users.
 *     security: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/RegisterRequest'
 *     responses:
 *       201:
 *         description: Created
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/SuccessEnvelope'
 *       400:
 *         description: Validation failed
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/ApiError'
 *       403:
 *         description: Forbidden — not ADMIN when users already exist
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/ApiError'
 *       409:
 *         description: Email already in use
 */
router.post('/register', optionalAuthMiddleware, validateRequest(registerSchema), register);

/**
 * @openapi
 * /auth/login:
 *   post:
 *     tags: [Auth]
 *     summary: Login and receive JWT token
 *     security: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/LoginRequest'
 *     responses:
 *       200:
 *         description: Login successful
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/LoginResponse'
 *       400:
 *         description: Validation failed
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/ApiError'
 *       401:
 *         description: Invalid credentials
 */
router.post('/login', loginRateLimiter, validateRequest(loginSchema), login);

export default router;
