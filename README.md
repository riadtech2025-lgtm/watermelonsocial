# 🍉 Watermelon Social (Next.js + Supabase)

এটা একটি **GitHub-ready** প্রজেক্ট। আপনি সরাসরি GitHub → Vercel → Supabase দিয়ে 24/7 অনলাইনে চালাতে পারবেন।

## 1) Supabase সেটআপ
1. https://supabase.com → নতুন Project
2. `Project Settings → Auth → Email`-এ Magic Link/OTP **enabled** রাখুন
3. `SQL` ট্যাব খুলে `db/watermelon-social-database.sql` ফাইলের কনটেন্ট রান করুন (টেবিল + RLS + পলিসি তৈরি হবে)
4. `Project Settings → API` থেকে নিন:
   - `Project URL`
   - `anon public key`

## 2) GitHub এ আপলোড
1. এই পুরো ফোল্ডার ZIP করে GitHub এ একটা নতুন রিপোতে আপলোড দিন
2. অথবা লোকাল থেকে:
   ```bash
   npm i
   npm run dev
   ```

## 3) Vercel এ Deploy
1. https://vercel.com → GitHub কানেক্ট → এই রিপো সিলেক্ট → Deploy
2. Vercel → Project Settings → **Environment Variables** এ যোগ করুন:
   - `NEXT_PUBLIC_SUPABASE_URL = https://YOUR_PROJECT_ID.supabase.co`
   - `NEXT_PUBLIC_SUPABASE_ANON_KEY = YOUR_SUPABASE_ANON_KEY`
3. Redeploy করুন

## 4) Features
- Feed (posts read) + Create post (after sign-in)
- Email **magic link** sign-in (`/auth`)
- Tailwind watermelon theme (green/red)
- Supabase RLS-enabled backend (see `db/`)

## 5) Notes
- `posts` ইনসার্ট করতে ইউজারকে সাইন-ইন থাকতে হবে (RLS)
- UI মিনিমাল রাখা হয়েছে—আপনি Tailwind দিয়ে সহজে কাস্টমাইজ করতে পারবেন

---

Made with ❤️ for easy deployment.
