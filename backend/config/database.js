import mongoose from "mongoose";
import { config } from "dotenv";
config();

mongoose.connect(process.env.MONGO_URI);

mongoose.connection.once("open", async () => {
  console.log(`MongoDB connected: ${mongoose.connection.name}`);
});
