import express from "express";
import {
  userRegisterController,
  userLoginController,
  userLogoutcontroller,
  refreshController,
} from "../controllers/userControllers.js";
import { authMiddilewere } from "../middlewere/authMiddilewere.js";

const router = express.Router();

// Define your user-related routes here
router.post("/register", userRegisterController);
router.post("/login", userLoginController);
router.post("/logout", userLogoutcontroller);
router.post("/refresh", refreshController);

export default router;
