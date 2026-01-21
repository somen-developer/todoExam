import express from "express";
import { dbConnect } from "./src/config/dbConnect.js";
import dotenv from "dotenv/config";
import userRoute from "./src/routes/userRoute.js";

const app = express();
const port = process.env.PORT;

dbConnect();

app.use(express.json());
app.use("/todoUser", userRoute);

app.listen(port, () => {
  console.log(`server is running ${port}`);
});

