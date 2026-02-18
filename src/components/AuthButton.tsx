'use client'

import { createClient } from '@/utils/supabase/client'
import { useRouter } from 'next/navigation'
import { LogIn, LogOut } from 'lucide-react'
import { User } from '@/types'

export default function AuthButton({ user }: { user: User | null }) {
    const supabase = createClient()
    const router = useRouter()

    const handleSignIn = async () => {
        await supabase.auth.signInWithOAuth({
            provider: 'google',
            options: {
                redirectTo: `${window.location.origin}/auth/callback`,
            },
        })
    }

    const handleSignOut = async () => {
        await supabase.auth.signOut()
        router.refresh()
    }

    if (user) {
        return (
            <button
                onClick={handleSignOut}
                className="btn btn-secondary"
            >
                <LogOut size={16} />
                Sign Out
            </button>
        )
    }

    return (
        <button
            onClick={handleSignIn}
            className="btn btn-primary"
        >
            <LogIn size={18} />
            Sign in with Google
        </button>
    )
}
