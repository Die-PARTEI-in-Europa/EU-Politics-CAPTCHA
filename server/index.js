import express from 'express';
import cors from 'cors';
import jwt from 'jsonwebtoken';
import crypto from 'crypto';
import { validateCaptcha } from './validator.js';
import { config } from './config.js';
import { getRandomTask } from './tasks.js';

const app = express();
const PORT = config.port;

// Middleware
app.use(cors());
app.use(express.json());

// In-memory store for challenge tokens
// In production, use Redis or another persistent store
const challenges = new Map();

// Cleanup old challenges every 5 minutes
setInterval(() => {
  const now = Date.now();
  const maxAge = 5 * 60 * 1000; // 5 minutes

  for (const [challenge, data] of challenges.entries()) {
    if (now - data.timestamp > maxAge) {
      challenges.delete(challenge);
    }
  }
}, 5 * 60 * 1000);

// Health check
app.get('/health', (req, res) => {
  res.json({ status: 'ok', message: 'EU Politics CAPTCHA Server' });
});

// Start task endpoint - generates challenge token and selects random task
app.post('/start-task', (req, res) => {
  try {
    // Server selects a random task (not client)
    const task = getRandomTask();
    const taskId = task.id;
    const taskType = task.type;

    // Generate cryptographically secure challenge token
    const challenge = crypto.randomBytes(32).toString('hex');

    // Store challenge with metadata
    challenges.set(challenge, {
      taskId,
      taskType,
      timestamp: Date.now(),
      used: false
    });

    res.json({
      challenge,
      taskId,
      taskType,
      expiresIn: 300000 // 5 minutes
    });
  } catch (error) {
    console.error('Start task error:', error);
    res.status(500).json({
      error: 'Server error',
      message: 'Failed to start task'
    });
  }
});

// CAPTCHA verification endpoint
// Returns a signed JWT token if verification passes
app.post('/verify', async (req, res) => {
  try {
    const {
      userResponse,
      timeSpent,
      mouseMovements,
      mouseClicks,
      challenge,
      isTouchDevice
    } = req.body;

    // Validate input
    if (!userResponse || !challenge) {
      return res.status(400).json({
        passed: false,
        error: 'Missing required fields',
        message: 'Invalid request'
      });
    }

    // Validate challenge token
    const challengeData = challenges.get(challenge);

    if (!challengeData) {
      return res.status(401).json({
        passed: false,
        error: 'Invalid challenge',
        message: 'Challenge token not found or expired'
      });
    }

    // Check if challenge was already used (prevent replay attacks)
    if (challengeData.used) {
      return res.status(401).json({
        passed: false,
        error: 'Challenge already used',
        message: 'This challenge token has already been used'
      });
    }

    // Check if challenge is not too old (max 5 minutes)
    const challengeAge = Date.now() - challengeData.timestamp;
    if (challengeAge > 5 * 60 * 1000) {
      challenges.delete(challenge);
      return res.status(401).json({
        passed: false,
        error: 'Challenge expired',
        message: 'Challenge token expired, please try again'
      });
    }

    // Get taskId and taskType from challenge (not from client!)
    const taskId = challengeData.taskId;
    const taskType = challengeData.taskType;

    // Mark challenge as used (prevent replay attacks)
    challengeData.used = true;

    // Perform server-side validation
    const result = await validateCaptcha({
      taskId,
      taskType,
      userResponse,
      timeSpent,
      mouseMovements,
      mouseClicks,
      isTouchDevice
    });

    // Delete challenge after use
    challenges.delete(challenge);

    // If verification passed, generate signed token
    if (result.passed) {
      const token = jwt.sign(
        {
          captchaVerified: true,
          taskId,
          timestamp: Date.now(),
          humanScore: result.humanScore
        },
        config.jwtSecret,
        { expiresIn: config.tokenExpiration }
      );

      res.json({
        ...result,
        token // Signed token to include in form submission
      });
    } else {
      res.json(result);
    }
  } catch (error) {
    console.error('Verification error:', error);
    res.status(500).json({
      passed: false,
      error: 'Server error',
      message: 'Verification failed'
    });
  }
});

// Token validation endpoint for form backend
// Your form backend should call this to verify the CAPTCHA token
app.post('/validate-token', (req, res) => {
  try {
    const { token } = req.body;

    if (!token) {
      return res.status(400).json({
        valid: false,
        error: 'Token is required'
      });
    }

    // Verify JWT token
    const decoded = jwt.verify(token, config.jwtSecret);

    // Check if token is for CAPTCHA verification
    if (!decoded.captchaVerified) {
      return res.status(400).json({
        valid: false,
        error: 'Invalid CAPTCHA token'
      });
    }

    res.json({
      valid: true,
      captchaVerified: true,
      humanScore: decoded.humanScore,
      verifiedAt: decoded.timestamp
    });
  } catch (error) {
    if (error.name === 'TokenExpiredError') {
      return res.status(401).json({
        valid: false,
        error: 'CAPTCHA token expired',
        message: 'Please complete the CAPTCHA again'
      });
    }

    if (error.name === 'JsonWebTokenError') {
      return res.status(401).json({
        valid: false,
        error: 'Invalid CAPTCHA token',
        message: 'Token signature verification failed'
      });
    }

    console.error('Token validation error:', error);
    res.status(500).json({
      valid: false,
      error: 'Server error',
      message: 'Token validation failed'
    });
  }
});

// Start server
app.listen(PORT, () => {
  console.log(`🇪🇺 EU Politics CAPTCHA Server running on http://localhost:${PORT}`);
  console.log(`📍 Verification endpoint: http://localhost:${PORT}/verify`);
});
