import app from "./app.js";
import env from "dotenv";
import connectDB from "./configs/db.js";
import foodModel from "./models/food.model.js";

env.config();

connectDB();

console.log(process.env.PORT);

let port = +process.env.PORT;

app.listen(port, () => [console.log(`server is running at ${port}`)]);
