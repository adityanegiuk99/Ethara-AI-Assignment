import User from "../models/User.js";
import { generateToken } from "../utils/generateToken.js";

function toAuthResponse(user) {
  return {
    id: user._id,
    name: user.name,
    email: user.email
  };
}

export async function signup(req, res, next) {
  try {
    const { name, email, password } = req.body;
    const existingUser = await User.findOne({ email });

    if (existingUser) {
      return res.status(409).json({ message: "Email already in use" });
    }

    const user = await User.create({ name, email, password });

    res.status(201).json({
      token: generateToken(user._id),
      user: toAuthResponse(user)
    });
  } catch (error) {
    next(error);
  }
}

export async function login(req, res, next) {
  try {
    const { email, password } = req.body;
    const user = await User.findOne({ email }).select("+password");

    if (!user || !(await user.comparePassword(password))) {
      return res.status(401).json({ message: "Invalid email or password" });
    }

    res.json({
      token: generateToken(user._id),
      user: toAuthResponse(user)
    });
  } catch (error) {
    next(error);
  }
}

export function me(req, res) {
  res.json({ user: toAuthResponse(req.user) });
}
