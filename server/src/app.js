import dotenv from "dotenv";
import express from "express";
import poRoutes from "./routes/poRoutes.js";
import skuRoutes from "./routes/skuRoutes.js";
import {connectDB} from "./config/database.js";
dotenv.config();

connectDB();

const app = express();
app.use(express.json());

app.use("/", poRoutes);
app.use("/", skuRoutes);



app.get("/api", (req, res) => {
  res.json({ message: "This is the API endpoint." });
});


app.listen(process.env.PORT, () => {
  console.log(`Server is running on port ${process.env.PORT}`);
});
