# EspriMatik Moderation System

## Overview
A **multi-layered moderation system** that balances **freedom of humor** with **platform safety**. Combines automated filtering, community reporting, and human review.

---

## 1. Automatic Content Filtering

### 1.1 Pre-Submission Checks

```javascript
async function validateJokeContent(content) {
  const checks = [
    checkLength(content),
    checkProfanityLevel(content),
    checkHateSpeech(content),
    checkSpam(content),
    checkDuplicate(content)
  ];
  
  const results = await Promise.all(checks);
  
  return {
    isValid: results.every(r => r.passed),
    violations: results.filter(r => !r.passed)
  };
}
```

### 1.2 Length Validation
```javascript
function checkLength(content) {
  const length = content.trim().length;
  
  if (length < 10) {
    return { passed: false, reason: 'TOO_SHORT', message: 'Espri en az 10 karakter olmalı' };
  }
  
  if (length > 500) {
    return { passed: false, reason: 'TOO_LONG', message: 'Espri en fazla 500 karakter olabilir' };
  }
  
  return { passed: true };
}
```

### 1.3 Hate Speech Detection (AI-Powered)
```javascript
import OpenAI from 'openai';

async function checkHateSpeech(content) {
  const prompt = `
You are a content moderation AI.

Analyze this joke for hate speech targeting:
- Race, ethnicity, nationality
- Religion
- Gender, sexual orientation
- Disabilities

Joke: "${content}"

Respond with JSON:
{
  "isHateSpeech": boolean,
  "confidence": 0-100,
  "categories": ["race", "religion"],
  "severity": "low|medium|high"
}
`;

  const response = await openai.chat.completions.create({
    model: 'gpt-4o-mini',
    messages: [{ role: 'user', content: prompt }],
    response_format: { type: 'json_object' }
  });
  
  const result = JSON.parse(response.choices[0].message.content);
  
  if (result.isHateSpeech && result.confidence > 70) {
    return {
      passed: false,
      reason: 'HATE_SPEECH',
      message: 'Bu espri nefret söylemi içeriyor',
      severity: result.severity
    };
  }
  
  return { passed: true };
}
```

**Rationale:**
- AI catches nuanced hate speech better than keyword filters
- Confidence threshold (70%) reduces false positives
- Severity levels enable graduated responses

### 1.4 Profanity Filter (Tiered)
```javascript
const PROFANITY_TIERS = {
  MILD: ['aptal', 'salak', 'ahmak'],
  MODERATE: ['pislik', 'lanet'],
  SEVERE: ['küfür1', 'küfür2'] // Actual words redacted
};

function checkProfanityLevel(content) {
  const lowerContent = content.toLowerCase();
  
  let severeCount = 0;
  let moderateCount = 0;
  
  PROFANITY_TIERS.SEVERE.forEach(word => {
    if (lowerContent.includes(word)) severeCount++;
  });
  
  PROFANITY_TIERS.MODERATE.forEach(word => {
    if (lowerContent.includes(word)) moderateCount++;
  });
  
  // Allow mild profanity (it's comedy!)
  // Block if 2+ severe OR 4+ moderate words
  if (severeCount >= 2 || moderateCount >= 4) {
    return {
      passed: false,
      reason: 'EXCESSIVE_PROFANITY',
      message: 'Aşırı küfür kullanımı tespit edildi'
    };
  }
  
  return { passed: true };
}
```

**UX Decision:** Allow mild profanity
- *Rationale:* Comedy often uses edgy language. Overly strict filters kill humor.

### 1.5 Spam Detection
```javascript
async function checkSpam(content) {
  const spamIndicators = [
    /https?:\/\//gi.test(content), // Contains URL
    /\b(satın al|indirim|tıkla)\b/gi.test(content), // Turkish spam keywords
    content.split(' ').length < 3, // Too short to be a joke
    /(.)\1{4,}/.test(content) // Repeated characters (aaaaa)
  ];
  
  const spamScore = spamIndicators.filter(Boolean).length;
  
  if (spamScore >= 2) {
    return {
      passed: false,
      reason: 'SPAM',
      message: 'Spam olarak işaretlendi'
    };
  }
  
  return { passed: true };
}
```

### 1.6 Duplicate Detection
```javascript
import crypto from 'crypto';

async function checkDuplicate(content) {
  // Exact match
  const hash = crypto.createHash('sha256').update(content.trim().toLowerCase()).digest('hex');
  const exactMatch = await db.joke.findFirst({ where: { contentHash: hash } });
  
  if (exactMatch) {
    return {
      passed: false,
      reason: 'DUPLICATE',
      message: 'Bu espri daha önce paylaşılmış'
    };
  }
  
  // Fuzzy match (90% similarity)
  const recentJokes = await db.joke.findMany({
    where: { createdAt: { gte: new Date(Date.now() - 7 * 24 * 60 * 60 * 1000) } },
    select: { content: true }
  });
  
  for (const joke of recentJokes) {
    const similarity = calculateSimilarity(content, joke.content);
    if (similarity > 0.9) {
      return {
        passed: false,
        reason: 'SIMILAR_CONTENT',
        message: 'Benzer bir espri zaten mevcut'
      };
    }
  }
  
  return { passed: true };
}

// Levenshtein distance-based similarity
function calculateSimilarity(str1, str2) {
  const longer = str1.length > str2.length ? str1 : str2;
  const shorter = str1.length > str2.length ? str2 : str1;
  
  if (longer.length === 0) return 1.0;
  
  const editDistance = levenshteinDistance(longer, shorter);
  return (longer.length - editDistance) / longer.length;
}
```

---

## 2. User Reporting Flow

### 2.1 Report Submission
```javascript
// POST /api/jokes/:id/report
async function reportJoke(req, res) {
  const { jokeId } = req.params;
  const { reason, details } = req.body;
  const reporterId = req.user.id;
  
  // Prevent duplicate reports
  const existingReport = await db.report.findFirst({
    where: {
      jokeId,
      reporterId,
      status: 'pending'
    }
  });
  
  if (existingReport) {
    return res.status(409).json({ error: 'Zaten bu espriyi raporladınız' });
  }
  
  // Create report
  const report = await db.report.create({
    data: {
      jokeId,
      reporterId,
      reason, // 'spam', 'hate_speech', 'plagiarism', 'offensive', 'other'
      details,
      status: 'pending'
    }
  });
  
  // Auto-flag if multiple reports
  const reportCount = await db.report.count({
    where: { jokeId, status: 'pending' }
  });
  
  if (reportCount >= 5) {
    await db.joke.update({
      where: { id: jokeId },
      data: { isApproved: false, moderationNotes: 'Auto-flagged: 5+ reports' }
    });
    
    await notifyModerators(jokeId, 'HIGH_PRIORITY');
  }
  
  res.status(201).json({ success: true, reportId: report.id });
}
```

**UX Flow:**
1. User clicks "🚩 Rapor Et" on joke card
2. Modal appears with reason dropdown + optional details
3. Submit → Toast: "Rapor gönderildi. Teşekkürler!"
4. Joke remains visible to user (no immediate action)

### 2.2 Report Reasons
```javascript
const REPORT_REASONS = {
  SPAM: {
    label: 'Spam / Reklam',
    icon: '📧',
    autoAction: 'hide_if_3_reports'
  },
  HATE_SPEECH: {
    label: 'Nefret Söylemi',
    icon: '⚠️',
    autoAction: 'hide_if_2_reports'
  },
  PLAGIARISM: {
    label: 'Çalıntı Espri',
    icon: '📋',
    autoAction: 'flag_for_review'
  },
  OFFENSIVE: {
    label: 'Rahatsız Edici',
    icon: '😡',
    autoAction: 'hide_if_5_reports'
  },
  OTHER: {
    label: 'Diğer',
    icon: '❓',
    autoAction: 'flag_for_review'
  }
};
```

---

## 3. Moderator Tools

### 3.1 Moderation Dashboard
```
┌─────────────────────────────────────────┐
│  Moderasyon Paneli                      │
├─────────────────────────────────────────┤
│  [Bekleyen: 12] [İncelenen: 45] [Tümü] │
├─────────────────────────────────────────┤
│  🚨 Yüksek Öncelik (5+ rapor)           │
│  ┌─────────────────────────────────────┐│
│  │ Espri ID: a1b2c3                    ││
│  │ "@badactor · 2h ago"                ││
│  │ "Offensive joke content..."         ││
│  │                                     ││
│  │ Raporlar: 7                         ││
│  │ - Nefret Söylemi (5)                ││
│  │ - Rahatsız Edici (2)                ││
│  │                                     ││
│  │ [Onayla] [Sil] [Kullanıcıyı Uyar]  ││
│  └─────────────────────────────────────┘│
└─────────────────────────────────────────┘
```

### 3.2 Moderator Actions
```javascript
async function moderateJoke(req, res) {
  const { reportId } = req.params;
  const { action, notes } = req.body;
  const moderatorId = req.user.id;
  
  const report = await db.report.findUnique({
    where: { id: reportId },
    include: { joke: { include: { author: true } } }
  });
  
  switch (action) {
    case 'DISMISS':
      await db.report.update({
        where: { id: reportId },
        data: {
          status: 'dismissed',
          reviewedBy: moderatorId,
          reviewedAt: new Date(),
          moderatorNotes: notes
        }
      });
      break;
      
    case 'WARN_USER':
      await warnUser(report.joke.author.id, notes);
      await db.report.update({
        where: { id: reportId },
        data: { status: 'actioned', reviewedBy: moderatorId }
      });
      break;
      
    case 'DELETE_JOKE':
      await db.joke.update({
        where: { id: report.jokeId },
        data: { deletedAt: new Date(), moderationNotes: notes }
      });
      await db.report.update({
        where: { id: reportId },
        data: { status: 'actioned', reviewedBy: moderatorId }
      });
      break;
      
    case 'BAN_USER':
      await banUser(report.joke.author.id, notes);
      await db.joke.updateMany({
        where: { userId: report.joke.author.id },
        data: { deletedAt: new Date() }
      });
      await db.report.update({
        where: { id: reportId },
        data: { status: 'actioned', reviewedBy: moderatorId }
      });
      break;
  }
  
  res.json({ success: true });
}
```

### 3.3 Batch Actions
```javascript
// Moderators can select multiple reports and take bulk action
async function bulkModerate(req, res) {
  const { reportIds, action, notes } = req.body;
  
  for (const reportId of reportIds) {
    await moderateJoke({ params: { reportId }, body: { action, notes }, user: req.user }, res);
  }
  
  res.json({ success: true, processed: reportIds.length });
}
```

---

## 4. Penalty System

### 4.1 Warning System (3-Strike Rule)
```javascript
async function warnUser(userId, reason) {
  const warning = await db.warning.create({
    data: {
      userId,
      reason,
      createdAt: new Date()
    }
  });
  
  const warningCount = await db.warning.count({
    where: {
      userId,
      createdAt: { gte: new Date(Date.now() - 30 * 24 * 60 * 60 * 1000) } // Last 30 days
    }
  });
  
  if (warningCount >= 3) {
    await banUser(userId, 'Otomatik: 3 uyarı', 7); // 7-day ban
  }
  
  // Send email notification
  await sendEmail(userId, {
    subject: 'EspriMatik Uyarısı',
    body: `Topluluk kurallarını ihlal ettiğiniz için uyarı aldınız.\n\nSebep: ${reason}\n\nUyarı sayınız: ${warningCount}/3`
  });
}
```

### 4.2 Ban System
```javascript
async function banUser(userId, reason, durationDays = null) {
  const expiresAt = durationDays ? new Date(Date.now() + durationDays * 24 * 60 * 60 * 1000) : null;
  
  await db.user.update({
    where: { id: userId },
    data: {
      isBanned: true,
      banReason: reason,
      bannedAt: new Date(),
      banExpiresAt: expiresAt
    }
  });
  
  // Revoke all active sessions
  await db.session.deleteMany({ where: { userId } });
  
  // Send email
  await sendEmail(userId, {
    subject: 'Hesabınız Askıya Alındı',
    body: `Hesabınız ${durationDays ? durationDays + ' gün' : 'kalıcı olarak'} askıya alındı.\n\nSebep: ${reason}`
  });
}
```

### 4.3 Penalty Tiers
| Violation | 1st Offense | 2nd Offense | 3rd Offense |
|-----------|-------------|-------------|-------------|
| Spam | Warning | 3-day ban | 30-day ban |
| Hate Speech | 7-day ban | 30-day ban | Permanent ban |
| Plagiarism | Warning | Warning | 7-day ban |
| Excessive Profanity | Warning | 1-day ban | 7-day ban |

---

## 5. Community Guidelines

### 5.1 Core Principles
```markdown
# EspriMatik Topluluk Kuralları

## 🎯 Misyonumuz
Orijinal, komik ve herkes için güvenli bir mizah platformu.

## ✅ İzin Verilen
- Karanlık mizah (dark humor) - sınırlar dahilinde
- Politik mizah - dengeli ve saygılı
- Kendi kendine alay (self-deprecating humor)
- Kelime oyunları, absürt mizah

## ❌ İzin Verilmeyen
- Nefret söylemi (ırk, din, cinsiyet, cinsel yönelim)
- Şiddet tehditleri
- Doxxing (kişisel bilgi paylaşımı)
- Spam / reklam
- Çalıntı içerik (kaynak belirtilmeden)

## 🤔 Gri Alan: "Rahatsız Edici" vs "Komik"
Mizah subjektiftir. Bir kişi için komik olan, diğeri için rahatsız edici olabilir.

**Kural:** Eğer espriniz belirli bir grubu hedef alıyorsa, kendinize sorun:
"Bu grupta olan biri bunu duysa güler mi, yoksa incinir mi?"

Eğer cevap "incinir" ise, paylaşmayın.
```

### 5.2 Enforcement Philosophy
**"Restorative Justice" Approach:**
- First offense: Educate, don't punish
- Repeat offenders: Escalate penalties
- Permanent bans: Reserved for egregious violations

**Transparency:**
- All moderation actions logged
- Users can appeal bans via email
- Monthly transparency reports (# of reports, actions taken)

---

## 6. Automated Abuse Detection

### 6.1 Vote Manipulation Detection
```javascript
async function detectVoteManipulation(jokeId) {
  const votes = await db.vote.findMany({
    where: {
      jokeId,
      createdAt: { gte: new Date(Date.now() - 60 * 60 * 1000) } // Last hour
    },
    include: { user: true }
  });
  
  // Check for suspicious patterns
  const ipAddresses = votes.map(v => v.user.lastIpAddress);
  const uniqueIPs = new Set(ipAddresses).size;
  
  const abuseScore = 
    (votes.length > 50 && uniqueIPs < 10 ? 0.4 : 0) + // Vote ring
    (votes.filter(v => v.user.createdAt > new Date(Date.now() - 24 * 60 * 60 * 1000)).length > 20 ? 0.3 : 0) + // New accounts
    (votes.length / 60 > 10 ? 0.3 : 0); // High velocity
  
  if (abuseScore > 0.6) {
    await flagForReview(jokeId, 'VOTE_MANIPULATION', abuseScore);
    return true;
  }
  
  return false;
}
```

### 6.2 Account Age Weighting
```javascript
function getAccountTrustScore(user) {
  const accountAgeInDays = (Date.now() - user.createdAt) / (1000 * 60 * 60 * 24);
  const hasVerifiedEmail = user.emailVerified;
  const hasOAuth = user.googleId || user.twitterId;
  
  let trustScore = 0;
  
  if (accountAgeInDays > 30) trustScore += 0.4;
  else if (accountAgeInDays > 7) trustScore += 0.2;
  
  if (hasVerifiedEmail) trustScore += 0.3;
  if (hasOAuth) trustScore += 0.3;
  
  return trustScore; // 0.0 - 1.0
}
```

---

## 7. AI-Assisted Moderation

### 7.1 Joke Improvement Suggestions
```javascript
export async function suggestImprovement(joke) {
  const prompt = `
You are a professional comedy coach.

The joke below may be offensive or poorly worded.
Suggest a BETTER version that keeps the humor but removes offensive elements.

Original: "${joke}"

Return JSON:
{
  "improved": "...",
  "changes": "Removed gendered stereotype",
  "isImproved": true
}
`;

  const response = await openai.chat.completions.create({
    model: 'gpt-4o-mini',
    messages: [{ role: 'user', content: prompt }],
    response_format: { type: 'json_object' }
  });
  
  return JSON.parse(response.choices[0].message.content);
}
```

**UX:** If joke is flagged, show user:
> "Bu espri rahatsız edici olabilir. İşte daha iyi bir versiyon: ..."

### 7.2 Context-Aware Filtering
```javascript
async function checkContextualOffense(joke) {
  const prompt = `
Analyze if this joke is offensive in TURKISH cultural context.

Joke: "${joke}"

Consider:
- Turkish social norms
- Religious sensitivities
- Political climate

Return JSON:
{
  "isOffensive": boolean,
  "reason": "...",
  "confidence": 0-100
}
`;

  const response = await openai.chat.completions.create({
    model: 'gpt-4o-mini',
    messages: [{ role: 'user', content: prompt }],
    response_format: { type: 'json_object' }
  });
  
  return JSON.parse(response.choices[0].message.content);
}
```

---

## 8. Appeals Process

### 8.1 User Appeal Flow
```javascript
async function submitAppeal(userId, banId, reason) {
  const appeal = await db.appeal.create({
    data: {
      userId,
      banId,
      reason,
      status: 'pending',
      createdAt: new Date()
    }
  });
  
  // Notify moderators
  await notifyModerators(appeal.id, 'APPEAL_SUBMITTED');
  
  return appeal;
}
```

**UX:**
- Banned users see "Hesabınız askıya alındı" page
- Button: "İtiraz Et"
- Form: Explain why ban was unfair
- Response time: 48 hours

---

## 9. Metrics & Monitoring

### 9.1 Moderation Dashboard KPIs
```javascript
const MODERATION_METRICS = {
  PENDING_REPORTS: 'Count of unreviewed reports',
  AVG_RESPONSE_TIME: 'Hours from report to action',
  FALSE_POSITIVE_RATE: '% of dismissed reports',
  BAN_RATE: 'Bans per 1000 users',
  APPEAL_SUCCESS_RATE: '% of successful appeals'
};
```

### 9.2 Alerts
- **High Priority:** >20 pending reports
- **Critical:** Hate speech detected with >90% confidence
- **Anomaly:** Sudden spike in reports (10x normal)

---

## Summary

This moderation system balances:
- ✅ **Automation:** AI catches 80% of violations
- ✅ **Human Oversight:** Moderators handle edge cases
- ✅ **Transparency:** Users know why they were penalized
- ✅ **Fairness:** Appeals process for mistakes
- ✅ **Comedy-First:** Doesn't kill humor with over-moderation

**Goal:** Create a space where comedians feel safe to push boundaries, but not cross into harm.
