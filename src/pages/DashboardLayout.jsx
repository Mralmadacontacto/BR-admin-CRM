import { Outlet } from "react-router-dom"
import Header from "../shared/components/Header"
import Sidebar from "../shared/components/Sidebar"

export default function DashboardLayout() {
  return (
    <div className="grid grid-cols-[200px_minmax(0,1fr)] grid-rows-[80px_minmax(0,1fr)] min-h-screen overflow-hidden p-4 gap-4">
      <aside className="sidebar border row-span-2">
        <Sidebar></Sidebar>
      </aside>
    
      <header className="header border">
        <Header></Header>
      </header> 

      <main className="main min-h-0 overflow-auto border">
        <Outlet></Outlet>
      </main>
    </div>
  )
}
