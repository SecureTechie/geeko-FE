export interface ChatMessage {
  role: string
  parts: Array<{ text: string }>
  img?: string
}

export interface ChatData {
  _id: string
  title?: string
  history: ChatMessage[]
}

export interface ImageState {
  isLoading: boolean
  error: string
  dbData: {
    filePath?: string
  }
  aiData: {
    inlineData?: {
      data: string
      mimeType: string
    }
  }
}

export interface Chat {
  _id: string
  title: string
  lastMessage?: string
  createdAt?: string
}

export interface UserChatsResponse {
  chats: Chat[]
}