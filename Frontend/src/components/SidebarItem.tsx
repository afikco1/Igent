import { useContext, useState } from 'react'
import ChatContext from '../context/ChatContext'
import type { Conversation } from '../types'
import { getTextDirection } from '../utils/textDirection'

interface SidebarItemProps {
  conversation: Conversation
  isCurrent: boolean
  onOpen: () => void
}

export default function SidebarItem({ conversation, isCurrent, onOpen }: SidebarItemProps) {
  const { deleteConversation } = useContext(ChatContext)
  const [isConfirming, setIsConfirming] = useState(false)
  const [isDeleting, setIsDeleting] = useState(false)
  const [error, setError] = useState('')

  const { title } = conversation

  async function handleDelete() {
    setIsDeleting(true)
    setError('')

    try {
      await deleteConversation(conversation.conversation_id)
    } catch (reason) {
      setError(reason instanceof Error ? reason.message : 'Something went wrong.')
      setIsDeleting(false)
    }
  }

  function handleCancel() {
    setIsConfirming(false)
    setError('')
  }

  // מחיקה היא סופית, ולכן שואלים לפני שמוחקים
  if (isConfirming) {
    return (
      <li className="sidebar__confirm">
        <p className="sidebar__confirm-title" dir={getTextDirection(title)}>
          {title}
        </p>
        <p role="alert">{error ? `Not deleted. ${error}` : 'Delete this chat for good?'}</p>
        <div className="sidebar__confirm-actions">
          <button type="button" className="text-button" disabled={isDeleting} onClick={handleDelete}>
            Delete
          </button>
          <button type="button" className="text-button" disabled={isDeleting} onClick={handleCancel} autoFocus>
            Cancel
          </button>
        </div>
      </li>
    )
  }

  return (
    <li className="sidebar__row">
      <button
        type="button"
        className="sidebar__item"
        dir={getTextDirection(title)}
        title={title}
        aria-current={isCurrent}
        onClick={onOpen}
      >
        {title}
      </button>
      <button
        type="button"
        className="sidebar__delete"
        aria-label={`Delete chat: ${title}`}
        title="Delete chat"
        onClick={() => setIsConfirming(true)}
      >
        <svg viewBox="0 0 20 20" aria-hidden="true">
          <path d="M3.5 5.5h13M8 5.5v-2h4v2M5.5 5.5l.7 11h7.6l.7-11M8.5 8.5v5M11.5 8.5v5" />
        </svg>
      </button>
    </li>
  )
}
