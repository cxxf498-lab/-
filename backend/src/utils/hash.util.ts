import bcrypt from 'bcryptjs';

/**
 * Default salt rounds for bcrypt hashing
 * Higher values = more secure but slower
 * 10 rounds is a good balance for most applications
 */
const SALT_ROUNDS = 10;

/**
 * Hash a plain text password
 * @param plainPassword - Plain text password to hash
 * @returns Promise<string> - Hashed password
 */
export const hashPassword = async (plainPassword: string): Promise<string> => {
  try {
    const hashedPassword = await bcrypt.hash(plainPassword, SALT_ROUNDS);
    return hashedPassword;
  } catch (error) {
    throw new Error('Failed to hash password');
  }
};

/**
 * Compare plain text password with hashed password
 * @param plainPassword - Plain text password
 * @param hashedPassword - Hashed password from database
 * @returns Promise<boolean> - True if passwords match, false otherwise
 */
export const comparePassword = async (
  plainPassword: string,
  hashedPassword: string
): Promise<boolean> => {
  try {
    const isMatch = await bcrypt.compare(plainPassword, hashedPassword);
    return isMatch;
  } catch (error) {
    throw new Error('Failed to compare passwords');
  }
};
