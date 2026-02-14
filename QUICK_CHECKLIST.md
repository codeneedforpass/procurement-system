# Quick Checklist: Create Admin User

## ✅ Do These Steps in Order

### 1. Create User in Supabase Auth Dashboard
- [ ] Go to: https://supabase.com/dashboard/project/rezwmahhcepkcqntrqvn
- [ ] Click **Authentication** (left sidebar)
- [ ] Click **Users** tab
- [ ] Click **"Add User"** button (top right)
- [ ] Email: `admin@wmsu.edu.ph`
- [ ] Password: `admin123`
- [ ] ✅ **CHECK "Auto Confirm User"** (very important!)
- [ ] Click **"Create User"**
- [ ] Verify user appears with "Confirmed" status

### 2. Link User to Database
- [ ] Go to **SQL Editor** in Supabase Dashboard
- [ ] Click **"New Query"**
- [ ] Copy SQL from `supabase/LINK_ADMIN_USER_NOW.sql`
- [ ] Click **"Run"**
- [ ] Should see success message

### 3. Verify Setup
- [ ] Run verification query from `supabase/VERIFY_ADMIN_USER.sql`
- [ ] Both checks should show ✅ (green checkmarks)

### 4. Test Login
- [ ] Go to: http://localhost:5173/login?type=admin
- [ ] Email: `admin@wmsu.edu.ph`
- [ ] Password: `admin123`
- [ ] Click **"Sign in"**
- [ ] Should log in successfully! ✅

---

## ⚠️ Common Mistakes

1. **Not checking "Auto Confirm User"** → User can't log in
2. **Wrong email** → Use `admin@wmsu.edu.ph` (not `admin@bsit.edu`)
3. **Wrong password** → Use `admin123` (exact match)
4. **Skipping Step 1** → Must create in Auth Dashboard first!
5. **Not linking to database** → User exists but has no role/permissions

---

## 🆘 Still Not Working?

1. **Check browser console** (F12) for exact error
2. **Verify user exists**: Authentication → Users → Look for `admin@wmsu.edu.ph`
3. **Check user status**: Should show "Confirmed" (green checkmark)
4. **Run verification SQL** to see what's missing
5. **Restart dev server** after any changes

---

## 📝 Files Reference

- `supabase/LINK_ADMIN_USER_NOW.sql` - SQL to link user
- `supabase/VERIFY_ADMIN_USER.sql` - SQL to verify setup
- `STEP_BY_STEP_CREATE_USER.md` - Detailed guide with screenshots

