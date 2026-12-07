import mongoose from "mongoose";

const skuSchema = new mongoose.Schema(
    {
        skuCode: {
            type: String,
            required: true
        },
        skuName: {
            type: String,
            required: true
        },
        description: {
            type: String,
            required: true
        },
        price: {
            type: Number,
            required: false
        }
    }
);

const SKU = mongoose.model("SKU", skuSchema);

export default SKU;