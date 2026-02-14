# Create User Edge Function

This Supabase Edge Function automatically creates users in Supabase Auth and links them to the database.

## Setup

### 1. Install Supabase CLI

```bash
npm install -g supabase
```

### 2. Login to Supabase

```bash
supabase login
```

### 3. Link Your Project

```bash
supabase link --project-ref rezwmahhcepkcqntrqvn
```

### 4. Deploy Function

```bash
supabase functions deploy create-user
```

## Environment Variables

The function automatically uses:
- `SUPABASE_URL` - Your Supabase project URL
- `SUPABASE_SERVICE_ROLE_KEY` - Service role key (automatically available in Edge Functions)

## Usage

Call from frontend:

```javascript
const response = await fetch('https://rezwmahhcepkcqntrqvn.supabase.co/functions/v1/create-user', {
  method: 'POST',
  headers: {
    'Content-Type': 'application/json',
    'Authorization': `Bearer ${supabaseAnonKey}`
  },
  body: JSON.stringify({
    email: 'user@wmsu.edu.ph',
    password: 'password123',
    firstName: 'John',
    lastName: 'Doe',
    employeeId: '2024-001',
    position: 'Faculty',
    role: 'FACULTY',
    departmentCode: 'BSIT'
  })
});
```

## What It Does

1. Creates user in Supabase Auth
2. Links user to `users` table
3. Creates faculty profile (if employee ID provided)
4. Returns user data

