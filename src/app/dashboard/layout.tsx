import { Suspense } from 'react'
import { redirect } from 'next/navigation'
import { auth } from '@/lib/auth'
import { DashboardSidebar } from '@/components/DashboardSidebar'
import { DashboardPortalSkeleton } from '@/components/Skeletons'

async function DashboardGuard({ children }: { children: React.ReactNode }) {
  const session = await auth()

  if (!session || !session.user || (session.user.role !== 'ADMIN' && session.user.role !== 'SENSEI')) {
    redirect('/profile')
  }

  return (
    <DashboardSidebar role={session.user.role} userName={session.user.name ?? session.user.email}>
      {children}
    </DashboardSidebar>
  )
}

export default function DashboardLayout({ children }: { children: React.ReactNode }) {
  return (
    <Suspense fallback={<DashboardPortalSkeleton />}>
      <DashboardGuard>{children}</DashboardGuard>
    </Suspense>
  )
}
