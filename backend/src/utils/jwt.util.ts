import jwt from 'jsonwebtoken';

/**
 * JWT Payload Interface
 */
export interface JwtPayload {
  userId: number;
  type: 'user' | 'admin'; // 区分普通用户和管理员
}

/**
 * JWT Decoded Payload (includes standard JWT fields)
 */
export interface DecodedToken extends JwtPayload {
  iat: number; // issued at
  exp: number; // expiration time
}

/**
 * Generate JWT Token
 * @param payload - User information to encode
 * @returns JWT token string
 */
export const generateToken = (payload: JwtPayload): string => {
  const secret = process.env.JWT_SECRET;
  const expiresIn = process.env.JWT_EXPIRES_IN || '7d';

  if (!secret) {
    throw new Error('JWT_SECRET is not defined in environment variables');
  }

  return jwt.sign(payload, secret, { expiresIn });
};

/**
 * Verify JWT Token
 * @param token - JWT token string
 * @returns Decoded payload
 * @throws Error if token is invalid or expired
 */
export const verifyToken = (token: string): DecodedToken => {
  const secret = process.env.JWT_SECRET;

  if (!secret) {
    throw new Error('JWT_SECRET is not defined in environment variables');
  }

  try {
    const decoded = jwt.verify(token, secret) as DecodedToken;
    return decoded;
  } catch (error) {
    if (error instanceof jwt.TokenExpiredError) {
      throw new Error('Token has expired');
    }
    if (error instanceof jwt.JsonWebTokenError) {
      throw new Error('Invalid token');
    }
    throw error;
  }
};
