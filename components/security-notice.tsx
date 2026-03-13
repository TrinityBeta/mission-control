'use client'

import { useState } from 'react'
import { AlertTriangle, X, Shield, Lock } from "lucide-react"
import { Button } from "@/components/ui/button"

export default function SecurityNotice() {
  const [dismissed, setDismissed] = useState(false)

  if (dismissed) return null

  return (
    <div className="fixed bottom-4 right-4 z-50 max-w-md">
      <div className="border border-[#ff6600] bg-black/95 p-4 shadow-lg">
        <div className="flex items-start gap-3">
          <div className="flex h-10 w-10 items-center justify-center border border-[#ff6600] bg-[#ff6600]/10 flex-shrink-0">
            <AlertTriangle className="h-5 w-5 text-[#ff6600]" />
          </div>
          <div className="flex-1">
            <div className="flex items-center gap-2 mb-2">
              <Shield className="h-4 w-4 text-[#ff6600]" />
              <span className="text-[#ff6600] font-bold text-sm tracking-wider">SECURITY NOTICE</span>
            </div>
            <p className="text-xs text-[#ff9900] mb-3 leading-relaxed">
              {'>'} Mission Control is running on localhost without authentication.
              {'>'} Anyone on your network can access this interface.
              {'>'} Do not expose to the internet without proper security.
            </p>
            <div className="flex items-center gap-2 text-xs text-[#008f11]">
              <Lock className="h-3 w-3" />
              <span>Local access only • No encryption</span>
            </div>
          </div>
          <Button
            variant="ghost"
            size="sm"
            onClick={() => setDismissed(true)}
            className="text-[#ff6600] hover:text-[#ff9900] hover:bg-[#ff6600]/10 p-1 h-auto"
          >
            <X className="h-4 w-4" />
          </Button>
        </div>
      </div>
    </div>
  )
}
