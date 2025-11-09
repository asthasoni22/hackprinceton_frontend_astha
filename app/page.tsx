"use client"

import { useState } from "react"
import { ParentDashboard } from "@/components/parent-dashboard"
import { ChildDashboard } from "@/components/child-dashboard"
import { ConnectModal } from "@/components/connect-modal"
import { BottomNav } from "@/components/bottom-nav"
import { ProfileDropdown } from "@/components/profile-dropdown"

export default function Page() {
  const [userMode, setUserMode] = useState<"parent" | "child">("parent")
  const [showConnectModal, setShowConnectModal] = useState(false)
  const [activeTab, setActiveTab] = useState<"home" | "timeline" | "guide" | "family">("home")

  return (
    <div className="min-h-screen bg-background flex flex-col pb-24">
      <div className="flex-1 overflow-y-auto">
        {userMode === "parent" ? <ParentDashboard active={activeTab} /> : <ChildDashboard active={activeTab} />}
      </div>

      <BottomNav activeTab={activeTab} onTabChange={setActiveTab} onConnectClick={() => setShowConnectModal(true)} />

      {showConnectModal && <ConnectModal userMode={userMode} onClose={() => setShowConnectModal(false)} />}

      {/* Profile Dropdown */}
      <div className="fixed top-4 right-4 z-50">
        <ProfileDropdown userMode={userMode} onModeChange={setUserMode} />
      </div>
    </div>
  )
}
