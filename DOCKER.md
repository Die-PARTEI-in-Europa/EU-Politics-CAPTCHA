# Docker Deployment Guide

## Quick Start with Docker Compose

```bash
# Start the server
docker-compose up -d

# View logs
docker-compose logs -f

# Stop the server
docker-compose down
```

The server will be available at `http://localhost:3000`.

## Manual Docker Build

```bash
# Build the image
docker build -t eu-captcha-server .

# Run the container
docker run -d \
  --name eu-captcha-server \
  -p 3000:3000 \
  -e JWT_SECRET="your-secret-key-here" \
  eu-captcha-server

# View logs
docker logs -f eu-captcha-server

# Stop the container
docker stop eu-captcha-server
docker rm eu-captcha-server
```

## Environment Variables

- `PORT` - Server port (default: 3000)
- `JWT_SECRET` - Secret key for JWT token signing (required in production!)
- `NODE_ENV` - Environment (automatically set to "production")

## Production Deployment

**Important:** Always set a secure `JWT_SECRET` in production:

```bash
# Generate a secure secret
openssl rand -base64 32

# Set it in docker-compose.yml or pass as environment variable
docker-compose up -d -e JWT_SECRET="your-secure-secret"
```

## Health Check

The server includes a health check endpoint at `/health`. Docker will automatically monitor it:

```bash
# Check health status
curl http://localhost:3000/health
```

## Endpoints

- `GET /health` - Health check
- `POST /start-task` - Start a new CAPTCHA challenge
- `POST /verify` - Verify CAPTCHA response
- `POST /validate-token` - Validate JWT token

## Notes

- The image uses Node.js 20 Alpine for minimal size (~150MB)
- Production dependencies only (no dev dependencies)
- Automatic cleanup of expired challenges every 5 minutes
- Challenges expire after 5 minutes
- JWT tokens expire after 1 hour (configurable in server/config.js)
