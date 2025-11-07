import React from 'react'
import UserData from './UserData'
import Particles from '@/components/FxCanvas2'

export default function AdminPage() {
  return (
    <div className="relative"> 
      <UserData />
            <div className="absolute inset-0 z-0 pointer-events-none opacity-15">
              <Particles />
            </div>
    </div>
  )
}
