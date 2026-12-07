import express from 'express';
import { getPurchaseOrders,createPurchaseOrder } from '../controllers/poControllers.js';
import { getSKUs, createSKU } from '../controllers/skuControllers.js';

const router = express.Router();


router.get('/sku', getSKUs);

router.post('/sku', createSKU);





export default router;