# Use Node.js 20.11.1 base image
FROM cypress/included:13.15.1

# Set working directory
WORKDIR /app

# Copy package.json and package-lock.json
COPY package*.json ./

# Install dependencies
RUN npm cache clean --force
RUN npm install

# Copy the rest of the application code
COPY . .

# Generate Prisma Client code

# Command to run the app
CMD ["cypress", "run" ]
