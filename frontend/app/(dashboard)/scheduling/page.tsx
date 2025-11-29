"use client"

import { useState, useEffect } from "react"
import { api } from "@/lib/api"
import { Calendar } from "lucide-react"

export default function SchedulingPage() {
  const [schedules, setSchedules] = useState<any[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    loadSchedules()
  }, [])

  const loadSchedules = async () => {
    try {
      const data = await api.get<any[]>("/scheduling/schedules")
      setSchedules(data)
    } catch (error) {
      console.error("Failed to load schedules:", error)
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
          Employee Scheduling
        </h1>
        <p className="text-slate-600 dark:text-slate-400 mt-2">
          Manage shifts and schedules
        </p>
      </div>

      <div className="bg-white dark:bg-slate-800 rounded-lg shadow p-6 border border-slate-200 dark:border-slate-700">
        <div className="flex items-center space-x-2 mb-4">
          <Calendar className="w-5 h-5 text-slate-600 dark:text-slate-400" />
          <h2 className="text-xl font-semibold text-slate-900 dark:text-white">
            Schedules
          </h2>
        </div>
        <div className="space-y-2">
          {schedules.map((schedule) => (
            <div
              key={schedule.id}
              className="p-4 rounded-lg border border-slate-200 dark:border-slate-700"
            >
              <h3 className="font-medium text-slate-900 dark:text-white">
                {schedule.name}
              </h3>
              <p className="text-sm text-slate-600 dark:text-slate-400">
                {schedule.shifts?.length || 0} shifts
              </p>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}




