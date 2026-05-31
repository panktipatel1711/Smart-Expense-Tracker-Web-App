const jwt = require('jsonwebtoken');

module.exports = function (req, res, next) {
  const authorizationHeader = req.headers.authorization;
  
  if (!authorizationHeader || !authorizationHeader.startsWith('Bearer ')) {
    return res.status(401).json({ error: 'Access rejected. Identity authorization token dropped.' });
  }

  const identityToken = authorizationHeader.split(' ')[1];
  try {
    const verifiedUserContext = jwt.verify(identityToken, process.env.JWT_SECRET);
    req.user = verifiedUserContext;
    next();
  } catch (error) {
    return res.status(401).json({ error: 'Operation rejected. Token confirmation failure.' });
  }
};