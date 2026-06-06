---
name: lead-spec
description: ออกแบบ lead form specification สำหรับผลิตภัณฑ์การเงินแต่ละประเภท
---

# Lead Specification Designer

ออกแบบ lead form specification สำหรับ: **$ARGUMENTS**

## Output Structure

### 1. Product Overview
- ชื่อผลิตภัณฑ์และ target segment
- Qualification criteria หลัก
- Average approval rate (estimated)

### 2. Form Steps & Fields
สำหรับแต่ละ step ระบุ:
- Fields ที่ต้องการ + type (text, number, select, etc.)
- Validation rules (Zod schema)
- Error messages (ภาษาไทย)
- Skip conditions

### 3. Qualification Rules
- Hard filters (auto-reject ถ้าไม่ผ่าน)
- Scoring factors + weights
- Score thresholds

### 4. Partner Routing Rules
- Partner types ที่เหมาะสม
- Score range per partner tier

### 5. Required Fields Summary (Zod Schema)
สร้าง Zod schema สำหรับ validation
