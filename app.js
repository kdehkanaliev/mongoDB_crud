import express from "express";
import router from "./routes/foods.route.js";
import err from "./middlewares/err.middleware.js";

const app = express();

app.use(express.json());

app.use("/foods", err, router);

app.use(err);

export default app;
