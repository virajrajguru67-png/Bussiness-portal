"use client"

import { useSession } from "next-auth/react"
import { User, Mail, Shield, Calendar, Edit, Camera, Save, X } from "lucide-react"
import { useApi } from "@/hooks/use-api"
import { useState, useEffect, useRef } from "react"

export default function ProfilePage() {
  const { data: session, update } = useSession()
  const api = useApi()
  const [userData, setUserData] = useState<any>(null)
  const [loading, setLoading] = useState(true)
  const [isEditing, setIsEditing] = useState(false)
  const [isSaving, setIsSaving] = useState(false)
  const [editData, setEditData] = useState({ name: "", email: "" })
  const [uploadingPhoto, setUploadingPhoto] = useState(false)
  const fileInputRef = useRef<HTMLInputElement>(null)

  useEffect(() => {
    loadProfile()
  }, [])

  useEffect(() => {
    if (userData) {
      setEditData({
        name: userData.name || session?.user?.name || "",
        email: userData.email || session?.user?.email || "",
      })
    }
  }, [userData, session])

  const loadProfile = async () => {
    try {
      const data = await api.get("/auth/profile")
      setUserData(data)
    } catch (error) {
      console.error("Failed to load profile:", error)
      // Use session data as fallback
      if (session?.user) {
        setUserData({
          name: session.user.name,
          email: session.user.email,
          role: (session.user as any).role,
          id: (session.user as any).id,
        })
      }
    } finally {
      setLoading(false)
    }
  }

  const handleSave = async () => {
    setIsSaving(true)
    try {
      const updated = await api.put("/auth/profile", editData)
      setUserData(updated)
      setIsEditing(false)
      
      // Update session
      await update({
        ...session,
        user: {
          ...session?.user,
          name: editData.name,
          email: editData.email,
        },
      })
    } catch (error) {
      console.error("Failed to update profile:", error)
      alert("Failed to update profile. Please try again.")
    } finally {
      setIsSaving(false)
    }
  }

  const handleCancel = () => {
    setEditData({
      name: userData?.name || session?.user?.name || "",
      email: userData?.email || session?.user?.email || "",
    })
    setIsEditing(false)
  }

  const handlePhotoClick = () => {
    fileInputRef.current?.click()
  }

  const handlePhotoChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (!file) return

    if (file.size > 5 * 1024 * 1024) {
      alert("Image size must be less than 5MB")
      return
    }

    setUploadingPhoto(true)
    try {
      const formData = new FormData()
      formData.append("photo", file)

      const updated = await api.post("/auth/profile/photo", formData)
      setUserData(updated)
      
      // Update session
      await update({
        ...session,
        user: {
          ...session?.user,
          image: updated.avatar || updated.photo,
        },
      })
    } catch (error) {
      console.error("Failed to upload photo:", error)
      alert("Failed to upload photo. Please try again.")
    } finally {
      setUploadingPhoto(false)
      if (fileInputRef.current) {
        fileInputRef.current.value = ""
      }
    }
  }

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-[400px]">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto"></div>
          <p className="mt-4 text-slate-600 dark:text-slate-400">Loading profile...</p>
        </div>
      </div>
    )
  }

  const user = userData || session?.user
  const avatarUrl = user?.avatar || user?.photo || session?.user?.image

  return (
    <div className="space-y-4 md:space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl md:text-3xl font-bold text-slate-900 dark:text-white">
            Profile
          </h1>
          <p className="text-sm md:text-base text-slate-600 dark:text-slate-400 mt-1 md:mt-2">
            View and manage your profile information
          </p>
        </div>
        {!isEditing && (
          <button
            onClick={() => setIsEditing(true)}
            className="flex items-center space-x-2 px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-md transition-colors text-sm md:text-base"
          >
            <Edit className="w-4 h-4" />
            <span>Edit Profile</span>
          </button>
        )}
      </div>

      <div className="bg-white dark:bg-slate-800 rounded-lg shadow p-4 md:p-6 lg:p-8">
        <div className="flex flex-col md:flex-row items-start md:items-center space-y-4 md:space-y-0 md:space-x-6 pb-4 md:pb-6 border-b border-slate-200 dark:border-slate-700">
          <div className="relative group">
            <div className="w-16 h-16 md:w-20 md:h-20 bg-blue-600 rounded-full flex items-center justify-center overflow-hidden">
              {avatarUrl ? (
                <img
                  src={avatarUrl}
                  alt={user?.name || "User"}
                  className="w-full h-full object-cover"
                />
              ) : (
                <User className="w-8 h-8 md:w-10 md:h-10 text-white" />
              )}
            </div>
            {isEditing && (
              <button
                onClick={handlePhotoClick}
                disabled={uploadingPhoto}
                className="absolute bottom-0 right-0 p-2 bg-blue-600 hover:bg-blue-700 text-white rounded-full shadow-lg transition-colors disabled:opacity-50"
              >
                {uploadingPhoto ? (
                  <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white"></div>
                ) : (
                  <Camera className="w-4 h-4" />
                )}
              </button>
            )}
            <input
              ref={fileInputRef}
              type="file"
              accept="image/*"
              onChange={handlePhotoChange}
              className="hidden"
            />
          </div>
          <div className="flex-1 min-w-0">
            {isEditing ? (
              <div className="space-y-3 w-full">
                <div>
                  <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1">
                    Name
                  </label>
                  <input
                    type="text"
                    value={editData.name}
                    onChange={(e) => setEditData({ ...editData, name: e.target.value })}
                    className="w-full px-3 py-2 border border-slate-300 dark:border-slate-600 rounded-md bg-white dark:bg-slate-700 text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500"
                    placeholder="Your name"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1">
                    Email
                  </label>
                  <input
                    type="email"
                    value={editData.email}
                    onChange={(e) => setEditData({ ...editData, email: e.target.value })}
                    className="w-full px-3 py-2 border border-slate-300 dark:border-slate-600 rounded-md bg-white dark:bg-slate-700 text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500"
                    placeholder="your@email.com"
                  />
                </div>
                <div className="flex flex-col sm:flex-row gap-2">
                  <button
                    onClick={handleSave}
                    disabled={isSaving}
                    className="flex items-center justify-center space-x-2 px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-md transition-colors disabled:opacity-50 text-sm md:text-base"
                  >
                    {isSaving ? (
                      <>
                        <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white"></div>
                        <span>Saving...</span>
                      </>
                    ) : (
                      <>
                        <Save className="w-4 h-4" />
                        <span>Save Changes</span>
                      </>
                    )}
                  </button>
                  <button
                    onClick={handleCancel}
                    disabled={isSaving}
                    className="flex items-center justify-center space-x-2 px-4 py-2 bg-slate-200 hover:bg-slate-300 dark:bg-slate-700 dark:hover:bg-slate-600 text-slate-900 dark:text-white rounded-md transition-colors disabled:opacity-50 text-sm md:text-base"
                  >
                    <X className="w-4 h-4" />
                    <span>Cancel</span>
                  </button>
                </div>
              </div>
            ) : (
              <>
                <h2 className="text-xl md:text-2xl font-bold text-slate-900 dark:text-white">
                  {user?.name || "User"}
                </h2>
                <p className="text-sm md:text-base text-slate-600 dark:text-slate-400 mt-1">
                  {(user as any)?.role?.replace("_", " ") || "User"}
                </p>
              </>
            )}
          </div>
        </div>

        {!isEditing && (
          <div className="mt-4 md:mt-6 space-y-3 md:space-y-4">
            <div className="flex items-start space-x-3 md:space-x-4">
              <Mail className="w-5 h-5 text-slate-400 mt-0.5 flex-shrink-0" />
              <div className="min-w-0 flex-1">
                <p className="text-xs md:text-sm font-medium text-slate-500 dark:text-slate-400">
                  Email
                </p>
                <p className="text-sm md:text-base text-slate-900 dark:text-white mt-1 break-words">
                  {user?.email || "N/A"}
                </p>
              </div>
            </div>

            <div className="flex items-start space-x-3 md:space-x-4">
              <Shield className="w-5 h-5 text-slate-400 mt-0.5 flex-shrink-0" />
              <div className="min-w-0 flex-1">
                <p className="text-xs md:text-sm font-medium text-slate-500 dark:text-slate-400">
                  Role
                </p>
                <p className="text-sm md:text-base text-slate-900 dark:text-white mt-1">
                  {(user as any)?.role?.replace("_", " ") || "User"}
                </p>
              </div>
            </div>

            {(user as any)?.id && (
              <div className="flex items-start space-x-3 md:space-x-4">
                <Calendar className="w-5 h-5 text-slate-400 mt-0.5 flex-shrink-0" />
                <div className="min-w-0 flex-1">
                  <p className="text-xs md:text-sm font-medium text-slate-500 dark:text-slate-400">
                    User ID
                  </p>
                  <p className="text-xs md:text-sm text-slate-900 dark:text-white mt-1 font-mono break-all">
                    {(user as any).id}
                  </p>
                </div>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  )
}
