---
name: api-spec
description: ออกแบบ REST API endpoint specification
---

# API Endpoint Specification

ออกแบบ API spec สำหรับ: **$ARGUMENTS**

## Output Structure

### 1. Endpoint Overview
- Method + URL pattern
- Description
- Auth required (role)

### 2. Request
```typescript
// Headers
Authorization: Bearer <supabase_jwt>
Content-Type: application/json

// Body (if POST/PUT)
{
  field: type  // description
}
```

### 3. Response
```typescript
// 200 OK
{
  data: {
    id: string
    // ...fields
  }
}

// 400 Bad Request
{ error: { code: string, message: string, details?: object } }

// 401 Unauthorized
{ error: 'Unauthorized' }

// 403 Forbidden
{ error: 'Insufficient permissions' }
```

### 4. Next.js Route Handler Implementation
```typescript
// app/api/path/route.ts
export async function METHOD(req: Request) {
  // implementation
}
```

### 5. Error Codes
รายการ error codes ที่ใช้ใน endpoint นี้

### 6. Rate Limits
- Requests per minute ต่อ user
- Requests per minute ต่อ partner
