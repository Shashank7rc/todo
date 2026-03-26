import mongoose from "mongoose";
import dotenv from "dotenv";

dotenv.config();

mongoose.connect(process.env.DB)
  .then(() => console.log("MongoDB connected"))
  .catch(err => console.error("Connection error:", err));

const todoSchema=mongoose.Schema({
    title:String,
    description:String,
    completed:{type :Boolean,
      default:false
    }
})

const todo =mongoose.model('todo',todoSchema)

export default todo;