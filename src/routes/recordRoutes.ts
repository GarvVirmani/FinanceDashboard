import { Router } from 'express';
import {
  createRecord,
  deleteRecord,
  getRecordById,
  getRecords,
  updateRecord,
} from '../controllers/recordController';
import { authMiddleware } from '../middleware/authMiddleware';
import { roleMiddleware } from '../middleware/roleMiddleware';
import { validateRequest } from '../middleware/validate';
import { createRecordSchema, queryRecordsSchema, updateRecordSchema } from '../validations/recordValidation';

const router = Router();

/**
 * @openapi
 * /records:
 *   get:
 *     tags: [Records]
 *     summary: List records with filters and pagination
 *     description: VIEWER, ANALYST, and ADMIN can read.
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: query
 *         name: dateRange
 *         schema:
 *           type: string
 *           example: "2026-01-01,2026-12-31"
 *         description: Comma-separated start,end (ISO date portion)
 *       - in: query
 *         name: category
 *         schema:
 *           type: string
 *       - in: query
 *         name: type
 *         schema:
 *           type: string
 *           enum: [income, expense]
 *       - in: query
 *         name: page
 *         schema:
 *           type: integer
 *           example: 1
 *       - in: query
 *         name: limit
 *         schema:
 *           type: integer
 *           example: 10
 *     responses:
 *       200:
 *         description: OK
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/SuccessEnvelope'
 *       400:
 *         description: Validation failed
 *       401:
 *         description: Unauthorized
 *   post:
 *     tags: [Records]
 *     summary: Create record (ADMIN only)
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/RecordCreate'
 *     responses:
 *       201:
 *         description: Created
 *       400:
 *         description: Validation failed
 *       401:
 *         description: Unauthorized
 *       403:
 *         description: Forbidden
 */
router.get('/', authMiddleware, roleMiddleware(['ADMIN', 'ANALYST', 'VIEWER']), validateRequest(queryRecordsSchema), getRecords);

/**
 * @openapi
 * /records/{id}:
 *   get:
 *     tags: [Records]
 *     summary: Get record by ID
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *     responses:
 *       200:
 *         description: OK
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/SuccessEnvelope'
 *       401:
 *         description: Unauthorized
 *       404:
 *         description: Not found
 *   put:
 *     tags: [Records]
 *     summary: Update record (ADMIN only)
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *     requestBody:
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/RecordUpdate'
 *     responses:
 *       200:
 *         description: Updated
 *       400:
 *         description: Validation failed
 *       401:
 *         description: Unauthorized
 *       403:
 *         description: Forbidden
 *       404:
 *         description: Not found
 *   delete:
 *     tags: [Records]
 *     summary: Delete record (ADMIN only)
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *     responses:
 *       200:
 *         description: Deleted
 *       401:
 *         description: Unauthorized
 *       403:
 *         description: Forbidden
 *       404:
 *         description: Not found
 */
router.get('/:id', authMiddleware, roleMiddleware(['ADMIN', 'ANALYST', 'VIEWER']), getRecordById);
router.post('/', authMiddleware, roleMiddleware(['ADMIN']), validateRequest(createRecordSchema), createRecord);
router.put('/:id', authMiddleware, roleMiddleware(['ADMIN']), validateRequest(updateRecordSchema), updateRecord);
router.delete('/:id', authMiddleware, roleMiddleware(['ADMIN']), deleteRecord);

export default router;
