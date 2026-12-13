import { Router } from 'express';
import {
  getHandoverSummary,
  reassignWork,
  offboardUser,
  reactivateUser,
} from '../controllers/handoverController';
import { protect, authorize } from '../middleware/authMiddleware';

const router = Router();

// All handover and offboarding management routes are accessible by Administrators and Staff Supervisors
router.use(protect);
router.use(authorize('ADMIN', 'PERMANENT_STAFF'));

router.get('/summary', getHandoverSummary);
router.post('/reassign', reassignWork);
router.post('/offboard', offboardUser);
router.post('/reactivate', reactivateUser);

export default router;
