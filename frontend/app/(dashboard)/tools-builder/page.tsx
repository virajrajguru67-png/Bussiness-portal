"use client"

import { useState, useEffect } from "react"
import { useApi } from "@/hooks/use-api"
import { Workflow } from "lucide-react"

export default function ToolsBuilderPage() {
  const [forms, setForms] = useState<any[]>([])
  const [loading, setLoading] = useState(true)
  const api = useApi()

  useEffect(() => {
    loadForms()
  }, [])

  const loadForms = async () => {
    try {
      const data = await api.get<any[]>("/tools-builder/forms")
      setForms(data)
    } catch (error) {
      console.error("Failed to load forms:", error)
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
          Tools Builder
        </h1>
        <p className="text-slate-600 dark:text-slate-400 mt-2">
          Build custom forms and workflows
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6">
        {forms.map((form) => (
          <div
            key={form.id}
            className="bg-white dark:bg-slate-800 rounded-lg shadow p-6 border border-slate-200 dark:border-slate-700"
          >
            <h3 className="text-lg font-semibold text-slate-900 dark:text-white mb-2">
              {form.name}
            </h3>
            <p className="text-sm text-slate-600 dark:text-slate-400 mb-4">
              {form.description || "No description"}
            </p>
            <div className="flex items-center justify-between text-sm">
              <span className="text-slate-600 dark:text-slate-400">Submissions</span>
              <span className="font-medium text-slate-900 dark:text-white">
                {form.submissions?.length || 0}
              </span>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}




