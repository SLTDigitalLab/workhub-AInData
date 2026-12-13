import { Router } from 'express';
import {
  getAllUsers,
  createUser,
  updateUser,
  deleteUser,
  toggleUserStatus,
} from '../controllers/userController';
import { protect, authorize } from '../middleware/authMiddleware';

const router = Router();

// Protect all user management routes
router.use(protect);
router.use(authorize('ADMIN', 'PERMANENT_STAFF'));

router.route('/')
  .get(getAllUsers)
  .post(createUser);

router.route('/:id')
  .put(updateUser)
  .delete(deleteUser);

router.patch('/:id/status', toggleUserStatus);

export default router;
