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
      "INSERT INTO users (username, email, password_hash) VALUES ($1, $2, $3) RETURNING id, username, email",
      [username, email.toLowerCase(), passwordHash]
    );
  }
};
