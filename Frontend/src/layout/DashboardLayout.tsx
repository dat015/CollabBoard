import { Outlet } from 'react-router-dom';
import { useAuthStore } from '@/stores/useAuthStore';
import { LogOut, LayoutGrid } from 'lucide-react';

const DashboardLayout = () => {
  const { user, logout } = useAuthStore();

  return (
    <div className="min-h-screen bg-gray-950 text-gray-100 font-sans selection:bg-[#C7D306] selection:text-black">
      
      <nav className="h-16 bg-gray-900/80 backdrop-blur-md border-b border-gray-800 px-6 flex items-center justify-between sticky top-0 z-50">
        
        <div className="flex items-center gap-3 group cursor-pointer">
          <div className="p-1.5 rounded-lg bg-[#C7D306]/10 group-hover:bg-[#C7D306]/20 transition-colors">
            <LayoutGrid className="text-[#C7D306] w-6 h-6" />
          </div>
          <span className="text-xl font-bold text-white tracking-tight group-hover:text-[#C7D306] transition-colors">
            CollabBoard
          </span>
        </div>

        <div className="flex items-center gap-4">
          <div className="text-sm font-medium text-gray-400 flex items-center gap-1">
            <span>Xin chào,</span>
            <span className="text-[#C7D306] font-bold max-w-[150px] truncate">
              {user?.displayName || "User"}
            </span>
          </div>

          <div className="h-6 w-px bg-gray-800 mx-2"></div>

          <button 
            onClick={logout}
            className="p-2 rounded-full text-gray-400 hover:bg-gray-800 hover:text-red-400 transition-all duration-200"
            title="Đăng xuất"
          >
            <LogOut size={20} />
          </button>
        </div>
      </nav>

      <main className="max-w-7xl mx-auto py-8 px-6">
        <Outlet />
      </main>
    </div>
  );
};

export default DashboardLayout;