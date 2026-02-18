"use client"

import { useEffect, useState } from "react"
import { supabase } from "./lib/supabaseClient"
import AuthSection from "@/components/AuthSection"
import BookmarkForm from "@/components/BookmarkForm"
import BookmarkList from "@/components/BookmarkList"
import type { User } from "@supabase/supabase-js"
import type { Bookmark } from "@/types"

export default function Home() {
  const [user, setUser] = useState<User | null>(null)
  const [bookmarks, setBookmarks] = useState<Bookmark[]>([])
  const fetchBookmarks = async () => {
    const { data, error } = await supabase
      .from("bookmarks")
      .select("*")
      .order("created_at", { ascending: false })

    if (!error) {
      setBookmarks(data || [])
    }
  }

  useEffect(() => {
    let channel: any

    const setup = async () => {
      const { data } = await supabase.auth.getUser()
      setUser(data.user)

      if (!data.user) return

      await fetchBookmarks()

      channel = supabase
        .channel("bookmarks-changes")
        .on(
          "postgres_changes",
          {
            event: "*",
            schema: "public",
            table: "bookmarks",
          },
          async () => {
            await fetchBookmarks()
          }
        )
        .subscribe()
    }

    setup()

    return () => {
      if (channel) {
        supabase.removeChannel(channel)
      }
    }
  }, [])

  return (
    <main className="min-h-screen bg-gray-50 p-8">
      <div className="max-w-2xl mx-auto bg-white shadow rounded-lg p-6 space-y-6">
        <div className="flex justify-between items-center">
          <h1 className="text-2xl font-bold">Smart Bookmarks</h1>
          <AuthSection user={user} setUser={setUser} />
        </div>

        {user && (
          <>
            <BookmarkForm user={user} refresh={fetchBookmarks} />
            <BookmarkList bookmarks={bookmarks} refresh={fetchBookmarks} />
          </>
        )}
      </div>
    </main>
  )
}
