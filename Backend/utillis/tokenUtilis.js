import jwt from "jsonwebtoken";
import dotenv from "dotenv";
dotenv.config();

export const tokenGenerator = (userId) => {
  const accessToken = jwt.sign({ userId }, process.env.JWT_SECRET, {
    expiresIn: process.env.JWT_ACCESS_EXPIRATION || "15m",
  });

  const refreshToken = jwt.sign({ userId }, process.env.REFRESH_TOKEN_KEY, {
    expiresIn: process.env.JWT_REFRESH_EXPIRATION || "7d",
  });

  return { accessToken, refreshToken };
};

export const verifyAccessToken = (token) => {
  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    return decoded;
  } catch (error) {
    throw new Error("Invalid or expired access token");
  }
};

export const verifyRefreshToken = (token) => {
  try {
    const decoded = jwt.verify(token, process.env.REFRESH_TOKEN_KEY);
    return decoded;
  } catch (error) {
    throw new Error("Invalid or expired access token");
  }
};
