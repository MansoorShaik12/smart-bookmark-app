import { createClient } from '@/utils/supabase/server'
import AuthButton from '@/components/AuthButton'
import AddBookmark from '@/components/AddBookmark'
import BookmarkList from '@/components/BookmarkList'
import { Bookmark as BookmarkIcon, Sparkles, Shield, Zap, Globe } from 'lucide-react'
import { Bookmark } from '@/types'

export default async function Home() {
  const supabase = await createClient()
  const { data: { user } } = await supabase.auth.getUser()

  let bookmarks: Bookmark[] = []
  if (user) {
    const { data } = await supabase
      .from('bookmarks')
      .select('*')
      .order('created_at', { ascending: false })
    bookmarks = data || []
  }

  return (
    <div className="main">
      {/* Navigation */}
      <nav className="nav">
        <div className="nav-inner">
          <div className="logo">
            <div className="logo-icon">
              <BookmarkIcon size={18} />
            </div>
            <div className="logo-name">
              Smart<span>Bookmark</span>
            </div>
          </div>
          <AuthButton user={user} />
        </div>
      </nav>

      {user ? (
        /* Authenticated Dashboard */
        <div className="container" style={{ paddingTop: '40px' }}>
          {/* Welcome */}
          <div className="card welcome fade-in">
            <div className="welcome-icon">
              <Sparkles size={20} />
            </div>
            <div>
              <h1 style={{ fontSize: '20px', fontWeight: '600', marginBottom: '4px' }}>
                Welcome back, {user.email?.split('@')[0]} 👋
              </h1>
              <p style={{ color: '#6b7280', fontSize: '14px' }}>
                Manage your private bookmark collection below.
              </p>
            </div>
          </div>

          {/* Add Bookmark */}
          <AddBookmark />

          {/* Bookmarks List */}
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '24px' }}>
            <h2 style={{ fontSize: '20px', fontWeight: '600' }}>Your Bookmarks</h2>
            <span style={{ 
              background: '#f3f4f6', 
              color: '#6b7280', 
              padding: '4px 12px', 
              borderRadius: '20px', 
              fontSize: '12px' 
            }}>
              {bookmarks.length} saved
            </span>
          </div>
          
          <BookmarkList initialBookmarks={bookmarks} userId={user.id} />
        </div>
      ) : (
        /* Landing Page */
        <>
          {/* Hero */}
          <section className="hero fade-in">
            <div style={{ 
              display: 'inline-flex', 
              alignItems: 'center', 
              gap: '8px', 
              background: '#f3f4f6', 
              border: '1px solid #e5e7eb', 
              color: '#6b7280', 
              fontSize: '12px', 
              fontWeight: '500', 
              padding: '8px 16px', 
              borderRadius: '20px', 
              marginBottom: '32px' 
            }}>
              <span style={{ 
                width: '8px', 
                height: '8px', 
                borderRadius: '50%', 
                background: '#10b981', 
                animation: 'pulse 2s infinite' 
              }}></span>
              Real-time sync across all devices
            </div>

            <h1 className="fade-in">
              The smartest way to<br />
              <span className="accent">manage your web.</span>
            </h1>

            <p className="fade-in">
              Save, sync, and organise your favourite links in seconds —
              securely, privately, and instantly.
            </p>

            <div className="fade-in" style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '16px' }}>
              <AuthButton user={user} />
              <span style={{ color: '#9ca3af', fontSize: '14px' }}>
                No credit card required · Free to use
              </span>
            </div>
          </section>

          {/* Features */}
          <section className="features">
            <div className="features-inner">
              <h2>Everything you need, nothing you don't.</h2>
              
              <div className="feature-grid">
                <div className="feature-card">
                  <div className="feature-icon blue">
                    <Shield size={24} />
                  </div>
                  <h3>Google Login</h3>
                  <p>One-click sign in with your Google account via OAuth. No passwords to remember.</p>
                </div>
                
                <div className="feature-card">
                  <div className="feature-icon amber">
                    <Zap size={24} />
                  </div>
                  <h3>Real-time Sync</h3>
                  <p>Bookmarks update instantly across all your open tabs and devices.</p>
                </div>
                
                <div className="feature-card">
                  <div className="feature-icon emerald">
                    <Globe size={24} />
                  </div>
                  <h3>Private & Secure</h3>
                  <p>Your bookmarks are tied to your account — only you can view or edit them.</p>
                </div>
              </div>
            </div>
          </section>

          {/* CTA */}
          <section className="cta">
            <div className="cta-box">
              <h2>Start saving links today.</h2>
              <p>It's free, instant, and works everywhere you do.</p>
              <AuthButton user={user} />
            </div>
          </section>
        </>
      )}

      {/* Footer */}
      <footer className="footer">
        <div className="footer-inner">
          <div className="footer-logo">
            <div className="footer-logo-icon">
              <BookmarkIcon size={12} />
            </div>
            <span>SmartBookmark</span>
          </div>
          <p className="footer-copy">
            &copy; {new Date().getFullYear()} Smart Bookmark App. All rights reserved.
          </p>
        </div>
      </footer>
    </div>
  )
}