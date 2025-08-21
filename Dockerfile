# Use Node.js 20 Alpine for compatibility with modern packages
FROM node:20-alpine

# Set working directory
WORKDIR /app

# Copy package files
COPY package*.json ./

# Install all dependencies (including dev dependencies for build)
RUN npm ci

# Copy source code
COPY . .

# Make start script executable
RUN chmod +x start.sh

# Create a simple health check
HEALTHCHECK --interval=30s --timeout=3s --start-period=5s --retries=3 \
  CMD wget --no-verbose --tries=1 --spider http://localhost:${PORT:-3000}/ || exit 1

# Expose port (Railway will override this)
EXPOSE 3000

# Start the app using the start script
CMD ["./start.sh"]
