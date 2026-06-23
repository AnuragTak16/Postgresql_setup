import { type Application } from "express";
import { user } from "../controllers/user.js";


const userRoute = (app: Application) => {
  app.post("/user", user);
};

export default userRoute;