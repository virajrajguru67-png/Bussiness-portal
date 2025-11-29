"use client"

import { useState, useEffect } from "react"
import { api } from "@/lib/api"
import { UserCircle } from "lucide-react"

export default function ClientPortalPage() {
  const [clients, setClients] = useState<any[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    loadClients()
  }, [])

  const loadClients = async () => {
    try {
      const data = await api.get<any[]>("/client-portal/clients")
      setClients(data)
    } catch (error) {
      console.error("Failed to load clients:", error)
    } finally {
      setLoading(false)
    }
  }

  if (loading) {
    return <div className="text-center py-12">Loading...</div>
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-slate-900 dark:text-white">
          Client Portal
        </h1>
        <p className="text-slate-600 dark:text-slate-400 mt-2">
          Manage client accounts and services
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6">
        {clients.map((client) => (
          <div
            key={client.id}
            className="bg-white dark:bg-slate-800 rounded-lg shadow p-6 border border-slate-200 dark:border-slate-700"
          >
            <h3 className="text-lg font-semibold text-slate-900 dark:text-white mb-2">
              {client.name}
            </h3>
            <p className="text-sm text-slate-600 dark:text-slate-400 mb-4">
              {client.email}
            </p>
            <span className="px-2 py-1 text-xs font-medium rounded-full bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200">
              {client.status}
            </span>
          </div>
        ))}
      </div>
    </div>
  )
}




