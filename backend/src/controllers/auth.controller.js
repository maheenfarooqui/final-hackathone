import crypto from "crypto";
import bcrypt from "bcrypt";
import userModel from "../models/user.model.js";
import { env } from "../config/env.js";
import { signToken, setAuthCookie, clearAuthCookie } from "../utils/token.js";

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function safeEqual(a, b) {
  const x = Buffer.from(String(a));
  const y = Buffer.from(String(b));
  return x.length === y.length && crypto.timingSafeEqual(x, y);
}

export async function registerUser(req, res) {
  const username = String(req.body.username || "").trim();
  const email = String(req.body.email || "").trim().toLowerCase();
  const password = String(req.body.password || "");

  if (!username || !email || !password) {
    return res.status(400).json({ message: "username, email and password are required" });
  }
  if (!EMAIL_RE.test(email)) {
    return res.status(400).json({ message: "Invalid email address" });
  }
  if (password.length < 6) {
    return res.status(400).json({ message: "Password must be at least 6 characters" });
  }

  // Role: default "user". "admin" sirf tab jab sahi ADMIN_SIGNUP_CODE diya ho.
  let role = "user";
  if (req.body.role === "admin") {
    if (!env.adminSignupCode) {
      return res.status(403).json({ message: "Admin signup is disabled" });
    }
    if (!safeEqual(req.body.adminCode || "", env.adminSignupCode)) {
      return res.status(403).json({ message: "Invalid admin code" });
    }
    role = "admin";
  }

  const exists = await userModel.findOne({ $or: [{ username }, { email }] });
  if (exists) {
    return res.status(409).json({ message: "User Already Exists" });
  }

  const hash = await bcrypt.hash(password, 12);

  const user = await userModel.create({ username, email, password: hash, role });

  const token = signToken(user);
  setAuthCookie(res, token);
  res.status(201).json({ message: "User created successfully", user, token });
}

export async function loginUser(req, res) {
  // email, username ya identifier, teeno mein se kuch bhi chalega
  const identifier = String(
    req.body.identifier || req.body.email || req.body.username || ""
  ).trim();
  const password = String(req.body.password || "");

  if (!identifier || !password) {
    return res.status(400).json({ message: "email/username and password are required" });
  }

  const user = await userModel
    .findOne({ $or: [{ email: identifier.toLowerCase() }, { username: identifier }] })
    .select("+password");

  if (!user) {
    return res.status(401).json({ message: "Invalid credentials" });
  }
  if (!user.password) {
    return res.status(400).json({ message: "This account uses Google login" });
  }

  const ok = await bcrypt.compare(password, user.password);
  if (!ok) {
    return res.status(401).json({ message: "Invalid credentials" });
  }

  const token = signToken(user);
  setAuthCookie(res, token);
  res.status(200).json({ message: "Login successful", user, token });
}

export async function getMe(req, res) {
  const user = await userModel.findById(req.user.id);
  if (!user) return res.status(404).json({ message: "User not found" });
  res.status(200).json({ user });
}

export function logoutUser(req, res) {
  clearAuthCookie(res);
  res.status(200).json({ message: "Logged out" });
}

// Google login ke baad passport yahan bhejta hai
export function googleCallback(req, res) {
  const token = signToken(req.user);
  setAuthCookie(res, token);

  const url = new URL(env.googleSuccessPath, env.clientUrl);
  if (env.googleRedirectWithToken) url.searchParams.set("token", token);
  res.redirect(url.toString());
}
