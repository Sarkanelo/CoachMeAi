/**
 * Helper script to create a test user in Supabase
 * 
 * Run this with: npx ts-node scripts/create-user.ts
 * 
 * Or use the Supabase Dashboard:
 * 1. Go to Authentication > Users
 * 2. Click "Add User" > "Create new user"
 * 3. Enter email: necosarkan@gmail.com
 * 4. Enter password: admin
 * 5. Auto Confirm User: ON
 * 6. Click "Create user"
 */

import { createClient } from '@supabase/supabase-js';

const supabaseUrl = process.env.EXPO_PUBLIC_SUPABASE_URL!;
const supabaseKey = process.env.EXPO_PUBLIC_SUPABASE_ANON_KEY!;

if (!supabaseUrl || !supabaseKey) {
  console.error('Missing Supabase environment variables');
  process.exit(1);
}

const supabase = createClient(supabaseUrl, supabaseKey);

async function createUser() {
  const email = 'necosarkan@gmail.com';
  const password = 'admin';

  console.log(`Creating user: ${email}...`);

  const { data, error } = await supabase.auth.signUp({
    email,
    password,
    options: {
      emailRedirectTo: undefined,
    },
  });

  if (error) {
    console.error('Error creating user:', error.message);
    console.log('\nNote: If user already exists, you can:');
    console.log('1. Use the Supabase Dashboard to reset the password');
    console.log('2. Or sign in with existing credentials');
    return;
  }

  if (data.user) {
    console.log('✅ User created successfully!');
    console.log('User ID:', data.user.id);
    console.log('Email:', data.user.email);
    console.log('\nNote: Email verification may be required.');
    console.log('Check your Supabase Dashboard > Authentication > Users to confirm the user.');
  }
}

createUser().catch(console.error);
