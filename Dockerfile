# Use Node 20 as base
FROM node:20-slim AS builder

# Set working directory
WORKDIR /app

# Copy root package files
COPY package*.json ./

# Install root dependencies
RUN npm install

# Copy server and client folders
COPY server/ ./server/
COPY client/ ./client/

# Build Client
WORKDIR /app/client
RUN npm install
RUN npm run build

# Build Server
WORKDIR /app/server
RUN npm install

# Final Stage
FROM node:20-slim
WORKDIR /app

# Copy built app from builder
COPY --from=builder /app/package*.json ./
COPY --from=builder /app/server ./server
COPY --from=builder /app/client/dist ./client/dist

# Install production dependencies for server
WORKDIR /app/server
RUN npm install --production

# Set Environment
ENV NODE_ENV=production
ENV PORT=8080

# Expose port
EXPOSE 8080

# Start command
CMD ["node", "server.js"]
