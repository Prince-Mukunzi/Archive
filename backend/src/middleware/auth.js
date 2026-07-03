const jwt = require("jsonwebtoken");

const JWT_SECRET = process.env.JWT_SECRET;

/**
 * Authentication middleware.
 * Reads the "Authorization: Bearer <token>" header, verifies the JWT,
 * and attaches the decoded user payload to req.user.
 * Returns 401 if the token is missing or invalid.
 */
function authenticate(req, res, next) {
  // 1. Read the Authorization header
  const authHeader = req.headers.authorization;

  if (!authHeader || !authHeader.startsWith("Bearer ")) {
    return res.status(401).json({ error: "No token provided" });
  }

  // 2. Extract the token (everything after "Bearer ")
  const token = authHeader.split(" ")[1];

  try {
    // 3. Verify the token and decode the payload
    const decoded = jwt.verify(token, JWT_SECRET);

    // 4. Attach the user info to the request so route handlers can use it
    req.user = decoded;

    // 5. Continue to the next middleware / route handler
    next();
  } catch (error) {
    return res.status(401).json({ error: "Invalid or expired token" });
  }
}

module.exports = { authenticate };
