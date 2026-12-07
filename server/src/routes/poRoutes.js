import express from 'express';
import { getPurchaseOrders,createPurchaseOrder, getPurchaseOrderById, updatePurchaseOrder } from '../controllers/poControllers.js';

const router = express.Router();


router.get('/po', getPurchaseOrders);

router.post('/po', createPurchaseOrder);

router.get('/po/:id', getPurchaseOrderById);

router.put('/po/:id', updatePurchaseOrder);





export default router;