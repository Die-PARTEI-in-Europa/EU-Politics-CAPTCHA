# Form Integration Guide

This guide explains how to integrate the EU Politics CAPTCHA into your forms with server-side token validation.

## Flow Overview

```
1. CAPTCHA requests challenge token from server
   ↓
2. Server issues cryptographically secure challenge
   ↓
3. User completes CAPTCHA task
   ↓
4. CAPTCHA sends answer + challenge + behavioral data to server
   ↓
5. Server validates challenge token (one-time use, time-limited)
   ↓
6. Server validates answer + bot detection from raw data
   ↓
7. Server returns signed JWT token (if passed)
   ↓
8. Client stores token in form
   ↓
9. User submits form with token
   ↓
10. Your backend validates token before processing form
```

**Security:** Challenge tokens prevent replay attacks and ensure data authenticity. Each challenge can only be used once and expires after 5 minutes.

## Setup

### 1. Install Dependencies

```bash
npm install
```

Required packages:
- `express` - Web server
- `jsonwebtoken` - Token signing/verification
- `cors` - CORS support

### 2. Configure JWT Secret

**IMPORTANT:** Set a secure JWT secret in production!

```javascript
// server/config.js
export const config = {
  jwtSecret: process.env.JWT_SECRET || 'your-secret-key-change-in-production',
  tokenExpiration: '5m', // Token expires after 5 minutes
  port: 3000
};
```

**In production, use environment variable:**

```bash
export JWT_SECRET="your-very-secure-random-secret-key"
```

## Client Integration

### Basic Example

```html
<!DOCTYPE html>
<html>
<head>
  <link rel="stylesheet" href="style.css">
</head>
<body>
  <form id="my-form">
    <input type="text" name="name" required>
    <input type="email" name="email" required>

    <!-- CAPTCHA Container -->
    <div id="captcha"></div>

    <!-- Hidden field for token -->
    <input type="hidden" id="captcha-token" name="captchaToken">

    <button type="submit" id="submit-btn" disabled>Submit</button>
  </form>

  <script type="module">
    import { EUCaptcha } from './euCaptcha.v2.js';

    let captcha = null;

    // Initialize CAPTCHA
    captcha = new EUCaptcha('captcha', {
      serverUrl: 'http://localhost:3000/verify',
      autoHide: true, // Auto-hide task after success (default: true)
      autoHideDelay: 2000, // Delay before hiding task (default: 2000ms)
      onSuccess: (result) => {
        // Store token in hidden field
        document.getElementById('captcha-token').value = result.token;

        // Enable submit button
        document.getElementById('submit-btn').disabled = false;

        console.log('CAPTCHA verified! Token:', result.token);
      },
      onFailure: () => {
        document.getElementById('submit-btn').disabled = true;
      }
    });

    // Handle form submission
    document.getElementById('my-form').addEventListener('submit', async (e) => {
      e.preventDefault();

      const formData = new FormData(e.target);
      const data = {
        name: formData.get('name'),
        email: formData.get('email'),
        captchaToken: formData.get('captchaToken')
      };

      // Send to your backend
      const response = await fetch('/api/submit-form', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data)
      });

      // Handle response...
    });
  </script>
</body>
</html>
```

### Advanced: Check Verification Status

```javascript
const captcha = new EUCaptcha('captcha', { /* ... */ });

// Check if verified
if (captcha.isVerified()) {
  console.log('User has completed CAPTCHA');
}

// Get token manually
const token = captcha.getToken();
```

### Auto-Hide Configuration

By default, the CAPTCHA automatically hides **only the task area** (keeping the success message, header, and footer visible) 2 seconds after successful verification. You can customize this behavior:

```javascript
// Default behavior - hides only the task, keeps everything else visible
const captcha = new EUCaptcha('captcha', {
  autoHide: true,        // Default: true
  autoHideDelay: 2000    // Default: 2000ms
});

// Result after success:
// ✅ Header stays ("🇪🇺 EU Politics CAPTCHA")
// ✅ Success message stays ("Welcome, Human! Human Score: 85%")
// ✅ Footer stays ("🔒 Privacy-friendly...")
// ❌ Task disappears (the interactive question/challenge)

// Disable auto-hide completely (useful for demo pages)
const captcha = new EUCaptcha('captcha', {
  autoHide: false
});

// Custom delay (hide task after 5 seconds)
const captcha = new EUCaptcha('captcha', {
  autoHideDelay: 5000
});
```

**What gets hidden:**

Only the `.eu-captcha-task-container` element (the interactive task itself) disappears. The CAPTCHA framework remains visible with the success message, so users know they've been verified.

## Server Integration

### Validate Token in Your Backend

Your backend should validate the CAPTCHA token before processing the form:

```javascript
// Example: Node.js/Express backend
import express from 'express';
import fetch from 'node-fetch';

const app = express();
app.use(express.json());

app.post('/api/submit-form', async (req, res) => {
  const { name, email, captchaToken } = req.body;

  // 1. Validate CAPTCHA token with verification server
  const captchaResponse = await fetch('http://localhost:3000/validate-token', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ token: captchaToken })
  });

  const captchaResult = await captchaResponse.json();

  // 2. Check if token is valid
  if (!captchaResult.valid) {
    return res.status(400).json({
      error: 'CAPTCHA verification failed',
      message: captchaResult.message || 'Please complete the CAPTCHA'
    });
  }

  // 3. Token is valid! Process form data
  console.log('CAPTCHA verified! Human score:', captchaResult.humanScore);

  // Your form processing logic here...
  // Save to database, send email, etc.

  res.json({
    success: true,
    message: 'Form submitted successfully'
  });
});

app.listen(4000);
```

### Python (Flask) Example

```python
from flask import Flask, request, jsonify
import requests

app = Flask(__name__)

@app.route('/api/submit-form', methods=['POST'])
def submit_form():
    data = request.json
    captcha_token = data.get('captchaToken')

    # Validate CAPTCHA token
    captcha_response = requests.post(
        'http://localhost:3000/validate-token',
        json={'token': captcha_token}
    )

    captcha_result = captcha_response.json()

    if not captcha_result.get('valid'):
        return jsonify({
            'error': 'CAPTCHA verification failed',
            'message': captcha_result.get('message', 'Please complete the CAPTCHA')
        }), 400

    # Token is valid! Process form
    print(f"CAPTCHA verified! Human score: {captcha_result.get('humanScore')}")

    # Your form processing logic...

    return jsonify({
        'success': True,
        'message': 'Form submitted successfully'
    })

if __name__ == '__main__':
    app.run(port=4000)
```

### PHP Example

```php
<?php
// submit-form.php

$data = json_decode(file_get_contents('php://input'), true);
$captchaToken = $data['captchaToken'] ?? '';

// Validate CAPTCHA token
$captchaResponse = file_get_contents('http://localhost:3000/validate-token', false, stream_context_create([
    'http' => [
        'method' => 'POST',
        'header' => 'Content-Type: application/json',
        'content' => json_encode(['token' => $captchaToken])
    ]
]));

$captchaResult = json_decode($captchaResponse, true);

if (!$captchaResult['valid']) {
    http_response_code(400);
    echo json_encode([
        'error' => 'CAPTCHA verification failed',
        'message' => $captchaResult['message'] ?? 'Please complete the CAPTCHA'
    ]);
    exit;
}

// Token is valid! Process form
echo json_encode([
    'success' => true,
    'message' => 'Form submitted successfully',
    'humanScore' => $captchaResult['humanScore']
]);
?>
```

## API Endpoints

### POST `/start-task`

Request a challenge token before starting a CAPTCHA task.

**Request:**
```json
{
  "taskId": 1,
  "taskType": "multiple-choice"
}
```

**Response:**
```json
{
  "challenge": "a1b2c3d4e5f6...64-byte-hex-token",
  "taskId": 1,
  "taskType": "multiple-choice",
  "expiresIn": 300000
}
```

**Security:** The challenge token is cryptographically secure (crypto.randomBytes), tied to the specific task, and expires after 5 minutes.

### POST `/verify`

Verify CAPTCHA answer and return signed token.

**Request:**
```json
{
  "taskId": 1,
  "taskType": "multiple-choice",
  "userResponse": { "selectedOption": 3 },
  "timeSpent": 5420,
  "mouseMovements": [
    { "x": 120, "y": 340, "time": 0 },
    { "x": 125, "y": 342, "time": 150 },
    { "x": 130, "y": 345, "time": 300 }
  ],
  "mouseClicks": 4,
  "challenge": "a1b2c3d4e5f6...challenge-token-from-start-task"
}
```

**Note:**
- The client sends raw mouse movement data (array of coordinates and timestamps)
- The server calculates the `humanScore` from this behavioral data to prevent client-side manipulation
- The challenge token is validated (must exist, not used, not expired, matches task)

**Response (Success):**
```json
{
  "passed": true,
  "isCorrect": true,
  "humanScore": 0.85,
  "message": "Verification successful!",
  "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..."
}
```

**Response (Failure - Incorrect Answer):**
```json
{
  "passed": false,
  "isCorrect": false,
  "message": "Incorrect answer",
  "humanScore": 0.42
}
```

**Response (Failure - Invalid Challenge):**
```json
{
  "passed": false,
  "error": "Invalid challenge",
  "message": "Challenge token not found or expired"
}
```

**Response (Failure - Challenge Already Used):**
```json
{
  "passed": false,
  "error": "Challenge already used",
  "message": "This challenge token has already been used"
}
```

**Response (Failure - Challenge Expired):**
```json
{
  "passed": false,
  "error": "Challenge expired",
  "message": "Challenge token expired, please try again"
}
```

### POST `/validate-token`

Validate a CAPTCHA token (called by your form backend).

**Request:**
```json
{
  "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..."
}
```

**Response (Valid):**
```json
{
  "valid": true,
  "captchaVerified": true,
  "humanScore": 0.85,
  "verifiedAt": 1699123456789
}
```

**Response (Invalid/Expired):**
```json
{
  "valid": false,
  "error": "CAPTCHA token expired",
  "message": "Please complete the CAPTCHA again"
}
```

## Security Best Practices

### 1. Always Validate Server-Side

**Never trust client-side validation alone!**

```javascript
// ❌ BAD: Only checking on client
if (captcha.isVerified()) {
  submitForm(); // Can be bypassed!
}

// ✅ GOOD: Validate token on server
const response = await fetch('/api/submit', {
  body: JSON.stringify({ captchaToken })
});
```

### 2. Use Environment Variables

```bash
# .env file
JWT_SECRET=super-secret-key-min-32-characters-long
PORT=3000
```

```javascript
import dotenv from 'dotenv';
dotenv.config();

export const config = {
  jwtSecret: process.env.JWT_SECRET,
  port: process.env.PORT || 3000
};
```

### 3. Set Token Expiration

Tokens expire after 5 minutes by default. Adjust in `server/config.js`:

```javascript
export const config = {
  tokenExpiration: '10m', // 10 minutes
  // or
  tokenExpiration: '300', // 300 seconds
};
```

### 4. Use HTTPS in Production

```javascript
const captcha = new EUCaptcha('captcha', {
  serverUrl: 'https://your-domain.com/verify', // HTTPS!
});
```

### 5. Rate Limiting

Add rate limiting to prevent abuse:

```javascript
import rateLimit from 'express-rate-limit';

const limiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 minutes
  max: 10 // limit each IP to 10 requests per windowMs
});

app.post('/verify', limiter, async (req, res) => {
  // ...
});
```

## Troubleshooting

### Token Expired

**Error:** "CAPTCHA token expired"

**Solution:** Token is only valid for 5 minutes. User must complete CAPTCHA again.

### Invalid Token Signature

**Error:** "Token signature verification failed"

**Cause:** JWT secret mismatch between verification server and your backend.

**Solution:** Ensure both servers use the same `JWT_SECRET`.

### CORS Issues

**Error:** "CORS policy: No 'Access-Control-Allow-Origin' header"

**Solution:** The verification server already has CORS enabled. If using a different backend, add CORS:

```javascript
import cors from 'cors';
app.use(cors());
```

## Testing

See the complete example: `client/form-example.html`

```bash
npm run dev:all
# Open http://localhost:5173/form-example.html
```

## Production Deployment

1. Set secure `JWT_SECRET` environment variable
2. Use HTTPS for all endpoints
3. Add rate limiting
4. Configure CORS properly
5. Monitor token validation failures
6. Set up logging
7. **Use Redis for challenge storage** (instead of in-memory Map)

### Production Challenge Storage

The current implementation uses an in-memory Map for challenge tokens. **For production, use Redis:**

```javascript
// Install Redis client
npm install redis

// server/index.js
import { createClient } from 'redis';

const redis = createClient({
  url: process.env.REDIS_URL || 'redis://localhost:6379'
});

await redis.connect();

// Store challenge with TTL (5 minutes)
await redis.setEx(
  `challenge:${challenge}`,
  300, // 5 minutes TTL
  JSON.stringify({ taskId, taskType, timestamp: Date.now() })
);

// Retrieve challenge
const data = await redis.get(`challenge:${challenge}`);
const challengeData = data ? JSON.parse(data) : null;

// Delete after use
await redis.del(`challenge:${challenge}`);
```

**Benefits:**
- Scales across multiple server instances
- Automatic TTL (time-to-live) for expiration
- Persistent storage
- Better performance

## Need Help?

- Check the example: `client/form-example.html`
- Server code: `server/index.js`
- GitHub Issues: [Report problems](https://github.com/your-repo/issues)
