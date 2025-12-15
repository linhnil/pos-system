# ============================================
# POS Backend - Dockerfile
# ============================================
# Node.js Backend API cho hệ thống POS
# Base image: Node.js 18 Alpine (nhẹ, production-ready)
# ============================================

FROM node:18-alpine

# Set working directory
WORKDIR /app

# ============================================
# COPY PACKAGE FILES
# ============================================
# Copy package.json và package-lock.json trước
# để tận dụng Docker layer caching
# Chỉ rebuild khi dependencies thay đổi
COPY package*.json ./

# ============================================
# INSTALL DEPENDENCIES
# ============================================
# Sử dụng npm ci thay vì npm install:
# - Faster và reliable hơn
# - Sử dụng package-lock.json
# - Clean install
# --only=production: Chỉ install dependencies, không install devDependencies
RUN npm ci --only=production

# ============================================
# COPY APPLICATION CODE
# ============================================
# Copy toàn bộ source code
COPY . .

# ============================================
# CREATE DIRECTORIES
# ============================================
# Tạo thư mục logs để application có thể write logs
RUN mkdir -p logs

# ============================================
# EXPOSE PORT
# ============================================
# Expose port 3000 (internal port)
# Mapping với external port sẽ được config trong docker-compose.yml
EXPOSE 3000

# ============================================
# HEALTH CHECK
# ============================================
# Docker sẽ check health của container
# Gọi endpoint /api/health mỗi 30s
# Nếu fail 3 lần liên tiếp → container unhealthy
HEALTHCHECK --interval=30s --timeout=10s --start-period=40s --retries=3 \
  CMD node -e "require('http').get('http://localhost:3000/api/health', (r) => {process.exit(r.statusCode === 200 ? 0 : 1)})"

# ============================================
# START APPLICATION
# ============================================
# Chạy npm start (được define trong package.json)
# Command: node src/server.js
CMD ["npm", "start"]

# ============================================
# BUILD & RUN
# ============================================
# Build image:
#   docker build -t pos-backend .
#
# Run container:
#   docker run -p 3001:3000 -e DB_HOST=postgres pos-backend
#
# Run với docker-compose:
#   docker-compose up -d backend
# ============================================
