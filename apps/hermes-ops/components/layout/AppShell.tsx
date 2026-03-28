import SideNav from './SideNav'
import TopBar from './TopBar'

export default function AppShell({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex h-screen overflow-hidden">
      <SideNav />
      <div className="flex flex-col flex-1 overflow-hidden">
        {/* Top 1px accent line — primary at 30% opacity */}
        <div className="h-px w-full bg-[#a4c9ff]/30 shrink-0" />
        <TopBar />
        <main className="flex-1 overflow-y-auto p-6 bg-[#0b0e14]">{children}</main>
      </div>
    </div>
  )
}
