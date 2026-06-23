import jwt from 'jsonwebtoken';
export const signToken = (user) => {
  const payload = {
    id: user.id,
    name: user.name,
    email: user.email,
    isVerified: user.isVerified,
    isAdmin: user.isAdmin,
  };

  return jwt.sign(payload, process.env.NEXT_PUBLIC_JWT_SECRET, {
    expiresIn: '1d',
  });
};

// export const signEmailToken = (email) => {
//   const payload = {
//     email: email,
//   };
//   return jwt.sign(payload, process.env.JWT_SECRET, {
//     expiresIn: process.env.JWT_EXPIRES_IN,
//   });
// };

export const verifyToken = (token) => {
  return jwt.verify(token, process.env.NEXT_PUBLIC_JWT_SECRET);
};

// module.exports = {
//   signToken,
//   signEmailToken,
//   verifyToken,
// };
