import { useContext, useState } from 'react'
import { Navigate, Route, Routes, useLocation } from 'react-router-dom'
import Navbar from './components/Navbar'
import Sidebar from './components/Sidebar'
import ChatContext from './context/ChatContext'
import About from './pages/About'
import Home from './pages/Home'

export default function App() {
  const { conversationId, messages } = useContext(ChatContext)
  const { pathname } = useLocation()
  // רלוונטי רק במסך קטן, שבו סרגל הצד נפתח מלחצן
  const [isSidebarOpen, setIsSidebarOpen] = useState(false)

  let pageClass = 'app'
  if (pathname === '/') pageClass += ' app--home'
  // לפני ההודעה הראשונה דף הבית מוצג על רקע ירוק
  if (pathname === '/' && !conversationId && messages.length === 0) pageClass += ' app--welcome'

  return (
    <div className={pageClass}>
      <Navbar isSidebarOpen={isSidebarOpen} setIsSidebarOpen={setIsSidebarOpen} />

      <div className="layout">
        <Sidebar isOpen={isSidebarOpen} onClose={() => setIsSidebarOpen(false)} />

        <main className="main">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/about" element={<About />} />
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </main>
      </div>
    </div>
  )
}
