import mongoose from "mongoose";

const productSchema = new mongoose.Schema(
    {
        title: { type: String, required: true },
        title_ar: { type: String },
        price: { type: Map, of: Number, required: true },
        description: { type: String },
        description_ar: { type: String },
        category: { type: String },
        category_ar: { type: String },
        type: { type: String },
        type_ar: { type: String },
        size: { type: [String] },
        date: { type: Number, default: Date.now },
        popular: { type: Boolean, default: false },
        inStock: { type: Boolean, default: true },
        image: { type: [String] },
    },
    { timestamps: true }
);

const Product = mongoose.model("Product", productSchema);

export default Product;
