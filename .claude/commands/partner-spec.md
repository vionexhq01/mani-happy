---
name: partner-spec
description: สร้าง partner integration specification สำหรับสถาบันการเงิน
---

# Partner Integration Specification

สร้าง integration spec สำหรับ: **$ARGUMENTS**

## Output Structure

### 1. Partner Profile
- ชื่อสถาบัน, ประเภท (bank/insurance/fintech)
- ผลิตภัณฑ์ที่รับ lead
- Score range ที่รับ
- จังหวัด/เขตที่ให้บริการ

### 2. API Integration
- Endpoint URL pattern
- Authentication method (API Key, OAuth, etc.)
- Request/Response payload format
- Rate limits

### 3. Webhook Configuration
- Webhook URL (เราให้ partner)
- Expected payload structure
- Signature verification method
- Retry policy

### 4. Lead Data Mapping
- Fields ที่ partner ต้องการ (ชื่อ field ของเรา → ชื่อ field ของ partner)
- Data transformation rules
- Required vs optional fields

### 5. Status Mapping
- Partner status codes → our application status
- Error codes → handling strategy

### 6. Commission Structure
- Commission per qualified lead
- Commission per approved application
- Payment schedule

### 7. Supabase Organization Record
ตัวอย่าง record สำหรับ insert ใน `organizations` table
