"use client"

import { useState, useEffect } from "react"
import { api } from "@/lib/api"
import { Shield } from "lucide-react"

export default function CompliancePage() {
  const [requirements, setRequirements] = useState<any[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    loadRequirements()
  }, [])

  const loadRequirements = async () => {
    try {
      const data = await api.get<any[]>("/compliance/requirements")
      setRequirements(data)
    } catch (error) {
      console.error("Failed to load requirements:", error)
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
          Compliance
        </h1>
        <p className="text-slate-600 dark:text-slate-400 mt-2">
          Track compliance requirements and audits
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6">
        {requirements.map((req) => (
          <div
            key={req.id}
            className="bg-white dark:bg-slate-800 rounded-lg shadow p-6 border border-slate-200 dark:border-slate-700"
          >
            <h3 className="text-lg font-semibold text-slate-900 dark:text-white mb-2">
              {req.title}
            </h3>
            <p className="text-sm text-slate-600 dark:text-slate-400 mb-4">
              {req.category}
            </p>
            <span className="px-2 py-1 text-xs font-medium rounded-full bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200">
              {req.status}
            </span>
          </div>
        ))}
      </div>
    </div>
  )
}




