# User Setup Guide

## Dev Mode (Automatic)

The app automatically enables **Dev Mode** in development, which:
- Bypasses authentication
- Auto-logs in with a mock user (`dev@test.com`)
- Accepts any email/password on the login screen
- Shows a "🔧 DEV MODE" banner

**To disable dev mode:** Set `EXPO_PUBLIC_DEV_MODE=false` in your `.env` file.

## Creating a Real User

### Option 1: Supabase Dashboard (Recommended)

1. Go to your [Supabase Dashboard](https://supabase.com/dashboard)
2. Select your project: **ai-fitness-planner**
3. Navigate to **Authentication** > **Users**
4. Click **"Add User"** > **"Create new user"**
5. Fill in:
   - **Email:** `necosarkan@gmail.com` (or your email)
   - **Password:** `admin` (or your preferred password)
   - **Auto Confirm User:** Toggle **ON** (to skip email verification)
6. Click **"Create user"**

### Option 2: Using the Helper Script

```bash
# Make sure you have ts-node installed
npm install -D ts-node

# Run the script
npx ts-node scripts/create-user.ts
```

**Note:** This will create a user but may require email verification depending on your Supabase settings.

### Option 3: Sign Up via the App

If email sign-up is enabled in your Supabase project:
1. Use the login screen
2. The app will attempt to sign in
3. If the user doesn't exist, Supabase will return an error
4. You can then create the user via the Dashboard (Option 1)

## Testing

- **With Dev Mode:** Just open the app - you'll be auto-logged in
- **With Real User:** Sign in with the credentials you created

## Troubleshooting

**"Invalid email or password" error:**
- Make sure the user exists in Supabase Dashboard
- Check that "Auto Confirm User" is enabled if you want to skip email verification
- Verify your Supabase URL and keys in `.env`

**Dev mode not working:**
- Check that you're running in development (`npm start` or `npm run web`)
- Verify `__DEV__` is true (it should be in development mode)
- Or explicitly set `EXPO_PUBLIC_DEV_MODE=true` in `.env`
