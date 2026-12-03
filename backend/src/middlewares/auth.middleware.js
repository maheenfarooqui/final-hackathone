import jwt from "jsonwebtoken";
import { env } from "../config/env.js";

function getToken(req) {
  const header = req.headers.authorization;
  if (header?.startsWith("Bearer ")) return header.slice(7);
  return req.cookies?.token || null; // cookie ya "Authorization: Bearer <token>" dono chalte hain
}

export function verifyToken(req, res, next) {
  const token = getToken(req);

  if (!token) {
    return res.status(401).json({ message: "Unauthorized. Please log in." });
  }

  try {
    const decoded = jwt.verify(token, env.jwtSecret);
    req.user = { id: decoded.id, role: decoded.role };
    next();
  } catch {
    return res.status(401).json({ message: "Invalid or expired token" });
  }
}

// Login ho to req.user set hoga, warna guest ki tarah aage chala jayega
export function optionalAuth(req, res, next) {
  const token = getToken(req);
  if (token) {
    try {
      const decoded = jwt.verify(token, env.jwtSecret);
      req.user = { id: decoded.id, role: decoded.role };
    } catch {
      /* invalid token ko guest samjho */
    }
  }
  next();
}

export function adminOnly(req, res, next) {
  if (req.user?.role !== "admin") {
    return res.status(403).json({ message: "Forbidden. Admin access required." });
  }
  next();
}
