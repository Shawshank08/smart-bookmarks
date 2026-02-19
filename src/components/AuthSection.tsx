"use client"

import { supabase } from "@/app/lib/supabaseClient"

export default function AuthSection({ user, setUser }: any) {

  const handleLogin = async () => {
    await supabase.auth.signInWithOAuth({
      provider: "google",
      options: {
        redirectTo: "http://localhost:3000",
        queryParams:{
          prompt:'select_account',
          access_type:'offline',
        }
      }
    })
  }

  const handleLogout = async () => {
    await supabase.auth.signOut()
    setUser(null)
  }

  if (!user) {
    return (
      <button
        onClick={handleLogin}
        className="px-6 py-3 bg-black text-white rounded-lg transition-all duration-300 hover:bg-zinc-800 hover:-translate-y-0.5 hover:shadow-lg active:scale-95 cursor-pointer"
      >
        Sign in with Google
      </button>
    )
  }

  return (
    <div className="space-y-2">
      <p className="font-semibold">{user.email}</p>
      <button
        onClick={handleLogout}
        className="text-red-500 hover:text-red-700 font-medium transition-colors duration-200 cursor-pointer"
      >
        Logout
      </button>
    </div>
  )
}
