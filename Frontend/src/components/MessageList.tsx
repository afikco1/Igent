import { useContext, useEffect, useRef } from 'react'
import ChatContext from '../context/ChatContext'
import Caret from './Caret'
import Message from './Message'

export default function MessageList() {
  const { messages, isWaiting } = useContext(ChatContext)
  const listRef = useRef<HTMLOListElement>(null)

  // גוללים אל תחילת ההודעה האחרונה, כך שתשובה ארוכה נקראת מההתחלה
  useEffect(() => {
    const items = listRef.current?.querySelectorAll('.message')
    items?.[messages.length - 1]?.scrollIntoView({ block: 'start' })
  }, [messages.length])

  return (
    <ol className="messages" ref={listRef} aria-live="polite">
      {messages.map((message) => (
        <Message key={message.id} message={message} />
      ))}

      {isWaiting && (
        <li className="message message--assistant message--waiting">
          <Caret className="message__mark" />
          <p>Igent is writing</p>
        </li>
      )}
    </ol>
  )
}
