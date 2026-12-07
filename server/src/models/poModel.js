import mongoose from "mongoose";

const poSchema = new mongoose.Schema(
    {
        poNumber: {
            type: String,
            required: true
        },
        poDate: {
            type: Date,
            required: true 
        },
        supplier : {
            type: String,
            required: true
        },
        items: [
            {
                itemCode: {
                    type: String,
                    required: true
                },
                quantity: {
                    type: Number,
                    required: true
                },
                unitPrice: {
                    type: Number,
                    required: true
                }
                
            }
        ],
        totalAmount: {
            type: Number,
            required: true
        },
        status : {
            type: String,
            enum: ['Pending', 'Approved', 'Rejected'],
            required: true
        },
        deliveryDate: {
            type: Date,
            required: true
        }
    },
    {
        timestamps: true
    }
);

const PO = mongoose.model("PO", poSchema);

export default PO;

        