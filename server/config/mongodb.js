import mongoose from "mongoose";

const MONGO_URI = process.env.MONGO_URI || "mongodb+srv://yaseen:test123@cluster0.p99gzup.mongodb.net/?retryWrites=true&w=majority";
const MONGO_DB = process.env.MONGO_DB || "beauty_bot";
export const MONGO_PRODUCTS_COLLECTION = "products";
export const MONGO_OFFERS_COLLECTION = "offers";

const connectDB = async () => {
    try {
        await mongoose.connect(MONGO_URI, {
            dbName: MONGO_DB,
        });
        console.log("✅ database connected");
    } catch (error) {
        console.error("❌ database connection failed", error.message);
        process.exit(1);
    }
};

export default connectDB;