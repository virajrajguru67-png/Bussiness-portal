"use client"

import { useState, useEffect } from "react"
import { api } from "@/lib/api"
import { Plus, CheckCircle, Circle, FileText } from "lucide-react"
import { Button } from "@/components/ui/button"
import Link from "next/link"

interface Workflow {
  id: string
  name: string
  description?: string
  tasks: Task[]
  employees: any[]
}

interface Task {
  id: string
  title: string
  description?: string
  order: number
  required: boolean
}

export default function OnboardingPage() {
  const [workflows, setWorkflows] = useState<Workflow[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    loadWorkflows()
  }, [])

  const loadWorkflows = async () => {
    try {
      const data = await api.get<Workflow[]>("/onboarding/workflows")
      setWorkflows(data)
    } catch (error) {
      console.error("Failed to load workflows:", error)
    } finally {
      setLoading(false)
    }
  }

  if (loading) {
    return <div className="text-center py-12">Loading...</div>
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold text-slate-900 dark:text-white">
            Employee Onboarding
          </h1>
          <p className="text-slate-600 dark:text-slate-400 mt-2">
            Manage onboarding workflows and track employee progress
          </p>
        </div>
        <Button asChild>
          <Link href="/onboarding/new">
            <Plus className="w-4 h-4 mr-2" />
            Create Workflow
          </Link>
        </Button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6">
        {workflows.map((workflow) => (
          <div
            key={workflow.id}
            className="bg-white dark:bg-slate-800 rounded-lg shadow p-6 border border-slate-200 dark:border-slate-700"
          >
            <h3 className="text-lg font-semibold text-slate-900 dark:text-white mb-2">
              {workflow.name}
            </h3>
            {workflow.description && (
              <p className="text-sm text-slate-600 dark:text-slate-400 mb-4">
                {workflow.description}
              </p>
            )}
            <div className="space-y-2 mb-4">
              <div className="flex items-center justify-between text-sm">
                <span className="text-slate-600 dark:text-slate-400">Tasks</span>
                <span className="font-medium text-slate-900 dark:text-white">
                  {workflow.tasks.length}
                </span>
              </div>
              <div className="flex items-center justify-between text-sm">
                <span className="text-slate-600 dark:text-slate-400">Employees</span>
                <span className="font-medium text-slate-900 dark:text-white">
                  {workflow.employees.length}
                </span>
              </div>
            </div>
            <Link
              href={`/onboarding/${workflow.id}`}
              className="text-blue-600 hover:text-blue-700 dark:text-blue-400 font-medium text-sm"
            >
              View Details →
            </Link>
          </div>
        ))}
      </div>

      {workflows.length === 0 && (
        <div className="text-center py-12 bg-white dark:bg-slate-800 rounded-lg border border-slate-200 dark:border-slate-700">
          <FileText className="w-12 h-12 text-slate-400 mx-auto mb-4" />
          <p className="text-slate-600 dark:text-slate-400 mb-4">
            No onboarding workflows yet
          </p>
          <Button asChild>
            <Link href="/onboarding/new">
              <Plus className="w-4 h-4 mr-2" />
              Create Your First Workflow
            </Link>
          </Button>
        </div>
      )}
    </div>
  )
}




