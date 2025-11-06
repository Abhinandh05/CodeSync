import express from 'express';
import dotenv from 'dotenv';
import cookieParser from 'cookie-parser';
import connectDB from "./config/db.js";

dotenv.config({})
const app = express();
connectDB();

const PORT = process.env.PORT || 8000


app.use(express.json());
app.use(cookieParser());

app.listen(PORT, () => {
    console.log(`Server listen at port ${PORT}`);
})

app.get("/", (_, res) => {
    res.send("API is working!");
});
