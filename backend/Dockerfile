FROM node:25-alpine

# Set working directory
WORKDIR /app

# Copy package files
COPY package*.json ./

# Install dependencies
RUN npm install

# Install ffmpeg
USER root
RUN apk update && apk add --no-cache ffmpeg && rm -rf /var/cache/apk/*

# Copy application files
COPY --chown=node:node . .

# Create tmp directory with proper permissions for video merging
RUN mkdir -p tmp && chown -R node:node /app/tmp

# Switch to node user for runtime
USER node

# Expose the application port
EXPOSE 3000

# Start the application
CMD ["npm", "start"]
