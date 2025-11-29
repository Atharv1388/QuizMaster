import { verifyToken } from "../utils/jwt.js";

export const authenticate = (req, res, next) => {
  const header = req.headers?.authorization || "";
  const token = header && header.startsWith("Bearer ") ? header.slice(7) : null;
  try {
    if (!token) {
      return res.status(401).json({ message: "Unauthorized - No token provided" });
    }
    const decoded = verifyToken(token);
    req.user = decoded;
    next();
  } catch (error) {
    return res.status(401).json({ message: "Unauthorized - Invalid token" });
  }
}