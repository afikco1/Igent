import { useContext, useEffect } from 'react'
import { useLocation, useNavigate } from 'react-router-dom'
import ChatContext from '../context/ChatContext'
import SidebarItem from './SidebarItem'

interface SidebarProps {
  isOpen: boolean
  onClose: () => void
}

export default function Sidebar({ isOpen, onClose }: SidebarProps) {
  const { conversationId, conversations, conversationsError, loadConversations, openConversation } =
    useContext(ChatContext)
  const { pathname } = useLocation()
  const navigate = useNavigate()

  // במסך קטן אפשר לסגור את הסרגל גם במקש Escape
  useEffect(() => {
    if (!isOpen) return

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === 'Escape') onClose()
    }

    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [isOpen, onClose])

  function handleOpen(id: string) {
    if (id !== conversationId) void openConversation(id)
    if (pathname !== '/') navigate('/')
    onClose()
  }

  return (
    <>
      {isOpen && <div className="sidebar-backdrop" onClick={onClose} />}

      <aside id="sidebar" className={isOpen ? 'sidebar sidebar--open' : 'sidebar'}>
        <h2 className="sidebar__title">Previous chats</h2>

        {conversationsError && (
          <div className="sidebar__note" role="alert">
            <p>{conversationsError}</p>
            <button type="button" className="text-button" onClick={() => void loadConversations()}>
              Try again
            </button>
          </div>
        )}

        {conversations?.length === 0 && !conversationsError && (
          <p className="sidebar__note">Your chats are saved here.</p>
        )}

        <ul className="sidebar__list">
          {conversations?.map((conversation) => (
            <SidebarItem
              key={conversation.conversation_id}
              conversation={conversation}
              isCurrent={conversation.conversation_id === conversationId}
              onOpen={() => handleOpen(conversation.conversation_id)}
            />
          ))}
        </ul>
      </aside>
    </>
  )
}
