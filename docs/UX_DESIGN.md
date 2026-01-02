# EspriMatik UX/UI Design Document

## Overview
User experience design for EspriMatik - a community-driven joke-sharing platform that prioritizes **meritocracy**, **discoverability**, and **engagement**.

---

## 1. Main Pages

### 1.1 Home / Landing Page
**Purpose:** Convert visitors into users

**Layout:**
```
┌─────────────────────────────────────────┐
│  [Logo] [Keşfet] [Sıralamalar] [Giriş] │ ← Sticky Nav
├─────────────────────────────────────────┤
│                                         │
│         😂 Mizahın Demokratik          │
│            Platformu                    │
│                                         │
│   [🎤 Espri Paylaş] [🔥 Keşfet]       │
│                                         │
│   [10K+ Espri] [5K+ Komedyen] [100K+ Oy]│
├─────────────────────────────────────────┤
│  Why EspriMatik?                        │
│  [Meritokrasi] [Hızlı Geri Bildirim]   │
├─────────────────────────────────────────┤
│  How It Works: 1→2→3→4                 │
└─────────────────────────────────────────┘
```

**UX Decisions:**
- **Hero CTA:** Two buttons - "Espri Paylaş" (primary) and "Keşfet" (secondary)
  - *Rationale:* Caters to both creators and consumers
- **Social Proof:** Stats above the fold to build credibility
- **Minimal Text:** Let the product speak through examples
- **Animated Background:** Subtle blob animations to convey "liveliness" without distraction

---

### 1.2 Feed / Explore Page
**Purpose:** Endless scroll of jokes, sorted by algorithm

**Layout:**
```
┌─────────────────────────────────────────┐
│  [Logo] [Keşfet] [Sıralamalar] [Avatar]│
├─────────────────────────────────────────┤
│ Filters: [🔥 Hot] [🆕 New] [⭐ Top]    │
│ Categories: [All] [Dark] [Tech] [Puns] │
├─────────────────────────────────────────┤
│ ┌─────────────────────────────────────┐ │
│ │ @komikali · 2h ago · Tech Humor     │ │
│ │                                     │ │
│ │ "Neden programcılar karanlıkta     │ │
│ │  çalışmayı sever? Çünkü light      │ │
│ │  mode göz yakar!"                  │ │
│ │                                     │ │
│ │ [⬆ 342] [⬇ 12] [💬 45] [🔗 Share] │ │
│ └─────────────────────────────────────┘ │
│ ┌─────────────────────────────────────┐ │
│ │ @mizahci · 5h ago · Dark Humor      │ │
│ │ ...                                 │ │
│ └─────────────────────────────────────┘ │
└─────────────────────────────────────────┘
```

**UX Decisions:**
- **Card-Based Design:** Each joke is a self-contained card
  - *Rationale:* Easy to scan, mobile-friendly
- **Inline Voting:** Upvote/downvote without leaving feed
  - *Rationale:* Reduces friction, increases engagement
- **Author Prominence:** Username clickable, shows reputation badge
  - *Rationale:* Builds creator identity
- **Infinite Scroll:** No pagination
  - *Rationale:* Modern UX pattern, keeps users engaged
- **Filter Persistence:** Selected filter saved in URL
  - *Rationale:* Shareable links, browser back button works

**Interaction Details:**
- **Vote Animation:** Number scales up/down with color flash
- **Hover State:** Card lifts slightly (glassmorphism intensifies)
- **Share Button:** Copies link + shows toast "Link kopyalandı!"

---

### 1.3 Submit Joke Page
**Purpose:** Frictionless joke submission

**Layout:**
```
┌─────────────────────────────────────────┐
│  [← Back to Feed]                       │
├─────────────────────────────────────────┤
│                                         │
│  Esprini Paylaş 🎤                     │
│                                         │
│  ┌───────────────────────────────────┐ │
│  │ Esprini buraya yaz...             │ │
│  │                                   │ │
│  │                                   │ │
│  │                                   │ │
│  └───────────────────────────────────┘ │
│  [450/500 karakter]                    │
│                                         │
│  Kategori: [Dropdown: Tech Humor ▼]   │
│                                         │
│  [Önizleme] [Paylaş]                   │
│                                         │
│  💡 İpucu: Orijinal ol! Kopyala-yapıştır│
│     tespit edilir.                      │
└─────────────────────────────────────────┘
```

**UX Decisions:**
- **Single-Field Form:** Only content + category
  - *Rationale:* Minimize cognitive load
- **Live Character Count:** Shows remaining chars
  - *Rationale:* Prevents frustration from hitting limit
- **Preview Mode:** Shows how joke will appear in feed
  - *Rationale:* Reduces post-submission regret
- **Duplicate Warning:** Real-time check against existing jokes
  - *Rationale:* Prevents spam, educates users
- **Success Animation:** Confetti + "Esprini gönderildi! 🎉"
  - *Rationale:* Positive reinforcement

**Error Handling:**
- Too short: "Espri en az 10 karakter olmalı"
- Too long: Character count turns red at 500
- Duplicate: "Bu espri daha önce paylaşılmış gibi görünüyor"

---

### 1.4 Profile Page
**Purpose:** Showcase comedian's work and stats

**Layout:**
```
┌─────────────────────────────────────────┐
│  [Logo] [Keşfet] [Sıralamalar] [Avatar]│
├─────────────────────────────────────────┤
│ ┌─────┐                                 │
│ │ 👤  │  @komikali                      │
│ └─────┘  Komik Ali                      │
│          ⭐ 1,250 Reputation             │
│                                         │
│  "Kod yazarım, espri de yaparım 💻😂" │
│                                         │
│  [45 Espri] [5.2K Upvotes] [Üye: 2ay]  │
│                                         │
│  🏆 Badges: [Rising Star] [Tech Comedian]│
├─────────────────────────────────────────┤
│  [Esprilerim] [Favorilerim] [İstatistik]│
├─────────────────────────────────────────┤
│  Top Jokes:                             │
│  ┌─────────────────────────────────────┐│
│  │ "Neden programcılar..." ⬆ 2,450    ││
│  └─────────────────────────────────────┘│
│  ┌─────────────────────────────────────┐│
│  │ "Bir gün..." ⬆ 1,820               ││
│  └─────────────────────────────────────┘│
└─────────────────────────────────────────┘
```

**UX Decisions:**
- **Reputation Score Prominent:** Shows credibility
  - *Rationale:* Gamification, status symbol
- **Badges:** Visual achievements (e.g., "100+ upvotes", "Viral Joke")
  - *Rationale:* Encourages quality content
- **Tabs:** Separate "My Jokes" from "Favorites"
  - *Rationale:* Dual identity (creator + curator)
- **Stats Dashboard:** Graph of upvotes over time
  - *Rationale:* Creators love analytics
- **Follow Button:** (Future feature placeholder)
  - *Rationale:* Build social graph

**New Comedian Highlight:**
- **"Rising Star" Badge:** Auto-awarded if 3+ jokes with 50+ upvotes in first month
- **Spotlight Section:** Homepage carousel of "New Comedians to Watch"
  - *Criteria:* Account <30 days old, avg score >100

---

### 1.5 Rankings Page
**Purpose:** Leaderboards for jokes and comedians

**Layout:**
```
┌─────────────────────────────────────────┐
│  [Logo] [Keşfet] [Sıralamalar] [Avatar]│
├─────────────────────────────────────────┤
│  Sıralamalar 🏆                        │
│                                         │
│  [Bu Hafta] [Bu Ay] [Tüm Zamanlar]     │
│  [Espriler] [Komedyenler]              │
├─────────────────────────────────────────┤
│  🥇 #1 · @komikali · 2,450 ⬆           │
│     "Neden programcılar..."             │
│                                         │
│  🥈 #2 · @mizahci · 2,100 ⬆            │
│     "Bir gün..."                        │
│                                         │
│  🥉 #3 · @gulenay · 1,950 ⬆            │
│     "Neden..."                          │
│                                         │
│  4. @esprici · 1,820 ⬆                 │
│  5. @komedi · 1,750 ⬆                  │
└─────────────────────────────────────────┘
```

**UX Decisions:**
- **Medal Icons:** Top 3 get visual distinction
  - *Rationale:* Prestige, screenshot-worthy
- **Time Range Tabs:** Weekly/Monthly/All-Time
  - *Rationale:* Fresh content gets visibility
- **Category Filter:** Filter by joke category
  - *Rationale:* Niche communities
- **Rank Change Indicator:** ↑5 or ↓2 next to rank
  - *Rationale:* Shows momentum

---

## 2. User Flow: Landing → Posting a Joke

### Flow Diagram
```
[Landing Page]
      ↓ (Click "Espri Paylaş")
[Sign Up Modal]
      ↓ (Google OAuth or Email)
[Onboarding: "Pick 3 categories you like"]
      ↓
[Submit Joke Page]
      ↓ (Type joke, select category)
[Preview Modal: "Esprini böyle görünecek"]
      ↓ (Click "Paylaş")
[Success Animation + Redirect to Feed]
      ↓
[Feed with "Senin esprini" highlighted]
```

### Step-by-Step UX

**Step 1: Landing Page**
- User clicks "🎤 Espri Paylaş" button
- **Micro-interaction:** Button glows, slight bounce

**Step 2: Auth Gate**
- Modal appears: "Espri paylaşmak için giriş yap"
- Options: [Google ile Devam Et] [Email ile Kayıt Ol]
- **UX Decision:** OAuth first (faster)
  - *Rationale:* Reduce friction, 80% of users prefer OAuth

**Step 3: Onboarding (First-Time Users Only)**
- "Hangi kategorileri seviyorsun?" (Pick 3)
- Grid of category cards with emojis
- **UX Decision:** Personalization from day 1
  - *Rationale:* Better feed recommendations

**Step 4: Submit Page**
- Auto-focus on text area
- Placeholder: "Örnek: Neden programcılar..."
- **UX Decision:** Example text as placeholder
  - *Rationale:* Reduces blank page anxiety

**Step 5: Preview**
- Click "Önizleme" → Modal shows joke card
- **UX Decision:** Optional preview
  - *Rationale:* Power users appreciate it, beginners skip

**Step 6: Success**
- Confetti animation
- Toast: "Esprini paylaşıldı! Şimdi oy toplamaya başla 🚀"
- Auto-redirect to feed with joke at top
- **UX Decision:** Immediate gratification
  - *Rationale:* Dopamine hit, encourages repeat behavior

---

## 3. Voting Interaction Design

### Visual States

**Unvoted State:**
```
[⬆ 342] [⬇ 12]
```

**Upvoted State:**
```
[⬆ 343] ← Orange, filled
[⬇ 12]  ← Gray, outline
```

**Downvoted State:**
```
[⬆ 342] ← Gray, outline
[⬇ 13]  ← Blue, filled
```

### Interaction Flow
1. **Click Upvote:**
   - Number increments with scale animation (1.2x → 1.0x)
   - Arrow fills with orange gradient
   - Haptic feedback (mobile)
   - Optimistic UI update (no loading spinner)

2. **Click Again (Remove Vote):**
   - Number decrements
   - Arrow returns to outline

3. **Switch Vote:**
   - Upvote → Downvote: Number changes by -2 (343 → 341)
   - Smooth color transition

### Edge Cases
- **Own Joke:** Vote buttons disabled, tooltip: "Kendi esprini oylayamazsın"
- **Not Logged In:** Click → Auth modal
- **Rate Limit:** Toast: "Çok hızlısın! 1 dakika bekle"

---

## 4. New Comedian Discovery

### Mechanisms

**1. "Rising Stars" Section (Homepage)**
```
┌─────────────────────────────────────────┐
│  🌟 Yeni Yükselen Komedyenler           │
│                                         │
│  [@newbie1] [@newbie2] [@newbie3]      │
│  "İlk haftasında 500+ upvote aldı!"    │
└─────────────────────────────────────────┘
```
- **Criteria:** Account <30 days, 3+ jokes with 100+ upvotes
- **Refresh:** Daily

**2. "First Joke" Badge**
- Shown on user's first joke card
- **UX Decision:** Community rallies around newcomers
  - *Rationale:* Encourages supportive culture

**3. Algorithmic Boost**
- New users' jokes get 2x visibility in "Hot" feed for first 24h
- **UX Decision:** Level playing field
  - *Rationale:* Prevents "rich get richer" effect

**4. Weekly Spotlight Email**
- "This Week's Breakout Comedians"
- Sent to all users
- **UX Decision:** Off-platform discovery
  - *Rationale:* Re-engagement hook

---

## 5. Mobile-First Considerations

### Touch Targets
- All buttons: Min 44x44px
- Vote arrows: 48x48px for easy tapping

### Gestures
- **Swipe Left:** Share joke
- **Swipe Right:** Save to favorites
- **Pull to Refresh:** Reload feed

### Bottom Navigation (Mobile)
```
[🏠 Home] [🔥 Hot] [➕ Post] [🏆 Rankings] [👤 Profile]
```

---

## 6. Accessibility

- **Keyboard Navigation:** Tab through jokes, Enter to vote
- **Screen Reader:** ARIA labels on all interactive elements
- **Color Contrast:** WCAG AA compliant
- **Dark Mode:** Default (with light mode toggle)

---

## 7. Micro-Interactions Inventory

| Action | Animation | Duration |
|--------|-----------|----------|
| Vote | Scale + color change | 200ms |
| Card Hover | Lift + shadow | 150ms |
| Submit Joke | Confetti burst | 1000ms |
| Load More | Skeleton cards fade in | 300ms |
| Error | Shake + red border | 400ms |

---

## 8. Empty States

**No Jokes in Feed:**
```
😴 Henüz espri yok
İlk espriyi sen paylaş!
[Espri Paylaş]
```

**No Votes Yet:**
```
🎯 İlk oyu sen ver!
Bu espriyi beğendin mi?
```

**Profile with No Jokes:**
```
📝 Henüz espri paylaşmadın
Hadi başlayalım!
[İlk Esprini Paylaş]
```

---

## Design Principles

1. **Minimal Friction:** 3 clicks max from landing to posting
2. **Instant Feedback:** No action without visual response
3. **Community-First:** Highlight creators, not just content
4. **Mobile-Optimized:** 70% of traffic will be mobile
5. **Gamified:** Reputation, badges, leaderboards

---

This UX design prioritizes **speed**, **clarity**, and **delight** to create a sticky, viral product.
