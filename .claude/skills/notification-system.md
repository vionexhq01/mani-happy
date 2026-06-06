# Notification System — Skill

## Purpose
ออกแบบและ implement multi-channel notification system: in-app, email, SMS

## Notification Channels

### 1. In-App (Supabase Realtime)
```typescript
// lib/notifications/inApp.ts
export async function createNotification(
  userId: string,
  type: NotificationType,
  data: Record<string, string>
) {
  const supabase = createServiceClient()  // service role key
  await supabase.from('notifications').insert({
    user_id: userId,
    type,
    title: NOTIFICATION_TEMPLATES[type].title(data),
    message: NOTIFICATION_TEMPLATES[type].message(data),
  })
}

// Client component subscription
const supabase = createClient()
supabase.channel('notifications')
  .on('postgres_changes', {
    event: 'INSERT',
    schema: 'public',
    table: 'notifications',
    filter: `user_id=eq.${userId}`
  }, handleNewNotification)
  .subscribe()
```

### 2. Email (Resend)
```typescript
// lib/notifications/email.ts
import { Resend } from 'resend'
const resend = new Resend(process.env.RESEND_API_KEY)

export async function sendEmail(to: string, template: EmailTemplate) {
  await resend.emails.send({
    from: 'Mani Happy <noreply@manihappy.co.th>',
    to,
    subject: template.subject,
    html: template.html,
  })
}
```

### 3. SMS (Twilio)
```typescript
// lib/notifications/sms.ts
import twilio from 'twilio'
const client = twilio(process.env.TWILIO_ACCOUNT_SID, process.env.TWILIO_AUTH_TOKEN)

export async function sendSMS(phone: string, message: string) {
  await client.messages.create({
    body: message,
    from: process.env.TWILIO_PHONE_NUMBER,
    to: `+66${phone.replace(/^0/, '')}`,  // Thai phone format
  })
}
```

## Notification Triggers
| Event | Channels |
|---|---|
| Lead submitted | In-app |
| Lead qualified | In-app + Email |
| Lead rejected | In-app + Email |
| Application routed | In-app |
| Application approved | In-app + Email + SMS |
| Application denied | In-app + Email |
| Application expired | In-app + Email |

## How to Use
> "setup email notification สำหรับ lead approval — ใช้ notification-system skill"
> "เพิ่ม LINE notification channel — ใช้ notification-system skill"
