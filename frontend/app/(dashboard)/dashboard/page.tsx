import { auth } from "@/lib/auth"
import { redirect } from "next/navigation"
import { LayoutDashboard, Users, FolderKanban, Headphones, BarChart3, Building2, Shield, Calendar, Package, UserCircle } from "lucide-react"

export default async function DashboardPage() {
  const session = await auth()

  if (!session) {
    redirect("/login")
  }

  const stats = [
    { name: "Active Projects", value: "12", icon: FolderKanban, color: "bg-blue-500" },
    { name: "Open Tickets", value: "8", icon: Headphones, color: "bg-orange-500" },
    { name: "Team Members", value: "24", icon: Users, color: "bg-green-500" },
    { name: "Vendors", value: "15", icon: Building2, color: "bg-purple-500" },
  ]

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-slate-900 dark:text-white">
          Dashboard
        </h1>
        <p className="text-slate-600 dark:text-slate-400 mt-2">
          Welcome back, {(session.user as any)?.name || "User"}!
        </p>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6">
        {stats.map((stat) => {
          const Icon = stat.icon
          return (
            <div
              key={stat.name}
              className="bg-white dark:bg-slate-800 rounded-lg shadow p-6 border border-slate-200 dark:border-slate-700"
            >
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-slate-600 dark:text-slate-400">
                    {stat.name}
                  </p>
                  <p className="text-2xl font-bold text-slate-900 dark:text-white mt-1">
                    {stat.value}
                  </p>
                </div>
                <div className={`${stat.color} p-3 rounded-lg`}>
                  <Icon className="w-6 h-6 text-white" />
                </div>
              </div>
            </div>
          )
        })}
      </div>

      {/* Quick Actions */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6">
        <div className="bg-white dark:bg-slate-800 rounded-lg shadow p-6 border border-slate-200 dark:border-slate-700">
          <h3 className="text-lg font-semibold text-slate-900 dark:text-white mb-4">
            Quick Actions
          </h3>
          <div className="space-y-2">
            <a
              href="/projects/new"
              className="block p-3 rounded-md hover:bg-slate-50 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-300"
            >
              Create New Project
            </a>
            <a
              href="/support/new"
              className="block p-3 rounded-md hover:bg-slate-50 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-300"
            >
              Create Support Ticket
            </a>
            <a
              href="/onboarding/new"
              className="block p-3 rounded-md hover:bg-slate-50 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-300"
            >
              Start Onboarding
            </a>
          </div>
        </div>

        <div className="bg-white dark:bg-slate-800 rounded-lg shadow p-6 border border-slate-200 dark:border-slate-700">
          <h3 className="text-lg font-semibold text-slate-900 dark:text-white mb-4">
            Recent Activity
          </h3>
          <div className="space-y-3 text-sm text-slate-600 dark:text-slate-400">
            <p>Project "Website Redesign" updated</p>
            <p>New ticket #1234 created</p>
            <p>Vendor contract renewed</p>
          </div>
        </div>

        <div className="bg-white dark:bg-slate-800 rounded-lg shadow p-6 border border-slate-200 dark:border-slate-700">
          <h3 className="text-lg font-semibold text-slate-900 dark:text-white mb-4">
            Upcoming Deadlines
          </h3>
          <div className="space-y-3 text-sm">
            <div className="flex justify-between">
              <span className="text-slate-600 dark:text-slate-400">Project Alpha</span>
              <span className="font-medium text-slate-900 dark:text-white">2 days</span>
            </div>
            <div className="flex justify-between">
              <span className="text-slate-600 dark:text-slate-400">Compliance Review</span>
              <span className="font-medium text-slate-900 dark:text-white">5 days</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}




