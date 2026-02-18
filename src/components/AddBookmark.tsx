'use client'

import { useState } from 'react'
import { createClient } from '@/utils/supabase/client'
import { Plus, Link as LinkIcon, Type } from 'lucide-react'

export default function AddBookmark() {
    const [url, setUrl] = useState('')
    const [title, setTitle] = useState('')
    const [loading, setLoading] = useState(false)
    const supabase = createClient()

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault()
        if (!url || !title) return

        setLoading(true)
        const { data: { user } } = await supabase.auth.getUser()

        if (user) {
            const { error } = await supabase.from('bookmarks').insert([
                { url, title, user_id: user.id }
            ])

            if (!error) {
                setUrl('')
                setTitle('')
            } else {
                alert(error.message)
            }
        }
        setLoading(false)
    }

    return (
        <form onSubmit={handleSubmit} className="form card">
            <h3 style={{ display: 'flex', alignItems: 'center', gap: '12px', fontSize: '18px', fontWeight: '600', marginBottom: '24px' }}>
                <Plus style={{ color: '#3b82f6' }} size={20} />
                Add New Bookmark
            </h3>
            <div className="form-group">
                <div style={{ position: 'relative' }}>
                    <Type style={{ position: 'absolute', left: '16px', top: '50%', transform: 'translateY(-50%)', color: '#9ca3af' }} size={18} />
                    <input
                        type="text"
                        placeholder="Title (e.g. My Favorite Tool)"
                        value={title}
                        onChange={(e) => setTitle(e.target.value)}
                        className="input"
                        style={{ paddingLeft: '48px' }}
                        required
                    />
                </div>
                <div style={{ position: 'relative' }}>
                    <LinkIcon style={{ position: 'absolute', left: '16px', top: '50%', transform: 'translateY(-50%)', color: '#9ca3af' }} size={18} />
                    <input
                        type="url"
                        placeholder="URL (https://...)"
                        value={url}
                        onChange={(e) => setUrl(e.target.value)}
                        className="input"
                        style={{ paddingLeft: '48px' }}
                        required
                    />
                </div>
            </div>
            <button
                type="submit"
                disabled={loading}
                className="btn btn-primary"
                style={{ width: '100%' }}
            >
                {loading ? 'Adding...' : 'Save Bookmark'}
            </button>
        </form>
    )
}
