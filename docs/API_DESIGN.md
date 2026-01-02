# EspriMatik API Documentation

## Overview
RESTful API for the EspriMatik joke-sharing platform built with **NestJS**, **PostgreSQL**, and **JWT authentication**.

**Base URL:** `https://api.esprimatik.com/v1`

---

## 1. Authentication Endpoints

### 1.1 Register User
**POST** `/auth/register`

**Request Body:**
```json
{
  "username": "komikali",
  "email": "user@example.com",
  "password": "SecurePass123!",
  "displayName": "Komik Ali"
}
```

**Response (201 Created):**
```json
{
  "success": true,
  "data": {
    "user": {
      "id": "550e8400-e29b-41d4-a716-446655440000",
      "username": "komikali",
      "email": "user@example.com",
      "displayName": "Komik Ali",
      "avatarUrl": null,
      "reputationScore": 0,
      "createdAt": "2026-01-02T12:00:00Z"
    },
    "tokens": {
      "accessToken": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
      "refreshToken": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
      "expiresIn": 3600
    }
  }
}
```

**Authorization:** None (Public)

**Validation Rules:**
- Username: 3-30 chars, alphanumeric + underscore
- Email: Valid email format
- Password: Min 8 chars, 1 uppercase, 1 number, 1 special char

---

### 1.2 Login
**POST** `/auth/login`

**Request Body:**
```json
{
  "email": "user@example.com",
  "password": "SecurePass123!"
}
```

**Response (200 OK):**
```json
{
  "success": true,
  "data": {
    "user": {
      "id": "550e8400-e29b-41d4-a716-446655440000",
      "username": "komikali",
      "email": "user@example.com",
      "displayName": "Komik Ali",
      "avatarUrl": "https://cdn.esprimatik.com/avatars/komikali.jpg",
      "reputationScore": 1250,
      "isModerator": false
    },
    "tokens": {
      "accessToken": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
      "refreshToken": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
      "expiresIn": 3600
    }
  }
}
```

**Authorization:** None (Public)

---

### 1.3 Refresh Token
**POST** `/auth/refresh`

**Request Body:**
```json
{
  "refreshToken": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..."
}
```

**Response (200 OK):**
```json
{
  "success": true,
  "data": {
    "accessToken": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
    "expiresIn": 3600
  }
}
```

**Authorization:** None (Public)

---

### 1.4 OAuth Login (Google/Twitter)
**GET** `/auth/oauth/{provider}`

**Parameters:**
- `provider`: `google` | `twitter`

**Response:** Redirects to OAuth provider, then returns to callback with tokens

**Authorization:** None (Public)

---

## 2. Joke CRUD Endpoints

### 2.1 Get Jokes (Feed)
**GET** `/jokes`

**Query Parameters:**
```
?page=1
&limit=20
&category=dark-humor
&sortBy=hot|new|top
&timeRange=day|week|month|all
```

**Response (200 OK):**
```json
{
  "success": true,
  "data": {
    "jokes": [
      {
        "id": "a1b2c3d4-e5f6-7890-abcd-ef1234567890",
        "content": "Neden programcılar karanlıkta çalışmayı sever? Çünkü light mode göz yakar!",
        "author": {
          "id": "550e8400-e29b-41d4-a716-446655440000",
          "username": "komikali",
          "displayName": "Komik Ali",
          "avatarUrl": "https://cdn.esprimatik.com/avatars/komikali.jpg",
          "reputationScore": 1250
        },
        "category": {
          "id": 3,
          "name": "Tech Humor",
          "slug": "tech-humor",
          "icon": "💻"
        },
        "upvotesCount": 342,
        "downvotesCount": 12,
        "netScore": 330,
        "viewsCount": 1520,
        "sharesCount": 45,
        "userVote": 1,
        "isApproved": true,
        "isFeatured": false,
        "createdAt": "2026-01-02T10:30:00Z",
        "weekYear": "2026-01"
      }
    ],
    "pagination": {
      "page": 1,
      "limit": 20,
      "total": 10543,
      "totalPages": 528,
      "hasNext": true,
      "hasPrev": false
    }
  }
}
```

**Authorization:** Optional (shows `userVote` if authenticated)

---

### 2.2 Get Single Joke
**GET** `/jokes/{id}`

**Response (200 OK):**
```json
{
  "success": true,
  "data": {
    "id": "a1b2c3d4-e5f6-7890-abcd-ef1234567890",
    "content": "Neden programcılar karanlıkta çalışmayı sever? Çünkü light mode göz yakar!",
    "author": {
      "id": "550e8400-e29b-41d4-a716-446655440000",
      "username": "komikali",
      "displayName": "Komik Ali",
      "avatarUrl": "https://cdn.esprimatik.com/avatars/komikali.jpg",
      "reputationScore": 1250
    },
    "category": {
      "id": 3,
      "name": "Tech Humor",
      "slug": "tech-humor"
    },
    "upvotesCount": 342,
    "downvotesCount": 12,
    "netScore": 330,
    "viewsCount": 1521,
    "sharesCount": 45,
    "userVote": null,
    "createdAt": "2026-01-02T10:30:00Z"
  }
}
```

**Authorization:** Optional

**Side Effect:** Increments `viewsCount` by 1

---

### 2.3 Create Joke
**POST** `/jokes`

**Request Body:**
```json
{
  "content": "Neden programcılar karanlıkta çalışmayı sever? Çünkü light mode göz yakar!",
  "categoryId": 3
}
```

**Response (201 Created):**
```json
{
  "success": true,
  "data": {
    "id": "a1b2c3d4-e5f6-7890-abcd-ef1234567890",
    "content": "Neden programcılar karanlıkta çalışmayı sever? Çünkü light mode göz yakar!",
    "author": {
      "id": "550e8400-e29b-41d4-a716-446655440000",
      "username": "komikali"
    },
    "categoryId": 3,
    "upvotesCount": 0,
    "downvotesCount": 0,
    "netScore": 0,
    "isApproved": true,
    "createdAt": "2026-01-02T12:00:00Z"
  }
}
```

**Authorization:** Required (JWT Bearer Token)

**Rate Limit:** 10 jokes per hour per user

**Validation:**
- Content: 10-500 characters
- Category must exist
- Duplicate detection (90% similarity check)

---

### 2.4 Update Joke
**PATCH** `/jokes/{id}`

**Request Body:**
```json
{
  "content": "Updated joke content...",
  "categoryId": 5
}
```

**Response (200 OK):**
```json
{
  "success": true,
  "data": {
    "id": "a1b2c3d4-e5f6-7890-abcd-ef1234567890",
    "content": "Updated joke content...",
    "categoryId": 5,
    "updatedAt": "2026-01-02T12:30:00Z"
  }
}
```

**Authorization:** Required (Owner or Moderator)

**Business Rule:** Can only edit within 30 minutes of posting if joke has <10 votes

---

### 2.5 Delete Joke
**DELETE** `/jokes/{id}`

**Response (204 No Content)**

**Authorization:** Required (Owner or Moderator)

**Implementation:** Soft delete (sets `deletedAt` timestamp)

---

## 3. Voting Endpoints

### 3.1 Vote on Joke
**POST** `/jokes/{id}/vote`

**Request Body:**
```json
{
  "value": 1
}
```

**Parameters:**
- `value`: `1` (upvote) or `-1` (downvote)

**Response (200 OK):**
```json
{
  "success": true,
  "data": {
    "jokeId": "a1b2c3d4-e5f6-7890-abcd-ef1234567890",
    "userVote": 1,
    "upvotesCount": 343,
    "downvotesCount": 12,
    "netScore": 331
  }
}
```

**Authorization:** Required (JWT Bearer Token)

**Business Rules:**
- One vote per user per joke
- Changing vote updates counts accordingly
- Cannot vote on own jokes
- Vote weight based on user reputation (1.0-2.0x multiplier)

---

### 3.2 Remove Vote
**DELETE** `/jokes/{id}/vote`

**Response (200 OK):**
```json
{
  "success": true,
  "data": {
    "jokeId": "a1b2c3d4-e5f6-7890-abcd-ef1234567890",
    "userVote": null,
    "upvotesCount": 342,
    "downvotesCount": 12,
    "netScore": 330
  }
}
```

**Authorization:** Required (JWT Bearer Token)

---

## 4. Ranking Endpoints

### 4.1 Weekly Top Jokes
**GET** `/rankings/weekly`

**Query Parameters:**
```
?week=2026-01
&category=all
&limit=100
```

**Response (200 OK):**
```json
{
  "success": true,
  "data": {
    "weekYear": "2026-01",
    "rankings": [
      {
        "rank": 1,
        "joke": {
          "id": "a1b2c3d4-e5f6-7890-abcd-ef1234567890",
          "content": "...",
          "author": { "username": "komikali", "displayName": "Komik Ali" },
          "netScore": 2450,
          "upvotesCount": 2500,
          "createdAt": "2025-12-30T08:00:00Z"
        },
        "scoreChange": 5
      }
    ],
    "generatedAt": "2026-01-02T12:00:00Z"
  }
}
```

**Authorization:** None (Public)

**Cache:** Redis, TTL 10 minutes

---

### 4.2 Top Comedians
**GET** `/rankings/comedians`

**Query Parameters:**
```
?timeRange=week|month|all
&limit=50
```

**Response (200 OK):**
```json
{
  "success": true,
  "data": {
    "comedians": [
      {
        "rank": 1,
        "user": {
          "id": "550e8400-e29b-41d4-a716-446655440000",
          "username": "komikali",
          "displayName": "Komik Ali",
          "avatarUrl": "https://cdn.esprimatik.com/avatars/komikali.jpg",
          "reputationScore": 12500
        },
        "stats": {
          "totalJokes": 145,
          "totalUpvotes": 15230,
          "avgScore": 105.0,
          "topJokeScore": 2450
        }
      }
    ]
  }
}
```

**Authorization:** None (Public)

---

## 5. Moderation & Report Endpoints

### 5.1 Report Joke
**POST** `/jokes/{id}/report`

**Request Body:**
```json
{
  "reason": "hate_speech",
  "details": "Contains offensive language targeting a specific group"
}
```

**Reason Enum:**
- `spam`
- `hate_speech`
- `plagiarism`
- `offensive`
- `other`

**Response (201 Created):**
```json
{
  "success": true,
  "data": {
    "reportId": "r1e2p3o4-r5t6-7890-abcd-ef1234567890",
    "status": "pending",
    "createdAt": "2026-01-02T12:00:00Z"
  }
}
```

**Authorization:** Required (JWT Bearer Token)

**Rate Limit:** 20 reports per day per user

**Business Rule:** User cannot report same joke twice

---

### 5.2 Get Pending Reports (Moderator)
**GET** `/moderation/reports`

**Query Parameters:**
```
?status=pending|reviewed|dismissed
&page=1
&limit=50
```

**Response (200 OK):**
```json
{
  "success": true,
  "data": {
    "reports": [
      {
        "id": "r1e2p3o4-r5t6-7890-abcd-ef1234567890",
        "joke": {
          "id": "a1b2c3d4-e5f6-7890-abcd-ef1234567890",
          "content": "...",
          "author": { "username": "badactor" }
        },
        "reporter": {
          "username": "vigilant_user"
        },
        "reason": "hate_speech",
        "details": "Contains offensive language...",
        "status": "pending",
        "createdAt": "2026-01-02T11:00:00Z"
      }
    ],
    "pagination": { "page": 1, "total": 45 }
  }
}
```

**Authorization:** Required (Moderator role)

---

### 5.3 Review Report (Moderator)
**PATCH** `/moderation/reports/{reportId}`

**Request Body:**
```json
{
  "status": "actioned",
  "action": "delete_joke",
  "moderatorNotes": "Confirmed hate speech violation. Joke deleted, user warned."
}
```

**Action Enum:**
- `dismiss` - No action needed
- `warn_user` - Send warning
- `delete_joke` - Remove joke
- `ban_user` - Temporary/permanent ban

**Response (200 OK):**
```json
{
  "success": true,
  "data": {
    "reportId": "r1e2p3o4-r5t6-7890-abcd-ef1234567890",
    "status": "actioned",
    "reviewedBy": "mod_username",
    "reviewedAt": "2026-01-02T12:30:00Z"
  }
}
```

**Authorization:** Required (Moderator role)

---

## 6. User Profile Endpoints

### 6.1 Get User Profile
**GET** `/users/{username}`

**Response (200 OK):**
```json
{
  "success": true,
  "data": {
    "id": "550e8400-e29b-41d4-a716-446655440000",
    "username": "komikali",
    "displayName": "Komik Ali",
    "bio": "Kod yazarım, espri de yaparım 💻😂",
    "avatarUrl": "https://cdn.esprimatik.com/avatars/komikali.jpg",
    "reputationScore": 1250,
    "stats": {
      "totalJokes": 45,
      "totalUpvotes": 5230,
      "totalDownvotes": 120,
      "avgScore": 116.2,
      "topJokeScore": 2450
    },
    "badges": ["rising_star", "tech_comedian"],
    "joinedAt": "2025-11-15T08:00:00Z"
  }
}
```

**Authorization:** None (Public)

---

### 6.2 Update Profile
**PATCH** `/users/me`

**Request Body:**
```json
{
  "displayName": "Komik Ali Yeni",
  "bio": "Updated bio...",
  "avatarUrl": "https://cdn.esprimatik.com/avatars/new.jpg"
}
```

**Response (200 OK):**
```json
{
  "success": true,
  "data": {
    "id": "550e8400-e29b-41d4-a716-446655440000",
    "displayName": "Komik Ali Yeni",
    "bio": "Updated bio...",
    "updatedAt": "2026-01-02T12:00:00Z"
  }
}
```

**Authorization:** Required (JWT Bearer Token, own profile)

---

## 7. Category Endpoints

### 7.1 Get All Categories
**GET** `/categories`

**Response (200 OK):**
```json
{
  "success": true,
  "data": {
    "categories": [
      {
        "id": 1,
        "name": "Dark Humor",
        "slug": "dark-humor",
        "description": "Karanlık mizah severler için",
        "icon": "🌑",
        "jokeCount": 1250,
        "isActive": true
      }
    ]
  }
}
```

**Authorization:** None (Public)

---

## Error Responses

### Standard Error Format
```json
{
  "success": false,
  "error": {
    "code": "VALIDATION_ERROR",
    "message": "Validation failed",
    "details": [
      {
        "field": "content",
        "message": "Content must be between 10 and 500 characters"
      }
    ]
  },
  "timestamp": "2026-01-02T12:00:00Z"
}
```

### Common Error Codes
- `400` - Bad Request (validation errors)
- `401` - Unauthorized (missing/invalid token)
- `403` - Forbidden (insufficient permissions)
- `404` - Not Found
- `409` - Conflict (duplicate resource)
- `429` - Too Many Requests (rate limit)
- `500` - Internal Server Error

---

## Authentication

All protected endpoints require JWT Bearer token:

```
Authorization: Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...
```

**Token Payload:**
```json
{
  "sub": "550e8400-e29b-41d4-a716-446655440000",
  "username": "komikali",
  "role": "user",
  "iat": 1704196800,
  "exp": 1704200400
}
```

---

## Rate Limiting

| Endpoint Type | Limit |
|--------------|-------|
| Authentication | 5 req/min |
| Joke Creation | 10 jokes/hour |
| Voting | 100 votes/min |
| Reporting | 20 reports/day |
| General API | 1000 req/hour |

**Rate Limit Headers:**
```
X-RateLimit-Limit: 1000
X-RateLimit-Remaining: 999
X-RateLimit-Reset: 1704200400
```

---

## Pagination

All list endpoints support cursor-based pagination:

**Request:**
```
GET /jokes?page=2&limit=20
```

**Response Headers:**
```
X-Total-Count: 10543
X-Page: 2
X-Per-Page: 20
Link: </jokes?page=3&limit=20>; rel="next", </jokes?page=1&limit=20>; rel="prev"
```

---

## Webhooks (Future)

For real-time notifications:
- New joke posted
- Vote received
- Report created
- Moderation action taken

---

## API Versioning

Current version: `v1`

Breaking changes will increment version number. Old versions supported for 6 months after deprecation notice.
