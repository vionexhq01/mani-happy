---
name: notification-flow
description: ออกแบบ notification workflow สำหรับ event ต่างๆ
---

# Notification Flow Designer

ออกแบบ notification workflow สำหรับ: **$ARGUMENTS**

## Output Structure

### 1. Event Trigger
- Event ที่ trigger notification
- Data available at trigger time
- Timing (immediate / delayed)

### 2. Notification Channels
สำหรับแต่ละ channel ที่ใช้:

#### In-App
- Title (ไทย, max 60 chars)
- Message (ไทย, max 160 chars)
- CTA button + URL

#### Email
- Subject line (ไทย)
- Preview text
- Body content (outline)
- CTA button

#### SMS (ถ้า applicable)
- Message (ไทย, max 160 chars)

### 3. Implementation
```typescript
// Function signature
async function notify_event_name(data: EventData): Promise<void>

// Channels to call + order
```

### 4. User Preferences
- ช่อง notification ที่ user opt-in/opt-out ได้
- Default settings

### 5. Edge Cases
- User ไม่มีอีเมล / ไม่มีเบอร์
- Notification ส่งซ้ำ (deduplication)
- Notification ส่งล้มเหลว (retry strategy)
