import { useContext } from 'react'
import { Link, NavLink, useNavigate } from 'react-router-dom'
import ChatContext from '../context/ChatContext'
import Caret from './Caret'

interface NavbarProps {
  isSidebarOpen: boolean
  setIsSidebarOpen: (isOpen: boolean) => void
}

export default function Navbar({ isSidebarOpen, setIsSidebarOpen }: NavbarProps) {
  const { startNewChat } = useContext(ChatContext)
  const navigate = useNavigate()

  function closeSidebar() {
    setIsSidebarOpen(false)
  }

  function handleNewChat() {
    startNewChat()
    closeSidebar()
    navigate('/')
  }

  return (
    <header className="navbar">
      {/* הלחצן מוצג רק במסך קטן. במסך רחב סרגל הצד תמיד פתוח */}
      <button
        type="button"
        className="sidebar-toggle"
        aria-label="Previous chats"
        aria-expanded={isSidebarOpen}
        aria-controls="sidebar"
        onClick={() => setIsSidebarOpen(!isSidebarOpen)}
      >
        <svg viewBox="0 0 20 20" aria-hidden="true">
          <path d="M3 5.5h14M3 10h14M3 14.5h9" />
        </svg>
      </button>

      <Link to="/" className="navbar__brand" aria-label="Igent" onClick={closeSidebar}>
        <Caret />
        <span aria-hidden="true">gent</span>
      </Link>

      <nav className="navbar__links" aria-label="Main menu">
        <NavLink to="/" end className="navbar__link" onClick={closeSidebar}>
          Home
        </NavLink>
        <NavLink to="/about" className="navbar__link" onClick={closeSidebar}>
          About
        </NavLink>
      </nav>

      <button type="button" className="new-chat" aria-label="New chat" onClick={handleNewChat}>
        <svg viewBox="0 0 20 20" aria-hidden="true">
          <path d="M10 4v12M4 10h12" />
        </svg>
        <span className="new-chat__label">New chat</span>
      </button>
    </header>
  )
}
