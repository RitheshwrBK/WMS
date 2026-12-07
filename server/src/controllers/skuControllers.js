import SKU from "../models/skuModel.js";

export async function getSKUs(req, res) {
  try {
    const skus = await SKU.find();
    res.status(200).json(skus);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
}

export const createSKU = async (req, res) => {
  try {
    const { skuCode, skuName, description, price } = req.body;
    const newSKU = new SKU({ skuCode, skuName, description, price });
    await newSKU.save();
    res.status(201).json(newSKU);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};