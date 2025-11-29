"use client"

import { useState, useEffect } from "react"
import { api } from "@/lib/api"
import { Plus, Building2 } from "lucide-react"
import { Button } from "@/components/ui/button"
import Link from "next/link"

export default function VendorsPage() {
  const [vendors, setVendors] = useState<any[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    loadVendors()
  }, [])

  const loadVendors = async () => {
    try {
      const data = await api.get<any[]>("/vendors")
      setVendors(data)
    } catch (error) {
      console.error("Failed to load vendors:", error)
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
            Vendors
          </h1>
          <p className="text-slate-600 dark:text-slate-400 mt-2">
            Manage vendor relationships and contracts
          </p>
        </div>
        <Button asChild>
          <Link href="/vendors/new">
            <Plus className="w-4 h-4 mr-2" />
            Add Vendor
          </Link>
        </Button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6">
        {vendors.map((vendor) => (
          <div
            key={vendor.id}
            className="bg-white dark:bg-slate-800 rounded-lg shadow p-6 border border-slate-200 dark:border-slate-700"
          >
            <h3 className="text-lg font-semibold text-slate-900 dark:text-white mb-2">
              {vendor.name}
            </h3>
            <p className="text-sm text-slate-600 dark:text-slate-400 mb-4">
              {vendor.email || "No email"}
            </p>
            <Link
              href={`/vendors/${vendor.id}`}
              className="text-blue-600 hover:text-blue-700 dark:text-blue-400 font-medium text-sm"
            >
              View Details →
            </Link>
          </div>
        ))}
      </div>

      {vendors.length === 0 && (
        <div className="text-center py-12 bg-white dark:bg-slate-800 rounded-lg border border-slate-200 dark:border-slate-700">
          <Building2 className="w-12 h-12 text-slate-400 mx-auto mb-4" />
          <p className="text-slate-600 dark:text-slate-400 mb-4">
            No vendors yet
          </p>
          <Button asChild>
            <Link href="/vendors/new">
              <Plus className="w-4 h-4 mr-2" />
              Add Your First Vendor
            </Link>
          </Button>
        </div>
      )}
    </div>
  )
}




