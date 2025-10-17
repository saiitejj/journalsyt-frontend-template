import Sidebar from "./components/Sidebar";
import DashboardPage from "./pages/DashboardPage";

function App() {
  return (
    <main className="min-h-screen w-full bg-[#0e1323] text-white flex">
      <Sidebar />
      <div className="flex-1 p-8 overflow-y-auto">
        <DashboardPage />
      </div>
    </main>
  );
}

export default App;