import { useContext } from 'react'
import Caret from '../components/Caret'
import ChatInput from '../components/ChatInput'
import MessageList from '../components/MessageList'
import ChatContext from '../context/ChatContext'

export default function Home() {
  const { conversationId, messages, isLoading, loadError, openConversation } = useContext(ChatContext)

  const isWelcome = !conversationId && messages.length === 0

  let content = <MessageList />

  if (isWelcome) {
    content = (
      <h1 className="chat__title">
        At your service
        <Caret />
      </h1>
    )
  } else if (loadError) {
    content = (
      <div className="chat__status" role="alert">
        <p>This chat could not be opened. {loadError}</p>
        <button
          type="button"
          className="text-button"
          onClick={() => conversationId && void openConversation(conversationId)}
        >
          Try again
        </button>
      </div>
    )
  } else if (isLoading && messages.length === 0) {
    content = <p className="chat__status chat__status--loading">Opening the chat</p>
  }

  return (
    <section className={isWelcome ? 'chat chat--empty' : 'chat'}>
      {!isWelcome && <h1 className="visually-hidden">Chat with Igent</h1>}
      {content}
      <ChatInput />
    </section>
  )
}
