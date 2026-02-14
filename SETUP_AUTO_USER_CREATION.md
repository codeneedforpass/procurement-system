# Setup Automatic User Creation

## Overview

To enable automatic user creation (without manual steps), you need to deploy a Supabase Edge Function.

## Option 1: Deploy Edge Function (Recommended)

### Step 1: Install Supabase CLI

```bash
npm install -g supabase
```

### Step 2: Login to Supabase

```bash
supabase login
```

### Step 3: Link Your Project

```bash
cd procurement
supabase link --project-ref rezwmahhcepkcqntrqvn
```

### Step 4: Deploy Function

```bash
supabase functions deploy create-user
```

### Step 5: Test

After deployment, the "Create User" button in Admin Panel will automatically create users without manual steps!

## Option 2: Use Fallback (Current)

If Edge Function is not deployed, the system will:
1. Show SQL instructions
2. Admin needs to create user in Dashboard
3. Admin needs to run SQL

## How It Works

### With Edge Function (Automatic)
1. Admin fills form
2. Clicks "Create User"
3. System automatically:
   - Creates user in Supabase Auth
   - Links to database
   - Creates faculty profile
4. User can log in immediately!

### Without Edge Function (Manual)
1. Admin fills form
2. Clicks "Create User"
3. System shows SQL instructions
4. Admin creates user in Dashboard
5. Admin runs SQL
6. User can log in

## Edge Function Location

The Edge Function code is in:
- `supabase/functions/create-user/index.ts`

## Environment Variables

Edge Functions automatically have access to:
- `SUPABASE_URL` - Your project URL
- `SUPABASE_SERVICE_ROLE_KEY` - Service role key (for admin operations)

## Benefits of Edge Function

✅ **Fully Automatic** - No manual steps
✅ **Secure** - Service role key stays on server
✅ **Fast** - Direct API calls
✅ **User-Friendly** - One-click user creation

## Current Status

- ✅ Frontend form created
- ✅ Edge Function code ready
- ⏳ Edge Function needs deployment

Once deployed, user creation will be fully automatic! 🚀

