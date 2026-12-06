import 'dotenv/config';
import express from "express";
import poRoutes from "./routes/poRoutes.js";
import {connectDB} from "./config/database.js";

connectDB();

const app = express();

app.use("/", poRoutes);



app.get("/api", (req, res) => {
  res.json({ message: "This is the API endpoint." });
});


app.listen(process.env.PORT, () => {
  console.log(`Server is running on port ${process.env.PORT}`);
});
