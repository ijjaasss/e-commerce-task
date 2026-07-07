import express from 'express'
import { getUserProfile, loginUser, logoutUser, registerUser } from '../controllers/authController.js'
import { authMiddleware } from '../middlewares/authMiddleware.js';

const router = express.Router();

router.post('/register',registerUser)
router.post('/login',loginUser)
router.get('/me',authMiddleware,getUserProfile)
router.post("/logout", logoutUser);
export default router