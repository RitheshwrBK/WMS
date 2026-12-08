import PO from "../models/poModel.js";

export async function getPurchaseOrders(req, res) {
  try {
    const purchaseorders = await PO.find();
    res.status(200).json(purchaseorders);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export async function getPurchaseOrderById(req, res) {
  try{
    const purchaseOrder = await PO.findOne({poNumber: req.params.id});
    res.status(200).json(purchaseOrder);
  } catch (error) {
    res.status(404).json({ message: error.message });
  }
}

export const createPurchaseOrder = async (req, res) => {
  try {
  const { poNumber, poDate, supplier, items, totalAmount, status, deliveryDate } = req.body;

  const newPO = new PO({
    poNumber,
    poDate,
    supplier,
    items,
    totalAmount,
    status,
    deliveryDate
  });
  const savedPO = await newPO.save();
  res.status(201).json(savedPO);

} catch (error) {
  res.status(400).json({ message: error.message });
}
}

export const updatePurchaseOrder = async (req, res) => {
  try {
    const { poNumber, poDate, supplier, items, totalAmount, status, deliveryDate } = req.body;
    const purchaseOrder = await PO.findOneAndUpdate({poNumber: req.params.id}, {
      poNumber,
      poDate,
      supplier,
      items,
      totalAmount,
      status,
      deliveryDate
    }, { new: true });
    res.status(200).json(purchaseOrder);
  } catch (error) {
    res.status(404).json({ message: error.message });
  }
}
