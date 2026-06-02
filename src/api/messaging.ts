import { api } from './client'
import type { Conversation, Message } from '../types/platform'

export interface SendMessageRequest {
  conversation_id?: string
  body: string
  attachment_key?: string
  student_id?: string
  recruiter_id?: string
  context_type?: string
  context_id?: string
  context_title?: string
}

export const messagingApi = {
  listConversations() {
    return api.get<{ conversations: Conversation[] }>('/api/conversations')
  },

  listMessages(conversationId: string) {
    return api.get<{ messages: Message[] }>(`/api/conversations/messages?conversation_id=${encodeURIComponent(conversationId)}`)
  },

  sendMessage(data: SendMessageRequest) {
    return api.post<{ id: string; conversation_id: string }>('/api/conversations/messages', data)
  },
}
