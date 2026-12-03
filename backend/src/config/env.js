import dotenv from "dotenv";
import dns from "node:dns";
dns.setServers(["8.8.8.8", "1.1.1.1"]);
// Sabse pehle load hona chahiye (isliye app.js / passport.js isay pehle import karte hain)
dotenv.config();

const clientUrls = (process.env.CLIENT_URL || "http://localhost:5173")
  .split(",")
  .map((s) => s.trim().replace(/\/$/, ""))
  .filter(Boolean);

export const env = {
  isProd: process.env.NODE_ENV === "production" || Boolean(process.env.VERCEL),
  port: process.env.PORT || 5000,
  mongoUri: process.env.MONGO_URI,
  // JWTSECRECT_KEY purana (typo wala) naam bhi chalta hai
  jwtSecret: process.env.JWT_SECRET || process.env.JWTSECRECT_KEY,
  clientUrls,
  clientUrl: clientUrls[0],
  googleSuccessPath: process.env.GOOGLE_SUCCESS_PATH || "/auth/google/success",
  googleFailurePath: process.env.GOOGLE_FAILURE_PATH || "/login",
  // Frontend alag domain par ho to cookie block ho sakti hai, isliye token query mein bhi bheja jata hai
  googleRedirectWithToken: process.env.GOOGLE_REDIRECT_WITH_TOKEN !== "false",
  // Admin signup sirf is secret code se hota hai (code set na ho to admin signup band)
  adminSignupCode: process.env.ADMIN_SIGNUP_CODE,
  google: {
    clientID: process.env.GOOGLE_CLIENT_ID,
    clientSecret: process.env.GOOGLE_CLIENT_SECRET,
    callbackURL: process.env.GOOGLE_CALLBACK_URL,
  },
  imagekit: {
    privateKey: process.env.IMAGEKIT_PRIVATE_KEY,
    folder: process.env.IMAGEKIT_FOLDER || "/hackathon-project",
  },
};

if (!env.jwtSecret) console.warn("[env] JWT_SECRET missing hai (.env check karo)");
if (!env.mongoUri) console.warn("[env] MONGO_URI missing hai (.env check karo)");
