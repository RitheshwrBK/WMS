import express from 'express';
import { getPurchaseOrders } from '../controllers/poControllers.js';

const router = express.Router();


router.get('/po', getPurchaseOrders);





export default router;