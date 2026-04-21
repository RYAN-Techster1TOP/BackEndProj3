import express from 'express';
import { getHome, getLogout, postLogin, postRegister, getIdCard } from '../controllers/auth.controller.js';
import verifyJWT from '../middleware/verifyJWT.js';
import upload from '../middleware/upload.js';

const router = express.Router();

// 🔥 register with image upload
router.post('/register', upload.single("photo"), postRegister);

router.post('/login', postLogin);

// protected routes
router.get('/home', verifyJWT, getHome);

// 🔥 NEW ID CARD ROUTE
router.get('/idcard', verifyJWT, getIdCard);

router.get('/logout', getLogout);

export default router;