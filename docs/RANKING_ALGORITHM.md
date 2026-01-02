# EspriMatik Ranking Algorithm

## Overview
A **fair, time-decayed ranking system** that prevents old jokes from dominating forever while giving new content a fighting chance. Inspired by Reddit's "Hot" algorithm and Hacker News ranking.

---

## 1. The Scoring Formula

### Base Score Calculation
```javascript
function calculateJokeScore(joke) {
  const netVotes = joke.upvotes - joke.downvotes;
  const ageInHours = (Date.now() - joke.createdAt) / (1000 * 60 * 60);
  const gravity = 1.8; // Higher = faster decay
  
  // Wilson Score (confidence interval for upvote ratio)
  const wilsonScore = calculateWilsonScore(joke.upvotes, joke.downvotes);
  
  // Time decay factor
  const timeDecay = Math.pow(ageInHours + 2, gravity);
  
  // Final "Hot" score
  const hotScore = (netVotes * wilsonScore) / timeDecay;
  
  return hotScore;
}
```

### Why This Works
- **Net Votes:** Rewards popular content
- **Wilson Score:** Prevents 1 upvote from ranking higher than 100 upvotes + 10 downvotes
- **Time Decay:** Old jokes lose visibility exponentially
- **+2 Offset:** Prevents division by zero, gives new jokes initial boost

---

## 2. Wilson Score Confidence Interval

### Purpose
Solve the "1 upvote vs 100 upvotes problem":
- Joke A: 1 upvote, 0 downvotes (100% ratio)
- Joke B: 100 upvotes, 10 downvotes (90.9% ratio)

**Without Wilson:** Joke A ranks higher (wrong!)  
**With Wilson:** Joke B ranks higher (correct!)

### Implementation
```javascript
function calculateWilsonScore(upvotes, downvotes) {
  const n = upvotes + downvotes;
  
  if (n === 0) return 0;
  
  const z = 1.96; // 95% confidence
  const phat = upvotes / n;
  
  const score = (phat + z*z/(2*n) - z * Math.sqrt((phat*(1-phat)+z*z/(4*n))/n)) / (1+z*z/n);
  
  return Math.max(0, score);
}
```

**Explanation:**
- `z = 1.96`: 95% confidence interval (statistical standard)
- `phat`: Observed upvote ratio
- Returns lower bound of confidence interval (conservative estimate)

---

## 3. Time Decay Logic

### Decay Curve Visualization
```
Score
  │
  │  ●
  │   ●
  │    ●●
  │      ●●●
  │         ●●●●●●●●●●●●●●●●●●●●●●●●●●●●●
  └────────────────────────────────────────── Time (hours)
  0h   6h   12h   24h   48h   72h
```

### Gravity Parameter
```javascript
const GRAVITY = {
  HOT: 1.8,      // Fast decay (default feed)
  TRENDING: 1.2, // Slower decay (weekly rankings)
  RISING: 2.5    // Very fast decay (new content)
};
```

**Effect:**
- `gravity = 1.8`: Joke loses 50% score after ~12 hours
- `gravity = 1.2`: Joke loses 50% score after ~24 hours
- `gravity = 2.5`: Joke loses 50% score after ~6 hours

---

## 4. Preventing Vote Abuse

### 4.1 Vote Weight Based on User Reputation
```javascript
function getVoteWeight(user) {
  const reputation = user.reputationScore;
  
  if (reputation < 100) return 0.5;       // New users
  if (reputation < 500) return 1.0;       // Regular users
  if (reputation < 2000) return 1.5;      // Trusted users
  return 2.0;                             // Power users (capped)
}
```

**Rationale:**
- Prevents sockpuppet accounts (new accounts have less impact)
- Rewards quality contributors
- Caps at 2.0x to avoid oligarchy

### 4.2 Vote Velocity Detection
```javascript
async function detectVoteManipulation(jokeId) {
  const recentVotes = await getVotesInLastHour(jokeId);
  const uniqueIPs = new Set(recentVotes.map(v => v.ipAddress)).size;
  
  // Suspicious if >50 votes from <10 IPs
  if (recentVotes.length > 50 && uniqueIPs < 10) {
    await flagForReview(jokeId, 'vote_manipulation');
    return true;
  }
  
  return false;
}
```

### 4.3 Rate Limiting
```javascript
const RATE_LIMITS = {
  VOTES_PER_MINUTE: 20,
  VOTES_PER_HOUR: 100,
  VOTES_PER_DAY: 500
};
```

**Implementation:** Redis-based sliding window

---

## 5. Giving New Jokes a Fair Chance

### 5.1 "Rising" Feed Algorithm
```javascript
function calculateRisingScore(joke) {
  const ageInHours = (Date.now() - joke.createdAt) / (1000 * 60 * 60);
  
  // Only consider jokes <24 hours old
  if (ageInHours > 24) return 0;
  
  const netVotes = joke.upvotes - joke.downvotes;
  const votesPerHour = netVotes / Math.max(ageInHours, 0.5);
  
  // Exponential boost for high velocity
  const risingScore = votesPerHour * Math.pow(1.5, votesPerHour);
  
  return risingScore;
}
```

**Effect:** Jokes gaining votes quickly shoot to the top

### 5.2 New User Boost
```javascript
function applyNewUserBoost(joke, author) {
  const accountAgeInDays = (Date.now() - author.createdAt) / (1000 * 60 * 60 * 24);
  
  // 2x boost for first 7 days
  if (accountAgeInDays < 7) {
    return joke.score * 2.0;
  }
  
  // 1.5x boost for first 30 days
  if (accountAgeInDays < 30) {
    return joke.score * 1.5;
  }
  
  return joke.score;
}
```

### 5.3 Randomization for Exploration
```javascript
function addExplorationNoise(score) {
  // Add ±10% random noise to prevent filter bubble
  const noise = (Math.random() - 0.5) * 0.2;
  return score * (1 + noise);
}
```

**Rationale:** Prevents "rich get richer" feedback loop

---

## 6. Edge Cases

### 6.1 Zero Votes
```javascript
if (joke.upvotes === 0 && joke.downvotes === 0) {
  // Default score based on recency
  const ageInMinutes = (Date.now() - joke.createdAt) / (1000 * 60);
  return 100 / (ageInMinutes + 1); // Decays quickly
}
```

### 6.2 Negative Net Score
```javascript
if (netVotes < 0) {
  // Heavily penalize, but don't completely hide
  return Math.max(netVotes / 10, -10);
}
```

### 6.3 Viral Spikes
```javascript
function detectViralSpike(joke) {
  const recentVotes = getVotesInLast6Hours(joke);
  const previousVotes = joke.totalVotes - recentVotes;
  
  // If recent votes > 10x previous average, it's viral
  if (recentVotes > previousVotes * 10) {
    return applyViralBoost(joke, 1.5); // 50% boost
  }
  
  return joke.score;
}
```

---

## 7. Complete Pseudocode

```javascript
// Main ranking function
async function rankJokes(feedType = 'hot') {
  const jokes = await db.jokes.findMany({
    where: { deletedAt: null, isApproved: true },
    include: { author: true, votes: true }
  });
  
  const scoredJokes = jokes.map(joke => {
    let score;
    
    switch (feedType) {
      case 'hot':
        score = calculateHotScore(joke);
        break;
      case 'new':
        score = -joke.createdAt.getTime(); // Newest first
        break;
      case 'top':
        score = joke.upvotes - joke.downvotes; // No time decay
        break;
      case 'rising':
        score = calculateRisingScore(joke);
        break;
    }
    
    // Apply modifiers
    score = applyNewUserBoost(joke, joke.author);
    score = addExplorationNoise(score);
    
    return { ...joke, finalScore: score };
  });
  
  // Sort by score descending
  return scoredJokes.sort((a, b) => b.finalScore - a.finalScore);
}

// Hot score (default feed)
function calculateHotScore(joke) {
  const upvotes = joke.votes.filter(v => v.value === 1).length;
  const downvotes = joke.votes.filter(v => v.value === -1).length;
  
  // Apply vote weights
  const weightedUpvotes = joke.votes
    .filter(v => v.value === 1)
    .reduce((sum, v) => sum + getVoteWeight(v.user), 0);
  
  const weightedDownvotes = joke.votes
    .filter(v => v.value === -1)
    .reduce((sum, v) => sum + getVoteWeight(v.user), 0);
  
  const netVotes = weightedUpvotes - weightedDownvotes;
  const wilsonScore = calculateWilsonScore(upvotes, downvotes);
  
  const ageInHours = (Date.now() - joke.createdAt) / (1000 * 60 * 60);
  const timeDecay = Math.pow(ageInHours + 2, 1.8);
  
  return (netVotes * wilsonScore) / timeDecay;
}

// Wilson score confidence interval
function calculateWilsonScore(upvotes, downvotes) {
  const n = upvotes + downvotes;
  if (n === 0) return 0;
  
  const z = 1.96;
  const phat = upvotes / n;
  
  return (phat + z*z/(2*n) - z * Math.sqrt((phat*(1-phat)+z*z/(4*n))/n)) / (1+z*z/n);
}

// Rising score (for new content)
function calculateRisingScore(joke) {
  const ageInHours = (Date.now() - joke.createdAt) / (1000 * 60 * 60);
  if (ageInHours > 24) return 0;
  
  const netVotes = joke.upvotes - joke.downvotes;
  const votesPerHour = netVotes / Math.max(ageInHours, 0.5);
  
  return votesPerHour * Math.pow(1.5, votesPerHour);
}

// New user boost
function applyNewUserBoost(joke, author) {
  const accountAgeInDays = (Date.now() - author.createdAt) / (1000 * 60 * 60 * 24);
  
  if (accountAgeInDays < 7) return joke.finalScore * 2.0;
  if (accountAgeInDays < 30) return joke.finalScore * 1.5;
  
  return joke.finalScore;
}

// Exploration noise
function addExplorationNoise(score) {
  const noise = (Math.random() - 0.5) * 0.2;
  return score * (1 + noise);
}

// Vote weight
function getVoteWeight(user) {
  const rep = user.reputationScore;
  if (rep < 100) return 0.5;
  if (rep < 500) return 1.0;
  if (rep < 2000) return 1.5;
  return 2.0;
}
```

---

## 8. Caching Strategy

### Redis Cache
```javascript
async function getCachedRankings(feedType, category) {
  const cacheKey = `rankings:${feedType}:${category}`;
  const cached = await redis.get(cacheKey);
  
  if (cached) return JSON.parse(cached);
  
  // Compute rankings
  const rankings = await rankJokes(feedType);
  
  // Cache for 10 minutes
  await redis.setex(cacheKey, 600, JSON.stringify(rankings));
  
  return rankings;
}
```

**Cache Invalidation:**
- On new vote: Invalidate affected joke's category
- On new joke: Invalidate "new" and "rising" feeds
- Scheduled: Recompute "hot" every 5 minutes

---

## 9. Weekly Rankings

### Separate Algorithm (No Time Decay)
```javascript
function calculateWeeklyScore(joke, weekYear) {
  if (joke.weekYear !== weekYear) return 0;
  
  const netVotes = joke.upvotes - joke.downvotes;
  const wilsonScore = calculateWilsonScore(joke.upvotes, joke.downvotes);
  
  // No time decay for weekly rankings
  return netVotes * wilsonScore;
}
```

**Materialized View:**
```sql
CREATE MATERIALIZED VIEW weekly_rankings AS
SELECT 
  joke_id,
  week_year,
  net_score,
  RANK() OVER (PARTITION BY week_year ORDER BY net_score DESC) as rank
FROM jokes
WHERE deleted_at IS NULL AND is_approved = TRUE;

-- Refresh every hour
REFRESH MATERIALIZED VIEW weekly_rankings;
```

---

## 10. A/B Testing Parameters

Tunable parameters for optimization:

| Parameter | Default | Range | Effect |
|-----------|---------|-------|--------|
| `gravity` | 1.8 | 1.0-3.0 | Time decay speed |
| `newUserBoost` | 2.0x | 1.0-3.0x | New comedian visibility |
| `explorationNoise` | ±10% | 0-20% | Randomization |
| `voteWeightCap` | 2.0x | 1.5-3.0x | Power user influence |

**Metrics to Track:**
- Average session duration
- Votes per user per session
- New user retention (D1, D7, D30)
- Joke diversity in top 100

---

## 11. Anti-Gaming Measures

### Vote Ring Detection
```javascript
async function detectVoteRing(userId) {
  const userVotes = await db.votes.findMany({
    where: { userId },
    include: { joke: { include: { author: true } } }
  });
  
  // Check if user consistently upvotes same author
  const authorVoteCounts = {};
  userVotes.forEach(vote => {
    const authorId = vote.joke.author.id;
    authorVoteCounts[authorId] = (authorVoteCounts[authorId] || 0) + 1;
  });
  
  // Flag if >80% of votes go to one author
  const totalVotes = userVotes.length;
  for (const [authorId, count] of Object.entries(authorVoteCounts)) {
    if (count / totalVotes > 0.8 && totalVotes > 20) {
      await flagForReview(userId, 'vote_ring');
    }
  }
}
```

---

## Summary

This algorithm balances:
- ✅ **Fairness:** Wilson score prevents gaming
- ✅ **Freshness:** Time decay keeps feed dynamic
- ✅ **Discovery:** New user boost + exploration noise
- ✅ **Quality:** Vote weighting rewards trusted users
- ✅ **Performance:** Redis caching for scale

**Expected Outcome:** A feed that feels alive, where great jokes rise fast regardless of author's follower count.
