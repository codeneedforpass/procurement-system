# Fix 406 Not Acceptable Error

## The Problem

You're getting a `406 (Not Acceptable)` error from Supabase. This usually means:

1. **Query format issue** - The select query syntax might be wrong
2. **RLS blocking** - Row Level Security is blocking the query
3. **Missing Accept header** - Supabase needs proper headers

## Quick Fixes

### Fix 1: Disable RLS (Temporary)

Run this SQL in Supabase SQL Editor:

```sql
ALTER TABLE users DISABLE ROW LEVEL SECURITY;
```

### Fix 2: Use maybeSingle() Instead of single()

I've updated the code to use `.maybeSingle()` instead of `.single()`. This prevents errors when the profile doesn't exist.

### Fix 3: Simplified Query Syntax

Changed from multi-line template string to single line to avoid parsing issues.

## What I Fixed

1. ✅ Changed `.single()` to `.maybeSingle()` - won't error if no profile exists
2. ✅ Simplified query syntax - single line instead of template string
3. ✅ Better error handling - gracefully handles missing profiles
4. ✅ Fixed infinite loop in ProtectedRoute - removed useEffect

## Restart Dev Server

After these changes, restart your dev server:

```bash
# Stop server (Ctrl+C)
cd frontend
npm run dev
```

## Expected Result

- ✅ No more 406 error
- ✅ No more infinite loop
- ✅ Page should load
- ✅ Login should work (even if profile doesn't exist yet)

## Next Steps

1. **Disable RLS** (run SQL above)
2. **Create user in Supabase Auth** (if not done)
3. **Link user to database** (run linking SQL)
4. **Test login**

The 406 error should be fixed now!

