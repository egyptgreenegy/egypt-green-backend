import express from "express";
import { config } from "dotenv";
config({ path: "./.env" });
import mongoose from "mongoose";
import cors from "cors";
const db = process.env.MONGO_URI.replace(
  "<db_password>",
  process.env.MONGO_PASSWORD
);
const app = express();
import productRouter from "./routes/product.route.js";
import errorHandler from "./middlewares/errorHandler.js";
import userRouter from "./routes/user.route.js";
import categoryRouter from "./routes/category.routes.js";
import articleRouter from "./routes/article.routes.js";
import contactRouter from "./routes/contact.routes.js";
mongoose.connect(db).then(() => {
  console.log("DB connection successful");
});
app.use(
  cors({
    origin: "*", // Replace with your frontend URL
    methods: ["GET", "POST", "PUT", "DELETE", "PATCH"],
    allowedHeaders: ["Content-Type", "Authorization", "authorization"],
  })
);
app.use(express.json());
app.get("/", (req, res) => {
  res.json({ message: "API Running..." });
});
app.use("/api", productRouter);
app.use("/api/users", userRouter);
app.use("/api/category", categoryRouter);
app.use("/api/article", articleRouter);
app.use("/api/contact", contactRouter);
app.use(errorHandler);
app.all("*", (req, res, next) => {
  res.json({ status: "fail", message: "this resource is not available." });
});
app.listen(5000, () => {
  console.log("Server is running on port 5000");
});
