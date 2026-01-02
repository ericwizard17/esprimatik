# EspriMatik MVP Roadmap (30 Days)

## Overview
**Realistic 30-day development plan** for a solo developer or 2-person team to launch a **functional, viral-ready** joke-sharing platform.

**Philosophy:** Ship fast, validate, iterate. Don't build features users don't want.

---

## 1. MVP Feature Set (Must-Have)

### Core Features
✅ **User Authentication**
- Email/password registration
- Google OAuth login
- JWT-based sessions

✅ **Joke CRUD**
- Submit joke (text only, 10-500 chars)
- View feed (infinite scroll)
- Delete own jokes

✅ **Voting System**
- Upvote/downvote
- One vote per user per joke
- Real-time vote count updates

✅ **Basic Rankings**
- "Hot" feed (time-decayed)
- "New" feed (chronological)
- Weekly top 10 jokes

✅ **Minimal Moderation**
- User reporting (spam, offensive)
- Admin dashboard to delete jokes
- Profanity filter (basic keyword list)

### Non-Negotiable Quality Standards
- **Mobile-responsive** (70% of traffic will be mobile)
- **<2s page load** (or users bounce)
- **SEO-friendly** (OpenGraph tags for social sharing)

---

## 2. Features to Postpone (Post-MVP)

### Phase 2 (After Product-Market Fit)
❌ **Categories** - Start with "All Jokes", add later
❌ **User Profiles** - Show username only, full profiles later
❌ **Comments** - Voting is enough for engagement
❌ **Badges/Achievements** - Gamification can wait
❌ **AI Joke Scoring** - Manual voting is sufficient
❌ **Advanced Moderation** - Start with basic reports
❌ **Notifications** - Email only for bans, no in-app alerts
❌ **Search** - Not critical for discovery initially

### Why Postpone?
- **Faster Launch:** Each feature adds 3-5 days
- **Validation First:** Don't build what users don't need
- **Technical Debt:** Complex features slow iteration

---

## 3. 30-Day Development Roadmap

### Week 1: Foundation (Days 1-7)
**Goal:** Working backend + database

| Day | Task | Hours | Deliverable |
|-----|------|-------|-------------|
| 1-2 | Database schema (Prisma) | 8 | `schema.prisma` with Users, Jokes, Votes |
| 2-3 | Auth endpoints (register, login, OAuth) | 10 | `/api/auth/*` working |
| 3-4 | Joke CRUD endpoints | 8 | `/api/jokes/*` working |
| 4-5 | Voting endpoints | 6 | `/api/votes/*` working |
| 5-6 | Ranking algorithm (basic) | 8 | Hot feed returns sorted jokes |
| 6-7 | Testing + bug fixes | 8 | Postman collection, all endpoints green |

**Milestone:** Backend API fully functional

---

### Week 2: Frontend Core (Days 8-14)
**Goal:** Users can post and vote on jokes

| Day | Task | Hours | Deliverable |
|-----|------|-------|-------------|
| 8-9 | Landing page | 10 | Hero, CTA, stats section |
| 9-10 | Auth UI (login/signup modals) | 8 | Google OAuth + email forms |
| 10-11 | Feed page (infinite scroll) | 10 | Jokes load, vote buttons work |
| 11-12 | Submit joke page | 6 | Form with validation |
| 12-13 | Rankings page | 6 | Weekly top 10 list |
| 13-14 | Mobile responsive + polish | 8 | Works on iPhone/Android |

**Milestone:** Users can sign up, post, and vote

---

### Week 3: Polish & Moderation (Days 15-21)
**Goal:** Platform is safe and delightful

| Day | Task | Hours | Deliverable |
|-----|------|-------|-------------|
| 15-16 | Profanity filter | 6 | Basic keyword blocking |
| 16-17 | Report system | 8 | Users can flag jokes |
| 17-18 | Admin dashboard | 8 | Moderators can delete jokes |
| 18-19 | SEO (meta tags, sitemap) | 6 | Social sharing works |
| 19-20 | Performance optimization | 8 | Redis caching, image optimization |
| 20-21 | Bug bash + UX fixes | 10 | Fix top 10 user-reported issues |

**Milestone:** Platform is production-ready

---

### Week 4: Launch Prep (Days 22-30)
**Goal:** Go live and get first 100 users

| Day | Task | Hours | Deliverable |
|-----|------|-------|-------------|
| 22-23 | Deploy to Vercel/Railway | 8 | Live URL (esprimatik.com) |
| 23-24 | Analytics setup (Plausible/GA) | 4 | Track signups, posts, votes |
| 24-25 | Legal pages (Privacy, Terms) | 6 | Compliance for ads/monetization |
| 25-26 | Seed content (50 jokes) | 6 | Platform doesn't look empty |
| 26-27 | Soft launch (friends/family) | 8 | Get feedback, fix critical bugs |
| 27-28 | Public launch (Twitter, Reddit) | 8 | Post on r/Turkey, Twitter |
| 28-30 | Monitor + iterate | 12 | Fix bugs, respond to feedback |

**Milestone:** 100 users, 500 jokes, 2000 votes

---

## 4. Metrics to Validate Product-Market Fit

### North Star Metric
**Daily Active Users (DAU) / Monthly Active Users (MAU) > 20%**
- *Rationale:* Sticky products have high DAU/MAU ratio
- *Target:* 20% = users return 6 days/month

### Secondary Metrics
| Metric | Target | Why It Matters |
|--------|--------|----------------|
| **Signup → First Post** | >40% | Activation rate |
| **Votes per User per Session** | >5 | Engagement depth |
| **D1 Retention** | >30% | Do users come back? |
| **D7 Retention** | >15% | Habit formation |
| **Viral Coefficient** | >0.5 | Organic growth |

### Red Flags (Pivot Signals)
- ❌ <10% signup conversion from landing page
- ❌ <5% D1 retention
- ❌ Average session <2 minutes
- ❌ No organic growth after 2 weeks

---

## 5. Early Growth Strategies

### Pre-Launch (Week 4)
**Goal:** Build anticipation

1. **Twitter Thread:** "I'm building a meritocratic joke platform. Here's why..."
   - Share problem, solution, vision
   - Ask for beta testers
   - Target: 50 email signups

2. **Product Hunt Prep:**
   - Create teaser page
   - Line up 5 "hunters" to upvote on launch day

### Launch Week (Week 4)
**Goal:** Get first 100 users

1. **Reddit Launch:**
   - Post on r/Turkey, r/Jokes, r/SideProject
   - Title: "I built a platform where the funniest jokes win, not the most followed"
   - Include demo GIF

2. **Twitter Launch:**
   - Tweet thread with screenshots
   - Tag Turkish tech influencers
   - Use hashtags: #MadeInTurkey #Startup

3. **Hacker News:**
   - Post as "Show HN: EspriMatik - Reddit for Jokes"
   - Best time: Tuesday 8am PST

### Growth Loops (Post-Launch)
**Goal:** Viral growth without paid ads

1. **Social Sharing:**
   - Every joke has "Share on Twitter" button
   - Auto-generates tweet: "😂 [joke text] via @EspriMatik"
   - Watermark on shared images

2. **Weekly Email:**
   - "Top 10 Jokes This Week"
   - Sent to all users every Monday
   - CTA: "Submit your joke"

3. **Comedian Outreach:**
   - DM 50 Turkish comedians on Instagram
   - Offer: "Your jokes, ranked by real people, not algorithms"

4. **Content Marketing:**
   - Blog: "Why Most Joke Platforms Fail (And How We're Different)"
   - SEO keywords: "en komik espriler", "espri platformu"

---

## 6. Tech Stack (Optimized for Speed)

### Frontend
- **Next.js 15** (App Router)
- **Tailwind CSS** (no custom CSS)
- **React Query** (data fetching)

### Backend
- **Node.js + Express** (simple, fast)
- **Prisma ORM** (type-safe DB queries)
- **PostgreSQL** (Supabase free tier)
- **Redis** (Upstash free tier for caching)

### Infrastructure
- **Vercel** (frontend hosting, free tier)
- **Railway** (backend hosting, $5/month)
- **Cloudflare** (CDN, free tier)

### Third-Party Services
- **Supabase Auth** (OAuth, free)
- **Plausible Analytics** (privacy-friendly, $9/month)
- **Resend** (transactional emails, free tier)

**Total Monthly Cost:** <$20

---

## 7. Risk Mitigation

### Technical Risks
| Risk | Mitigation |
|------|-----------|
| Database crashes | Automated backups (Supabase) |
| Spam flood | Rate limiting (30 req/min) |
| Server overload | Horizontal scaling (Railway) |

### Product Risks
| Risk | Mitigation |
|------|-----------|
| No users | Pre-launch waitlist |
| Low engagement | A/B test feed algorithm |
| Toxic content | Profanity filter + reports |

### Business Risks
| Risk | Mitigation |
|------|-----------|
| Copycat competitors | Move fast, build community |
| Legal issues | Privacy policy, GDPR compliance |
| Burnout | Scope creep control |

---

## 8. Success Criteria (End of Month 1)

### Minimum Viable Success
- ✅ 100 registered users
- ✅ 500 jokes posted
- ✅ 2,000 votes cast
- ✅ 20% D1 retention
- ✅ 0 critical bugs

### Stretch Goals
- 🎯 500 users
- 🎯 2,000 jokes
- 🎯 10,000 votes
- 🎯 Product Hunt top 10
- 🎯 First viral joke (1000+ upvotes)

---

## 9. Post-MVP Roadmap (Month 2-3)

### If PMF is Validated
**Phase 2 Features:**
1. User profiles with stats
2. Categories (Dark Humor, Tech, etc.)
3. Comments on jokes
4. Notifications
5. AI joke improvement suggestions
6. Mobile app (React Native)

### If PMF is NOT Validated
**Pivot Options:**
1. Niche down (e.g., "Tech Jokes Only")
2. Add video jokes (TikTok-style)
3. B2B pivot (corporate team-building tool)

---

## 10. Daily Routine (Solo Developer)

### Time Allocation
- **8am-12pm:** Deep work (coding)
- **12pm-1pm:** Break
- **1pm-3pm:** Testing + bug fixes
- **3pm-4pm:** User feedback review
- **4pm-5pm:** Marketing/community

### Weekly Check-Ins
- **Monday:** Plan week, prioritize features
- **Wednesday:** Mid-week review, adjust course
- **Friday:** Ship weekly update, tweet progress

---

## Final Advice

### Do's ✅
- **Ship ugly but functional** - Perfect is the enemy of done
- **Talk to users daily** - DM every new user, ask for feedback
- **Measure everything** - Data > opinions
- **Stay focused** - Say no to 90% of feature requests

### Don'ts ❌
- **Don't build in isolation** - Show WIP screenshots daily
- **Don't over-engineer** - No microservices, no Kubernetes
- **Don't ignore metrics** - If retention is <10%, pivot
- **Don't burn out** - Take Sundays off

---

## Conclusion

**This is a marathon disguised as a sprint.**

30 days to MVP is aggressive but achievable if you:
1. Cut scope ruthlessly
2. Reuse existing tools (Supabase, Vercel)
3. Focus on core loop (post → vote → rank)

**Remember:** The goal isn't to build the perfect platform. It's to validate if people want this at all.

Good luck! 🚀
