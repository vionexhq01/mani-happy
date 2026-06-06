---
name: db-schema
description: ออกแบบ Supabase schema, migrations และ RLS policies
---

# Database Schema Designer

ออกแบบ schema สำหรับ: **$ARGUMENTS**

## Output Structure

### 1. Table Definition (SQL)
```sql
CREATE TABLE public.table_name (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  -- fields...
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);
```

### 2. Indexes
```sql
CREATE INDEX idx_table_field ON table_name (field);
```

### 3. RLS Policies
สร้าง policies สำหรับ 3 roles:
- customer: เห็นเฉพาะข้อมูลตัวเอง
- partner: เห็นเฉพาะ leads ที่ route มาให้
- admin: เห็นทุกอย่าง

### 4. TypeScript Types
```typescript
export type TableName = {
  id: string
  // fields...
}
```

### 5. Migration File
ชื่อไฟล์: `YYYYMMDDHHMMSS_description.sql`
เนื้อหา: SQL สำหรับ apply migration

### 6. Rollback SQL
SQL สำหรับ undo migration (DROP TABLE / ALTER TABLE)
