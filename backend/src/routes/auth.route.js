import express from "express";
import passport, { googleEnabled } from "../config/passport.js";
import { env } from "../config/env.js";
import {
  registerUser,
  loginUser,
  getMe,
  logoutUser,
  googleCallback,
} from "../controllers/auth.controller.js";
import { verifyToken } from "../middlewares/auth.middleware.js";

const router = express.Router();

router.post("/register", registerUser);
router.post("/login", loginUser);
router.post("/logout", logoutUser);
router.get("/me", verifyToken, getMe);

const needGoogle = (req, res, next) =>
  googleEnabled
    ? next()
    : res.status(501).json({ message: "Google login is not configured (GOOGLE_* env vars missing)" });

// Frontend ka "Continue with Google" button isi URL par bhejo: <BACKEND>/api/users/google
router.get(
  "/google",
  needGoogle,
  passport.authenticate("google", { scope: ["profile", "email"], session: false })
);

router.get(
  "/google/callback",
  needGoogle,
  passport.authenticate("google", {
    session: false,
    failureRedirect: `${env.clientUrl}${env.googleFailurePath}?error=google_failed`,
  }),
  googleCallback
);

export default router;
