// middlewares/adminAuth.js
const adminAuth = (req, res, next) => {
  // For now, simple placeholder. Later you can check req.user.role === 'admin'
  const isAdmin = true;
  if (!isAdmin) return res.status(403).json({ error: "Not authorized" });
  next();
};

module.exports = adminAuth;
