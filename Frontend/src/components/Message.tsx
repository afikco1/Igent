import { useContext } from 'react'
import ReactMarkdown from 'react-markdown'
import remarkGfm from 'remark-gfm'
import ChatContext from '../context/ChatContext'
import type { ChatMessage } from '../types'
import { getTextDirection } from '../utils/textDirection'
import Caret from './Caret'

export default function Message({ message }: { message: ChatMessage }) {
  const { isWaiting, retryMessage } = useContext(ChatContext)
  const direction = getTextDirection(message.content)

  if (message.role === 'user') {
    return (
      <li className="message message--user">
        <span className="visually-hidden">You: </span>
        <div className="message__bubble" dir={direction}>
          {message.content}
        </div>

        {message.error && (
          <div className="message__error" role="alert">
            <p>Not sent. {message.error}</p>
            <button type="button" className="text-button" disabled={isWaiting} onClick={() => retryMessage(message)}>
              Try again
            </button>
          </div>
        )}
      </li>
    )
  }

  return (
    <li className="message message--assistant">
      <Caret className="message__mark" />
      <span className="visually-hidden">Igent: </span>
      <div className="message__answer" dir={direction}>
        <ReactMarkdown
          remarkPlugins={[remarkGfm]}
          components={{
            a: ({ node: _node, ...props }) => <a {...props} target="_blank" rel="noreferrer" />,
            // טבלה רחבה נגללת לבד, ולא מרחיבה את כל הדף
            table: ({ node: _node, ...props }) => (
              <div className="table-scroll">
                <table {...props} />
              </div>
            ),
          }}
        >
          {message.content}
        </ReactMarkdown>
      </div>
    </li>
  )
}
