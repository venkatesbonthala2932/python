import { Sidebar } from './components/Sidebar'
import { Topbar } from './components/Topbar'
import { DashboardContent } from './components/DashboardContent'

function App() {
  return (
    <>
      <Sidebar />
      <div className="flex-1 md:ml-64 flex flex-col min-h-screen relative w-full">
        <Topbar />
        <DashboardContent />
      </div>
    </>
  )
}

export default App
