import User from "../models/userModels.js";
import { verifyRefreshToken } from "../utillis/tokenUtilis.js";
import bcrypt from "bcrypt";
import { tokenGenerator } from "../utillis/tokenUtilis.js";

export const userRegisterController = async (req, res) => {
  try {
    const { username, email, password } = req.body;
    if (!username || !email || !password) {
      return res.status(400).json({ message: "All fields are required" });
    }
    const existingUser = await User.findOne({ email: email.toLowerCase() });
    if (existingUser) {
      return res.status(409).json({ message: "User allready exists" });
    }
    const hashedPassword = await bcrypt.hash(password, 10);
    const newUser = new User({
      username,
      email: email.toLowerCase(),
      password: hashedPassword,
    });
    await newUser.save();
    return res
      .status(201)
      .json({ message: "user created successfully", user: newUser });
  } catch (error) {
    res
      .status(500)
      .json({ message: "Registration failed", error: error.message });
  }
};

export const userLoginController = async (req, res) => {
  try {
    const { email, password } = req.body;
    if (!email || !password) {
      return res.status(400).json({ message: "All fields are required" });
    }
    const existingUser = await User.findOne({ email: email.toLowerCase() });
    if (!existingUser) {
      return res
        .status(409)
        .json({ message: "User not found. Please signup first" });
    }
    const isPasswordMatched = await bcrypt.compare(
      password,
      existingUser.password
    );
    if (!isPasswordMatched) {
      return res.status(401).json({ message: "Invalid credentials" });
    }
    const { accessToken, refreshToken } = tokenGenerator(existingUser._id);
    const userResponse = {
      id: existingUser._id,
      username: existingUser.username,
      email: existingUser.email,
    };

    res.cookie("accessToken", accessToken, {
      httpOnly: true,
      secure: false,
      sameSite: "lax",
      maxAge: 15 * 60 * 1000,
    });
    res.cookie("refreshToken", refreshToken, {
      httpOnly: true,
      secure: false,
      sameSite: "lax",
      maxAge: 7 * 24 * 60 * 60 * 1000,
    });

    return res.status(200).json({
      message: "Login successful",
      user: userResponse,
    });
  } catch (error) {
    res.status(400).json({
      message: "something went wrong during login",
      error: error.message,
    });
  }
};

export const getAllUsersController = async (req, res) => {
  try {
    const users = await User.find().select("-password");
    return res.status(200).json({ users });
  } catch (error) {
    res
      .status(500)
      .json({ message: "Fetching users failed", error: error.message });
  }
};


export const userLogoutcontroller = async (req, res) => {
  try {
    res.clearCookie("accessToken", {
      httpOnly: true,
      secure: false,
      sameSite: "lax",
    });
    res.clearCookie("refreshToken", {
      httpOnly: true,
      secure: false,
      sameSite: "lax",
    });

    return res.status(200).json({ message: "Logout successful" });
  } catch (error) {
    res.status(500).json({
      message: "something went wrong during logout",
      error: error.message,
    });
  }
};

export const refreshController = (req, res) => {
  try {
    const refreshToken = req.cookies.refreshToken;
    if (!refreshToken) {
      return res.status(400).json({ message: "Token is missing" });
    }
    const decoded = verifyRefreshToken(refreshToken);
    if (!decoded) {
      return res
        .status(400)
        .json({ message: "Invalid or expired refresh token" });
    }
    const newAccesstoken = tokenGenerator(decoded.userId);
    res.cookie("accessToken", newAccesstoken, {
      httpOnly: true,
      secure: false,
      sameSite: "lax",
      maxAge: 15 * 60 * 1000,
    });
    return res.status(200).json({ message: "Token refreshed" });
  } catch (error) {
    res.status(400).json({
      message: "something went wrong during login",
      error: error.message,
    });
  }
};
