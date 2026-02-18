"use client"

import { supabase } from "@/app/lib/supabaseClient"
import type { Bookmark } from "@/types"

interface Props {
    bookmarks: Bookmark[]
    refresh: () => Promise<void>
}

export default function BookmarkList({ bookmarks, refresh }: Props) {

    const handleDelete = async (id: string) => {
        const { error } = await supabase
            .from("bookmarks")
            .delete()
            .eq("id", id)

        if (error) {
            console.error(error.message)
        }
    }

    return (
        <div className="space-y-2">
            {bookmarks.length === 0 && (
                <div className="text-center text-gray-500 py-6 border rounded">
                    No bookmarks yet. Add your first one.
                </div>
            )}

            {bookmarks.map((bookmark) => (
                <div
                    key={bookmark.id}
                    className="border p-3 rounded hover:shadow-sm transition"
                >
                    <div className="flex justify-between items-center">
                        <div>
                            <p className="font-semibold">{bookmark.title}</p>
                            <a
                                href={bookmark.url}
                                target="_blank"
                                className="text-sky-600 text-sm"
                            >
                                {bookmark.url}
                            </a>
                        </div>

                        <button
                            onClick={() => handleDelete(bookmark.id)}
                            className="bg-red-500 hover:bg-red-600 text-white px-4 py-2 rounded transition-colors duration-200 cursor-pointer"
                        >
                            Delete
                        </button>
                    </div>
                </div>
            ))}
        </div>
    )

}
