import mongoose from "mongoose";

async function connectDB() {
    const mongoUri = process.env.MONGO_URI;

    if (!mongoUri) {
        throw new Error("MONGO_URI is missing. Add your MongoDB Atlas URI to backend/.env.");
    }

    await mongoose.connect(mongoUri);
    console.log("MongoDB Atlas connected");
}

export default connectDB;