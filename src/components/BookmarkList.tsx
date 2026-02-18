'use client'

import { useEffect, useState } from 'react'
import { createClient } from '@/utils/supabase/client'
import { Trash2, ExternalLink, Bookmark as BookmarkIcon } from 'lucide-react'

interface Bookmark {
    id: string
    title: string
    url: string
    created_at: string
}

export default function BookmarkList({ initialBookmarks, userId }: { initialBookmarks: Bookmark[], userId: string }) {
    const [bookmarks, setBookmarks] = useState<Bookmark[]>(initialBookmarks)
    const supabase = createClient()

    useEffect(() => {
        const channel = supabase
            .channel('realtime bookmarks')
            .on(
                'postgres_changes',
                {
                    event: '*',
                    schema: 'public',
                    table: 'bookmarks',
                    filter: `user_id=eq.${userId}`,
                },
                (payload) => {
                    if (payload.eventType === 'INSERT') {
                        setBookmarks((prev) => [payload.new as Bookmark, ...prev])
                    } else if (payload.eventType === 'DELETE') {
                        setBookmarks((prev) => prev.filter((b) => b.id !== payload.old.id))
                    }
                }
            )
            .subscribe()

        return () => {
            supabase.removeChannel(channel)
        }
    }, [supabase, userId])

    const deleteBookmark = async (id: string) => {
        const { error } = await supabase.from('bookmarks').delete().eq('id', id)
        if (error) alert(error.message)
    }

    if (bookmarks.length === 0) {
        return (
            <div className="card" style={{ textAlign: 'center', padding: '60px 24px' }}>
                <div style={{ 
                    width: '80px', 
                    height: '80px', 
                    borderRadius: '50%', 
                    background: '#f3f4f6', 
                    display: 'flex', 
                    alignItems: 'center', 
                    justifyContent: 'center', 
                    margin: '0 auto 24px',
                    color: '#9ca3af'
                }}>
                    <BookmarkIcon size={40} />
                </div>
                <p style={{ color: '#6b7280', fontSize: '18px' }}>No bookmarks yet. Start by adding one above!</p>
            </div>
        )
    }

    return (
        <div className="grid">
            {bookmarks.map((bookmark) => (
                <div key={bookmark.id} className="card" style={{ position: 'relative' }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '20px' }}>
                        <div style={{ 
                            width: '48px', 
                            height: '48px', 
                            borderRadius: '12px', 
                            background: 'rgba(59, 130, 246, 0.1)', 
                            display: 'flex', 
                            alignItems: 'center', 
                            justifyContent: 'center',
                            color: '#3b82f6'
                        }}>
                            <BookmarkIcon size={24} />
                        </div>
                        <button
                            onClick={() => deleteBookmark(bookmark.id)}
                            style={{ 
                                padding: '8px', 
                                color: '#9ca3af', 
                                background: 'transparent', 
                                border: 'none', 
                                borderRadius: '8px', 
                                cursor: 'pointer',
                                transition: 'all 0.2s'
                            }}
                            onMouseOver={(e) => {
                                e.currentTarget.style.color = '#ef4444'
                                e.currentTarget.style.background = 'rgba(239, 68, 68, 0.1)'
                            }}
                            onMouseOut={(e) => {
                                e.currentTarget.style.color = '#9ca3af'
                                e.currentTarget.style.background = 'transparent'
                            }}
                            title="Delete bookmark"
                        >
                            <Trash2 size={20} />
                        </button>
                    </div>
                    <h4 style={{ fontSize: '18px', fontWeight: '600', marginBottom: '8px', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                        {bookmark.title}
                    </h4>
                    <p style={{ color: '#6b7280', fontSize: '14px', marginBottom: '20px', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                        {bookmark.url}
                    </p>
                    <a
                        href={bookmark.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        style={{ 
                            display: 'flex', 
                            alignItems: 'center', 
                            gap: '8px', 
                            color: '#3b82f6', 
                            fontSize: '14px', 
                            fontWeight: '500', 
                            textDecoration: 'none',
                            transition: 'all 0.2s'
                        }}
                        onMouseOver={(e) => {
                            e.currentTarget.style.textDecoration = 'underline'
                        }}
                        onMouseOut={(e) => {
                            e.currentTarget.style.textDecoration = 'none'
                        }}
                    >
                        Visit Site
                        <ExternalLink size={16} />
                    </a>
                </div>
            ))}
        </div>
    )
}
