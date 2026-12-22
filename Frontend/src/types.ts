export interface SavedMessage {
  role: 'user' | 'assistant'
  content: string
}

export interface ChatMessage extends SavedMessage {
  id: number
  // קיים רק בהודעה שלא נשלחה, ומסביר למה
  error?: string
}

export interface ChatAnswer {
  conversationId: string
  answer: string
}

export interface Conversation {
  conversation_id: string
  title: string
}
