import { UserRepository } from '../repositories/user.repository';
import { hashPassword, comparePassword } from '../utils/hash.util';
import { generateToken } from '../utils/jwt.util';

/**
 * Register Request DTO
 */
export interface RegisterDto {
  username: string;
  email: string;
  password: string;
}

/**
 * Login Request DTO
 */
export interface LoginDto {
  email: string;
  password: string;
}

/**
 * Auth Response DTO
 */
export interface AuthResponse {
  token: string;
  user: {
    id: number;
    username: string;
    email: string;
  };
}

/**
 * Auth Service - Business Logic Layer
 */
export class AuthService {
  private userRepository: UserRepository;

  constructor() {
    this.userRepository = new UserRepository();
  }

  /**
   * User Registration
   */
  async register(data: RegisterDto): Promise<AuthResponse> {
    const { username, email, password } = data;

    // Check if email already exists
    const existingUser = await this.userRepository.findByEmail(email);
    if (existingUser) {
      throw new Error('Email already registered');
    }

    // Hash password
    const hashedPassword = await hashPassword(password);

    // Create user (map username to nickname field)
    const user = await this.userRepository.create({
      email,
      password: hashedPassword,
      nickname: username,
    });

    // Generate JWT token
    const token = generateToken({ userId: user.id, type: 'user' });

    // Return response (exclude password, map nickname back to username)
    return {
      token,
      user: {
        id: user.id,
        username: user.nickname || '',
        email: user.email || '',
      },
    };
  }

  /**
   * User Login
   */
  async login(data: LoginDto): Promise<AuthResponse> {
    const { email, password } = data;

    // Find user by email
    const user = await this.userRepository.findByEmail(email);

    // User not found
    if (!user) {
      throw new Error('Invalid email or password');
    }

    // Check user status
    if (user.status !== 1) {
      throw new Error('Account is disabled');
    }

    // Verify password
    const isPasswordValid = await comparePassword(password, user.password);
    if (!isPasswordValid) {
      throw new Error('Invalid email or password');
    }

    // Generate JWT token
    const token = generateToken({ userId: user.id, type: 'user' });

    // Return response (exclude password, map nickname to username)
    return {
      token,
      user: {
        id: user.id,
        username: user.nickname || '',
        email: user.email || '',
      },
    };
  }
}
