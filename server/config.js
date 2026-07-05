/**
 * Server Configuration
 */

export const config = {
  // JWT secret for signing CAPTCHA tokens
  // IMPORTANT: In production, use environment variable!
  jwtSecret: process.env.JWT_SECRET || 'your-secret-key-change-in-production',

  // Token expiration time (5 minutes)
  tokenExpiration: '5m',

  // Server port
  port: process.env.PORT || 3000
};
