# GitHub Repository Setup Instructions

## 1. Create Repository on GitHub

1. Go to https://github.com/new
2. Repository name: `EspriMatik`
3. Description: `🎤 The Product Hunt for Comedy - A meritocratic joke-sharing platform where the funniest jokes win, not the most followed. Built with Next.js, Express, Prisma, and OpenAI.`
4. Public repository
5. **DO NOT** initialize with README, .gitignore, or license
6. Click "Create repository"

## 2. Push to GitHub

Run these commands in your terminal:

```bash
cd "d:\Antigravity projects\esprimatik"

# Add remote (replace YOUR_USERNAME with your GitHub username)
git remote add origin https://github.com/YOUR_USERNAME/EspriMatik.git

# Push to GitHub
git branch -M main
git push -u origin main
```

## 3. Configure Repository Settings

### Add Topics
Go to repository settings and add these topics:
- `nextjs`
- `express`
- `prisma`
- `postgresql`
- `redis`
- `openai`
- `comedy`
- `jokes`
- `typescript`
- `tailwindcss`

### Add Repository Description
Update the About section with:
> 🎤 The Product Hunt for Comedy - A meritocratic joke-sharing platform where the funniest jokes win, not the most followed.

### Enable Discussions (Optional)
Settings → Features → Enable Discussions

### Add Website (Optional)
If you deploy, add the URL to the repository

## 4. Create .env Files

### Frontend `.env.local`
```env
NEXT_PUBLIC_API_URL=http://localhost:4000/api
```

### Backend `api/.env`
```env
PORT=4000
DATABASE_URL=postgresql://postgres:password@localhost:5432/esprimatik
JWT_SECRET=your-super-secret-jwt-key-change-this-in-production
JWT_EXPIRES_IN=7d
REDIS_HOST=127.0.0.1
REDIS_PORT=6379
OPENAI_API_KEY=sk-your-openai-api-key-here
NODE_ENV=development
FRONTEND_URL=http://localhost:3000
```

## 5. Install Dependencies

### Frontend
```bash
npm install
```

### Backend
```bash
cd api
npm install
```

## 6. Setup Database

```bash
# Create PostgreSQL database
createdb esprimatik

# Run migrations
cd api
npx prisma migrate dev --name init

# (Optional) Open Prisma Studio
npx prisma studio
```

## 7. Start Development Servers

### Terminal 1 - Frontend
```bash
npm run dev
```
Visit: http://localhost:3000

### Terminal 2 - Backend
```bash
cd api
npm run dev
```
API: http://localhost:4000

### Terminal 3 - Redis (if not running)
```bash
redis-server
```

## 8. Test the API

```bash
# Health check
curl http://localhost:4000/health

# Register user
curl -X POST http://localhost:4000/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{"username":"test","email":"test@example.com","password":"password123"}'
```

## 9. Next Steps

1. ✅ Code is committed to Git
2. ⏳ Create GitHub repository manually
3. ⏳ Push code to GitHub
4. ⏳ Set up environment variables
5. ⏳ Install dependencies
6. ⏳ Run database migrations
7. ⏳ Start development servers

## 🚀 Ready to Launch!

Your EspriMatik platform is ready for development. Check the README.md for full documentation.
