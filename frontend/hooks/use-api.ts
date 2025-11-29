"use client"

import { useSession } from "next-auth/react"

const API_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:4000'

export function useApi() {
  const { data: session } = useSession()
  const token = (session as any)?.accessToken

  const apiRequest = async <T>(
    endpoint: string,
    options: RequestInit = {}
  ): Promise<T> => {
    // Don't set Content-Type for FormData
    const isFormData = options.body instanceof FormData
    const headers: HeadersInit = {
      ...(token && { Authorization: `Bearer ${token}` }),
      ...(!isFormData && { 'Content-Type': 'application/json' }),
      ...options.headers,
    }

    const response = await fetch(`${API_URL}/api${endpoint}`, {
      ...options,
      headers,
    })

    if (!response.ok) {
      const error = await response.json().catch(() => ({ message: 'An error occurred' }))
      throw new Error(error.message || `HTTP error! status: ${response.status}`)
    }

    const data = await response.json()
    return data.data || data
  }

  return {
    get: <T>(endpoint: string) => apiRequest<T>(endpoint, { method: 'GET' }),
    post: <T>(endpoint: string, body?: any) =>
      apiRequest<T>(endpoint, {
        method: 'POST',
        body: JSON.stringify(body),
      }),
    put: <T>(endpoint: string, body?: any) =>
      apiRequest<T>(endpoint, {
        method: 'PUT',
        body: JSON.stringify(body),
      }),
    delete: <T>(endpoint: string) => apiRequest<T>(endpoint, { method: 'DELETE' }),
    patch: <T>(endpoint: string, body?: any) =>
      apiRequest<T>(endpoint, {
        method: 'PATCH',
        body: JSON.stringify(body),
      }),
  }
}




