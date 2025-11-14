import mongoose from "mongoose";

export const connectDB = async () => {
    await mongoose.connect('mongodb+srv://abhayvaland1276:Abhay1276@foodexpress.zql7vnw.mongodb.net/FoodExpress').then(()=>console.log("Database connected"))
}