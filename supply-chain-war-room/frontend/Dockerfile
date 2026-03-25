FROM node:20-alpine

WORKDIR /app

COPY package*.json ./
# In a real build we'd run npm install, but for this scaffold we assume volume mount for dev
# RUN npm install

COPY . .

CMD ["npm", "run", "dev", "--", "--host"]
