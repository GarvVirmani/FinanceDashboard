import { Router } from 'express';
import {
  getCategoryTotals,
  getMonthlyTrend,
  getRecent,
  getSummary,
} from '../controllers/dashboardController';
import { authMiddleware } from '../middleware/authMiddleware';
import { roleMiddleware } from '../middleware/roleMiddleware';

const router = Router();

/**
 * @openapi
 * /dashboard/summary:
 *   get:
 *     tags: [Dashboard]
 *     summary: Total income, expenses, and net balance (all records)
 *     description: ADMIN and ANALYST only. Aggregates by record type.
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: OK
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 success: { type: boolean }
 *                 message: { type: string }
 *                 data:
 *                   $ref: '#/components/schemas/DashboardSummary'
 *       401:
 *         description: Unauthorized
 *       403:
 *         description: Forbidden — VIEWER cannot access dashboard
 */
router.get('/summary', authMiddleware, roleMiddleware(['ADMIN', 'ANALYST']), getSummary);

/**
 * @openapi
 * /dashboard/category-totals:
 *   get:
 *     tags: [Dashboard]
 *     summary: Totals grouped by category and type
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: OK
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 success: { type: boolean }
 *                 data:
 *                   type: array
 *                   items:
 *                     $ref: '#/components/schemas/CategoryTotalRow'
 *       401:
 *         description: Unauthorized
 *       403:
 *         description: Forbidden
 */
router.get('/category-totals', authMiddleware, roleMiddleware(['ADMIN', 'ANALYST']), getCategoryTotals);

/**
 * @openapi
 * /dashboard/monthly-trend:
 *   get:
 *     tags: [Dashboard]
 *     summary: Monthly totals by year, month, and type
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: OK
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 success: { type: boolean }
 *                 data:
 *                   type: array
 *                   items:
 *                     $ref: '#/components/schemas/MonthlyTrendRow'
 *       401:
 *         description: Unauthorized
 *       403:
 *         description: Forbidden
 */
router.get('/monthly-trend', authMiddleware, roleMiddleware(['ADMIN', 'ANALYST']), getMonthlyTrend);

/**
 * @openapi
 * /dashboard/recent:
 *   get:
 *     tags: [Dashboard]
 *     summary: Ten most recently created records
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: OK
 *       401:
 *         description: Unauthorized
 *       403:
 *         description: Forbidden
 */
router.get('/recent', authMiddleware, roleMiddleware(['ADMIN', 'ANALYST']), getRecent);

export default router;
