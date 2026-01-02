# EspriMatik - Joke Sharing Platform

🎤 **The Product Hunt for Comedy** - A meritocratic platform where the funniest jokes win, not the most followed.

## 🌟 Features

- **User Authentication** - JWT + OAuth (Google)
- **Joke Submission** - Post original jokes with AI scoring
- **Voting System** - Upvote/downvote with reputation-weighted votes
- **Smart Rankings** - Time-decayed algorithm (Reddit-style "Hot")
- **Weekly Leaderboards** - Top jokes and comedians
- **Moderation Tools** - User reports + admin dashboard
- **AI Integration** - Joke scoring and improvement suggestions
- **Real-time Updates** - Redis caching for performance

## 🏗️ Architecture

### Frontend
- **Next.js 15** (App Router)
- **Tailwind CSS** - Modern, responsive design
- **React Query** - Data fetching & caching

### Backend
- **Node.js + Express** - RESTful API
- **Prisma ORM** - Type-safe database queries
- **PostgreSQL** - Primary database
- **Redis** - Caching & rate limiting
- **OpenAI** - AI-powered features

## 📁 Project Structure

```
esprimatik/
├── app/                    # Next.js frontend
│   ├── page.tsx           # Landing page
│   ├── layout.tsx         # Root layout
│   └── globals.css        # Global styles
├── api/                    # Backend API
│   ├── src/
│   │   ├── modules/       # Feature modules
│   │   │   ├── auth/
│   │   │   ├── jokes/
│   │   │   ├── votes/
│   │   │   ├── rankings/
│   │   │   ├── moderation/
│   │   │   └── ai/
│   │   ├── middlewares/   # Auth, rate limit, errors
│   │   ├── config/        # DB, Redis
│   │   └── utils/         # Helpers
│   └── prisma/
│       └── schema.prisma  # Database schema
└── docs/                   # Documentation
    ├── API_DESIGN.md
    ├── UX_DESIGN.md
    ├── RANKING_ALGORITHM.md
    ├── MODERATION_SYSTEM.md
    └── MVP_ROADMAP.md
```

## 🚀 Quick Start

### Prerequisites
- Node.js 18+
- PostgreSQL 14+
- Redis 7+
- OpenAI API key

### Frontend Setup

```bash
# Install dependencies
npm install

# Run development server
npm run dev
```

Visit `http://localhost:3000`

### Backend Setup

```bash
cd api

# Copy environment variables
cp .env.example .env

# Edit .env with your credentials
# DATABASE_URL, JWT_SECRET, OPENAI_API_KEY, etc.

# Install dependencies
npm install

# Run database migrations
npm run db:migrate

# Start development server
npm run dev
```

API runs on `http://localhost:4000`

## 📊 Database Setup

```bash
# Create PostgreSQL database
createdb esprimatik

# Run Prisma migrations
cd api
npx prisma migrate dev

# (Optional) Seed database
npm run db:seed

# Open Prisma Studio
npm run db:studio
```

## 🔑 Environment Variables

### Frontend (`.env.local`)
```env
NEXT_PUBLIC_API_URL=http://localhost:4000/api
```

### Backend (`api/.env`)
```env
PORT=4000
DATABASE_URL=postgresql://user:password@localhost:5432/esprimatik
JWT_SECRET=your-secret-key
JWT_EXPIRES_IN=7d
REDIS_HOST=127.0.0.1
REDIS_PORT=6379
OPENAI_API_KEY=sk-your-key
NODE_ENV=development
FRONTEND_URL=http://localhost:3000
```

## 📖 API Documentation

See [API_DESIGN.md](./docs/API_DESIGN.md) for complete API reference.

### Key Endpoints

```
POST   /api/auth/register       # Register user
POST   /api/auth/login          # Login
GET    /api/jokes               # Get jokes feed
POST   /api/jokes               # Submit joke
POST   /api/votes               # Vote on joke
GET    /api/rankings/weekly     # Weekly top jokes
GET    /api/rankings/comedians  # Top comedians
POST   /api/moderation/report   # Report joke
```

## 🎯 Ranking Algorithm

Uses **Wilson Score + Time Decay** for fair rankings:

```javascript
hotScore = (netVotes * wilsonScore) / Math.pow(ageInHours + 2, 1.8)
```

- Prevents old jokes from dominating
- Gives new content a fair chance
- Weighted voting based on user reputation

See [RANKING_ALGORITHM.md](./docs/RANKING_ALGORITHM.md) for details.

## 🛡️ Moderation

Multi-layered system:
- **Automated filtering** - AI-powered hate speech detection
- **User reports** - Community moderation
- **Admin tools** - Review queue & actions
- **Penalty system** - Warnings → Bans

See [MODERATION_SYSTEM.md](./docs/MODERATION_SYSTEM.md) for details.

## 🧪 Testing

```bash
# Frontend
npm run test

# Backend
cd api
npm run test
```

## 📦 Deployment

### Frontend (Vercel)
```bash
vercel --prod
```

### Backend (Railway)
```bash
railway up
```

See [MVP_ROADMAP.md](./docs/MVP_ROADMAP.md) for deployment guide.

## 🤝 Contributing

1. Fork the repository
2. Create feature branch (`git checkout -b feature/amazing-feature`)
3. Commit changes (`git commit -m 'Add amazing feature'`)
4. Push to branch (`git push origin feature/amazing-feature`)
5. Open Pull Request

## 📝 License

MIT License - see [LICENSE](LICENSE) file

## 🙏 Acknowledgments

- Inspired by Reddit's ranking algorithm
- UI design influenced by Product Hunt
- Built with ❤️ for comedians everywhere

## 📧 Contact

- Website: [esprimatik.com](https://esprimatik.com)
- Twitter: [@EspriMatik](https://twitter.com/EspriMatik)
- Email: hello@esprimatik.com

---

**Made with 😂 by the EspriMatik Team**
