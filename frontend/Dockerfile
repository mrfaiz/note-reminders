# Angular Frontend Dockerfile
FROM node:22.19.0-alpine AS build

WORKDIR /app

# Copy package files
COPY package*.json ./

# Install dependencies
RUN npm ci

# Copy source code
COPY . .

# Build the Angular app
RUN npm run build

# Production stage
FROM nginx:alpine

# Copy built app to nginx
COPY --from=build /app/dist/note-reminders-frontend/browser/* /usr/share/nginx/html/

# Add nginx configuration for Angular routing
RUN rm /etc/nginx/conf.d/default.conf
COPY nginx.conf /etc/nginx/conf.d/


# Expose port
EXPOSE 80

CMD ["nginx", "-g", "daemon off;"]
