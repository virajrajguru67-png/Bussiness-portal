"use client"

import { getSession } from "next-auth/react"

const API_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:4000'

// Simple API client that works with fetch (token will be added via headers in useApi hook)
export async function apiRequest<T>(
  endpoint: string,
  token: string | undefined,
  options: RequestInit = {}
): Promise<T> {
  const response = await fetch(`${API_URL}/api${endpoint}`, {
    ...options,
    headers: {
      'Content-Type': 'application/json',
      ...(token && { Authorization: `Bearer ${token}` }),
      ...options.headers,
    },
  })

  if (!response.ok) {
    const error = await response.json().catch(() => ({ message: 'An error occurred' }))
    throw new Error(error.message || `HTTP error! status: ${response.status}`)
  }

  const data = await response.json()
  return data.data || data
}

// Helper to get access token from session
async function getAccessToken(): Promise<string | null> {
  try {
    const session = await getSession()
    return (session as any)?.accessToken || null
  } catch (error) {
    console.error('Error getting session:', error)
    return null
  }
}

// Legacy API object - will fetch token from session
export const api = {
  get: async <T>(endpoint: string): Promise<T> => {
    try {
      const token = await getAccessToken()
      const response = await fetch(`${API_URL}/api${endpoint}`, {
        method: 'GET',
        headers: {
          'Content-Type': 'application/json',
          ...(token && { Authorization: `Bearer ${token}` }),
        },
        credentials: 'include',
      })
      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`)
      }
      const data = await response.json()
      return (data.data || data) as T
    } catch (error) {
      console.error('API Error:', error)
      throw error
    }
  },
  post: async <T>(endpoint: string, body?: any): Promise<T> => {
    try {
      const token = await getAccessToken()
      const response = await fetch(`${API_URL}/api${endpoint}`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          ...(token && { Authorization: `Bearer ${token}` }),
        },
        body: JSON.stringify(body),
        credentials: 'include',
      })
      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`)
      }
      const data = await response.json()
      return (data.data || data) as T
    } catch (error) {
      console.error('API Error:', error)
      throw error
    }
  },
  put: async <T>(endpoint: string, body?: any): Promise<T> => {
    try {
      const token = await getAccessToken()
      const response = await fetch(`${API_URL}/api${endpoint}`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
          ...(token && { Authorization: `Bearer ${token}` }),
        },
        body: JSON.stringify(body),
        credentials: 'include',
      })
      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`)
      }
      const data = await response.json()
      return (data.data || data) as T
    } catch (error) {
      console.error('API Error:', error)
      throw error
    }
  },
  delete: async <T>(endpoint: string): Promise<T> => {
    try {
      const token = await getAccessToken()
      const response = await fetch(`${API_URL}/api${endpoint}`, {
        method: 'DELETE',
        headers: {
          'Content-Type': 'application/json',
          ...(token && { Authorization: `Bearer ${token}` }),
        },
        credentials: 'include',
      })
      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`)
      }
      const data = await response.json()
      return (data.data || data) as T
    } catch (error) {
      console.error('API Error:', error)
      throw error
    }
  },
  patch: async <T>(endpoint: string, body?: any): Promise<T> => {
    try {
      const token = await getAccessToken()
      const response = await fetch(`${API_URL}/api${endpoint}`, {
        method: 'PATCH',
        headers: {
          'Content-Type': 'application/json',
          ...(token && { Authorization: `Bearer ${token}` }),
        },
        body: JSON.stringify(body),
        credentials: 'include',
      })
      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`)
      }
      const data = await response.json()
      return (data.data || data) as T
    } catch (error) {
      console.error('API Error:', error)
      throw error
    }
  },
}
