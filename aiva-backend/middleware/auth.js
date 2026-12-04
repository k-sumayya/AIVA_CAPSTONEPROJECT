const jwt = require('jsonwebtoken');

/**
 * Middleware to verify the HTTP-only JWT cookie (`aiva_token`).
 * Attaches decoded payload (`userId`, `accountType`) to `req.user`.
 */
function verifyToken(req, res, next) {
  const token = req.cookies?.aiva_token;
  if (!token) {
    return res.status(401).json({ message: 'Not authenticated. Please sign in.' });
  }

  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    req.user = decoded;
    next();
  } catch (err) {
    return res.status(401).json({ message: 'Session expired. Please sign in again.' });
  }
}

module.exports = verifyToken;

