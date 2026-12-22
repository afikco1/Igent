import { useContext, useEffect, useLayoutEffect, useRef, type KeyboardEvent, type SubmitEvent } from 'react'
import ChatContext from '../context/ChatContext'
import { getTextDirection } from '../utils/textDirection'
import ScrollDownButton from './ScrollDownButton'

export default function ChatInput() {
  const { conversationId, messages, draft, isWaiting, isLoading, loadError, setDraft, sendMessage } =
    useContext(ChatContext)
  const inputRef = useRef<HTMLTextAreaElement>(null)

  const canSend = draft.trim() !== '' && !isWaiting && !isLoading && !loadError

  const isEmptyChat = messages.length === 0

  // אחרי מעבר לשיחה אחרת או לשיחה חדשה אפשר להתחיל לכתוב מיד.
  // במכשיר מגע לא עושים את זה, כי המקלדת הייתה קופצת ומסתירה את השיחה
  useEffect(() => {
    if (window.matchMedia('(pointer: fine)').matches) inputRef.current?.focus()
  }, [conversationId, isEmptyChat])

  // תיבת הכתיבה גדלה יחד עם הטקסט, עד הגובה המרבי שנקבע ב-CSS
  useLayoutEffect(() => {
    const input = inputRef.current
    if (!input) return
    input.style.height = 'auto'
    input.style.height = `${input.scrollHeight}px`
  }, [draft])

  function send() {
    if (!canSend) return
    void sendMessage(draft.trim())
    setDraft('')
    inputRef.current?.focus()
  }

  function handleSubmit(event: SubmitEvent<HTMLFormElement>) {
    event.preventDefault()
    send()
  }

  function handleKeyDown(event: KeyboardEvent<HTMLTextAreaElement>) {
    // Enter שולח, Shift+Enter יורד שורה
    if (event.key === 'Enter' && !event.shiftKey && !event.nativeEvent.isComposing) {
      event.preventDefault()
      send()
    }
  }

  return (
    <form className="chat-input" onSubmit={handleSubmit}>
      {!isEmptyChat && <ScrollDownButton />}

      <div className="chat-input__box">
        <textarea
          ref={inputRef}
          rows={1}
          value={draft}
          dir={getTextDirection(draft)}
          placeholder="Ask anything"
          aria-label="Message to Igent"
          onChange={(event) => setDraft(event.target.value)}
          onKeyDown={handleKeyDown}
        />
        <button type="submit" className="chat-input__send" disabled={!canSend} aria-label="Send">
          <svg viewBox="0 0 20 20" aria-hidden="true">
            <path d="M10 16V4M5 9l5-5 5 5" />
          </svg>
        </button>
      </div>
      <p className="chat-input__note">Igent can be wrong. Check important answers.</p>
    </form>
  )
}
