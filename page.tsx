'use client';

import { useState } from "react";
import { createClient } from "@supabase/supabase-js";

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL as string;
const supabaseKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY as string;
const supabase = createClient(supabaseUrl, supabaseKey);

export default function AuthPage() {
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState<string|null>(null);

  const sendMagic = async () => {
    const { error } = await supabase.auth.signInWithOtp({ email, options: { emailRedirectTo: window.location.origin } });
    if (error) setMessage(error.message);
    else setMessage("Check your email for the magic link!");
  };

  return (
    <div className="max-w-md mx-auto p-6 bg-white rounded-2xl shadow-soft border">
      <h1 className="text-2xl font-bold mb-3">Sign in</h1>
      <input
        type="email"
        placeholder="your@email.com"
        className="w-full border rounded-xl p-3 mb-3"
        value={email}
        onChange={(e)=>setEmail(e.target.value)}
      />
      <button onClick={sendMagic} className="px-4 py-2 rounded-2xl bg-watermelon-green text-white">Send magic link</button>
      {message ? <p className="mt-3 text-sm text-gray-600">{message}</p> : null}
    </div>
  );
}
