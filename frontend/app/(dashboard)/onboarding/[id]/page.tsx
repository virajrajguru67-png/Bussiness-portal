"use client"

import { useState, useEffect } from "react"
import { useParams } from "next/navigation"
import { api } from "@/lib/api"
import { CheckCircle, Circle, Upload } from "lucide-react"
import { Button } from "@/components/ui/button"

export default function WorkflowDetailPage() {
  const params = useParams()
  const [workflow, setWorkflow] = useState<any>(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    if (params.id) {
      loadWorkflow(params.id as string)
    }
  }, [params.id])

  const loadWorkflow = async (id: string) => {
    try {
      const data = await api.get(`/onboarding/workflows/${id}`)
      setWorkflow(data)
    } catch (error) {
      console.error("Failed to load workflow:", error)
    } finally {
      setLoading(false)
    }
  }

  if (loading) {
    return <div className="text-center py-12">Loading...</div>
  }

  if (!workflow) {
    return <div className="text-center py-12">Workflow not found</div>
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-slate-900 dark:text-white">
          {workflow.name}
        </h1>
        {workflow.description && (
          <p className="text-slate-600 dark:text-slate-400 mt-2">
            {workflow.description}
          </p>
        )}
      </div>

      <div className="bg-white dark:bg-slate-800 rounded-lg shadow p-6 border border-slate-200 dark:border-slate-700">
        <h2 className="text-xl font-semibold text-slate-900 dark:text-white mb-4">
          Tasks
        </h2>
        <div className="space-y-3">
          {workflow.tasks.map((task: any) => (
            <div
              key={task.id}
              className="flex items-start space-x-3 p-3 rounded-lg hover:bg-slate-50 dark:hover:bg-slate-700"
            >
              <div className="mt-1">
                {task.completed ? (
                  <CheckCircle className="w-5 h-5 text-green-500" />
                ) : (
                  <Circle className="w-5 h-5 text-slate-400" />
                )}
              </div>
              <div className="flex-1">
                <h3 className="font-medium text-slate-900 dark:text-white">
                  {task.title}
                </h3>
                {task.description && (
                  <p className="text-sm text-slate-600 dark:text-slate-400 mt-1">
                    {task.description}
                  </p>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}




