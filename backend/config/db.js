import mongoose from "mongoose";

export const connectDB = async () => {
    await mongoose.connect('mongodb+srv://.zql7vnw.mongodb.net/FoodExpress').then(()=>console.log("Database connected"))

}
