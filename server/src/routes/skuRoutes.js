import express from 'express';
import { getPurchaseOrders,createPurchaseOrder } from '../controllers/poControllers.js';
import { getSKUs, createSKU, getSKUById, updateSKU } from '../controllers/skuControllers.js';

const router = express.Router();


router.get('/sku', getSKUs);
router.post('/sku', createSKU);
router.get('/sku/:id', getSKUById);
router.put('/sku/:id', updateSKU);





export default router;