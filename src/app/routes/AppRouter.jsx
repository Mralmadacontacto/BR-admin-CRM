import {BrowserRouter, Routes, Route} from 'react-router-dom'
import DashboardLayout from '../../pages/DashboardLayout'
import DashboardView from '../../features/dashboard/DashboardView'

export default function AppRouter() {
  return (
   <BrowserRouter>
    <Routes>
      <Route path="/" element={<DashboardLayout />}>
       <Route index element={<DashboardView />} />
       <Route path="/dashboard" element={<DashboardView />} />
      </Route>
     
      
    </Routes>
   </BrowserRouter>
  )
}
