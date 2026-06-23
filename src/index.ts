import cors from "cors";
import "dotenv/config";
import express from "express";
import { user } from './controllers/user.js';

const app = express();

app.use(cors());
app.use(express.json());

app.post("/user", user);

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});