import User from "../models/userModels.js";
import { verifyAccessToken } from "../utillis/tokenUtilis.js";

export const authMiddilewere = (req, res, next) => {
  try {
    const token = req.cookies.accessToken;
    if (!accessToken) {
      res.status(400).json({ message: "Unauthorized" });
    }
    const decodedToken = verifyAccessToken(token);
    if (!decodedToken) {
      res.status(400).json({ message: "Unauthorized" });
    }
    req.user = {
      id: decodedToken.userId,
    };
    next();
  } catch (error) {
    res
      .status(500)
      .json({ message: "Authentication failed", error: error.message });
  }
};
