import { query as defaultQuery } from "../db";

const runQuery = (executor: any, text: string, params?: any[]) => {
  if (typeof executor === "function") {
    return executor(text, params);
  }
  return executor.query(text, params);
};

export const userQueries = {
  /**
   * Retrieves a user by their email address or username
   */
  async getUserByEmailOrUsername(identifier: string, executor: any = defaultQuery) {
    const ident = identifier.toLowerCase();
    return runQuery(
      executor,
      "SELECT * FROM users WHERE email = $1 OR LOWER(username) = $2",
      [ident, ident]
    );
  },

  /**
   * Checks if a user already exists with the given email or username
   */
  async checkUserExists(email: string, username: string, executor: any = defaultQuery) {
    return runQuery(
      executor,
      "SELECT * FROM users WHERE email = $1 OR LOWER(username) = $2",
      [email.toLowerCase(), (username || "").toLowerCase().trim()]
    );
  },

  /**
   * Inserts a new user record into the database
   */
  async insertUser(username: string, email: string, passwordHash: string, executor: any = defaultQuery) {
    return runQuery(
      executor,
      "INSERT INTO users (username, email, password_hash) VALUES ($1, $2, $3) RETURNING id, username, email, is_verified",
      [username, email.toLowerCase(), passwordHash]
    );
  },

  /**
   * Retrieves a user by their unique ID
   */
  async getUserById(id: string, executor: any = defaultQuery) {
    return runQuery(
      executor,
      "SELECT * FROM users WHERE id = $1",
      [id]
    );
  },

  /**
   * Updates a user's OTP code and its expiration timestamp
   */
  async updateUserOtp(userId: string, code: string | null, expiresAt: Date | null, executor: any = defaultQuery) {
    return runQuery(
      executor,
      "UPDATE users SET otp_code = $1, otp_expires_at = $2 WHERE id = $3 RETURNING *",
      [code, expiresAt, userId]
    );
  },

  /**
   * Updates a user's verification status
   */
  async updateUserVerification(userId: string, isVerified: boolean, executor: any = defaultQuery) {
    return runQuery(
      executor,
      "UPDATE users SET is_verified = $1, otp_code = NULL, otp_expires_at = NULL WHERE id = $2 RETURNING *",
      [isVerified, userId]
    );
  },

  /**
   * Updates a user's username and email profile details
   */
  async updateUserProfile(userId: string, username: string, email: string, executor: any = defaultQuery) {
    return runQuery(
      executor,
      "UPDATE users SET username = $1, email = $2 WHERE id = $3 RETURNING *",
      [username, email.toLowerCase(), userId]
    );
  }
};
