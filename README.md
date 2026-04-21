# 1. Install backend deps
cd backend && npm install

# 2. Install frontend deps  
cd ../frontend && npm create vite@latest . -- --template react
npm install axios

# Install Tailwind CSS
npm install -D tailwindcss postcss autoprefixer
npx tailwindcss init -p

# 3. Add to tailwind.config.js content:
#    "./index.html", "./src/**/*.{js,jsx}"
# 4. Add to src/index.css:
#    @tailwind base; @tailwind components; @tailwind utilities;

# 5. Start MongoDB (if local)
mongod

# 6. Run backend
cd backend && npm run dev

# 7. Run frontend
cd frontend && npm run dev

Key Features

What this app does:

- Translate text between 8+ languages using LibreTranslate (free, open source)
- Auto-detect source language
- Save every translation to MongoDB with timestamps
- View the last 20 translations in history
- Delete individual history items