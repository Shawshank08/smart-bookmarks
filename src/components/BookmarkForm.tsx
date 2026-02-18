"use client"

import { useState } from "react"
import { supabase } from "@/app/lib/supabaseClient"

export default function BookmarkForm({ user, refresh }: any) {
    const [title, setTitle] = useState("")
    const [url, setUrl] = useState("")
    const [loading, setLoading] = useState(false)

    const handleAdd = async () => {
        if (!title || !url) return alert("Fill both fields")

        setLoading(true)

        const { error } = await supabase.from("bookmarks").insert([
            {
                title,
                url,
                user_id: user.id
            }
        ])

        setLoading(false)

        if (error) {
            console.error(error.message)
        } else {
            setTitle("")
            setUrl("")
            await refresh()
        }
    }


    return (
        <div className="space-y-2">
            <input
                type="text"
                placeholder="Title"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                className="w-full border border-gray-300 p-2 rounded focus:outline-none focus:ring-2 focus:ring-sky-500"
            />

            <input
                type="text"
                placeholder="URL"
                value={url}
                onChange={(e) => setUrl(e.target.value)}
                className="w-full border border-gray-300 p-2 rounded focus:outline-none focus:ring-2 focus:ring-sky-500"
            />

            <button
                onClick={handleAdd}
                disabled={loading}
                className="w-full bg-sky-600 hover:bg-sky-700 text-white py-2 rounded disabled:opacity-50 disabled:cursor-not-allowed transition-all duration-200 cursor-pointer"
            >
                {loading ? "Adding..." : "Add Bookmark"}
            </button>

        </div>
    )
}
