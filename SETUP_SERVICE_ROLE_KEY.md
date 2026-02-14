# Setup Service Role Key for User Creation

## Why You Need This

To create users that can **log in**, you need the **service role key**. This allows the system to create users in Supabase Auth automatically.

## How to Get Your Service Role Key

1. **Go to Supabase Dashboard**
   - URL: https://supabase.com/dashboard/project/rezwmahhcepkcqntrqvn
   - Or: https://supabase.com/dashboard → Select your project

2. **Navigate to Settings**
   - Click **"Settings"** in the left sidebar (gear icon ⚙️)
   - Click **"API"** tab

3. **Find Service Role Key**
   - Scroll down to find **"service_role"** key
   - ⚠️ **WARNING**: This key has admin access - keep it secret!
   - Click the **eye icon** 👁️ to reveal it
   - Click **"Copy"** to copy it

4. **Add to Your .env File**
   - Open `frontend/.env` file
   - Add this line:
     ```
     VITE_SUPABASE_SERVICE_ROLE_KEY=your_service_role_key_here
     ```
   - Replace `your_service_role_key_here` with the actual key you copied
   - Save the file

5. **Restart Your Dev Server**
   - Stop your dev server (Ctrl+C)
   - Start it again: `npm run dev`

## After Setup

Once the service role key is set up:
- ✅ Users created from admin page will automatically have auth accounts
- ✅ They can log in immediately with their email and password
- ✅ No manual steps needed!

## Security Note

⚠️ **Important**: The service role key should:
- ✅ Be in `.env` file (which is in `.gitignore`)
- ❌ **NEVER** be committed to Git
- ❌ **NEVER** be exposed in frontend code (it's only used server-side in Edge Functions, but for development we're using it in frontend - this is OK for development but not production)

For production, use Edge Functions instead of exposing the service key in frontend.

