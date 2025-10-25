import router from "./routes/index";
import express from "express";
import dotenv from "dotenv";
import cors from "cors";
dotenv.config();

const app = express();

app.use(cors());
app.use(express.json());
app.use("/", router);

const PORT = 3000;

app.listen(PORT, () => console.log(`http://localhost:${PORT}`));
