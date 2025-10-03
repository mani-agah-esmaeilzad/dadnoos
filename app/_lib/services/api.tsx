// const API_BASE_URL = "/api/proxy"
// const API_BASE_URL = "http://65.109.221.120:8001/api/v1"
const API_BASE_URL = "https://api.dadnoos.com/api/v1"

const DEV_API_KEY = "guTWglqTOUqrIEREdttI8B71Gwhb1o"

export interface AuthResponse {
  access_token: string
  expires_at: string
  expires_in: number
}

export interface UserInfoResponse {
  id: string
  username: string
}

export interface ChatRequest {
  chat_id: string
  message?: string
  images?: { mime_type: string; data: string }[]
  prompt?: string
}

export interface ChatResponse {
  response: string
}

export interface Conversation {
  chat_id: string
  created_at: string
  title: string
}

export interface Message {
  timestamp: string
  role: 'user' | 'assistant'
  content: string
  content_json?: any
  text_parts: string[]
  image_count: number
  image_urls: string[]
}

class ApiService {
  private baseUrl: string
  public token: string | null = null

  constructor() {
    this.baseUrl = API_BASE_URL
    if (typeof window !== 'undefined') {
      this.token = localStorage.getItem('authToken')
    }
  }

  public setToken(token: string | null) {
    this.token = token
    if (token) {
      localStorage.setItem('authToken', token)
    } else {
      localStorage.removeItem('authToken')
    }
  }

  private async request<T>(endpoint: string, options: RequestInit = {}): Promise<T> {
    const url = `${this.baseUrl}${endpoint}`
    const headers: Record<string, string> = {
      'Content-Type': 'application/json',
      ...(options.headers as Record<string, string>),
    }

    if (this.token) {
      headers['Authorization'] = `Bearer ${this.token}`
    }

    const response = await fetch(url, { ...options, headers })

    if (!response.ok) {
      if (response.status === 404) {
        throw new Error('Not Found')
      }
      const errorData = await response.json().catch(() => ({ detail: `HTTP error! status: ${response.status}` }))
      throw new Error(errorData.detail || `HTTP error! status: ${response.status}`)
    }


    if (response.status === 200 && options.method === 'DELETE') {
      const text = await response.text()
      return { message: text } as T
    }

    if (response.status === 204) {
      return {} as T
    }

    return response.json() as Promise<T>
  }

  async getDevToken(userId: string): Promise<AuthResponse> {
    const response = await this.request<AuthResponse>('/auth/token', {
      method: 'POST',
      headers: {
        'X-API-Key': DEV_API_KEY,
      },
      body: JSON.stringify({ user_id: userId }),
    })
    if (response.access_token) {
      this.setToken(response.access_token)
    }
    return response
  }

  async authenticateTestUser(phone: string, code: string): Promise<AuthResponse> {
    if (code === '111111') {
      return this.getDevToken(phone)
    } else {
      throw new Error("کد وارد شده صحیح نمی باشد")
    }
  }


  async getCurrentUser(): Promise<UserInfoResponse> {
    return this.request<UserInfoResponse>('/auth/me', {
      method: 'GET',
    })
  }

  async sendMessage(request: ChatRequest): Promise<ChatResponse> {
    return this.request<ChatResponse>('/chat', {
      method: 'POST',
      body: JSON.stringify(request),
    })
  }

  async sendMessageStream(request: ChatRequest): Promise<Response> {
    const url = `${this.baseUrl}/chat/stream`
    const headers: Record<string, string> = {
      'Content-Type': 'application/json',
    }
    if (this.token) {
      headers['Authorization'] = `Bearer ${this.token}`
    }

    const response = await fetch(url, {
      method: 'POST',
      headers,
      body: JSON.stringify(request),
    })

    if (!response.ok) {
      const errorData = await response.json().catch(() => ({ detail: `HTTP error! status: ${response.status}` }))
      throw new Error(errorData.detail || `HTTP error! status: ${response.status}`)
    }

    return response
  }


  async getConversations(userId: string): Promise<Conversation[]> {
    return this.request<Conversation[]>(`/history/${userId}`)
  }

  async getMessagesByConversation(userId: string, chatId: string): Promise<Message[]> {
    return this.request<Message[]>(`/history/${userId}/${chatId}`)
  }

  async deleteConversation(userId: string, chatId: string): Promise<{ message: string }> {
    return this.request<{ message: string }>(`/history/${userId}/${chatId}`, {
      method: 'DELETE'
    })
  }
}

export const apiService = new ApiService()
export { ApiService }