import React from 'react';
import { LayoutDashboard, Box, Settings, LogOut, Package } from 'lucide-react';

const Sidebar: React.FC = () => {
  return (
    <aside className="w-64 bg-slate-900 text-white flex flex-col h-full flex-shrink-0 transition-all duration-300">
      <div className="p-6 flex items-center space-x-3 border-b border-slate-700">
        <Package className="w-8 h-8 text-blue-400" />
        <span className="font-bold text-xl tracking-tight">智柜管理系统</span>
      </div>

      <nav className="flex-1 py-6 px-3 space-y-2 overflow-y-auto">
        <div className="text-xs font-semibold text-slate-400 uppercase tracking-wider mb-2 px-3">
          主菜单
        </div>
        
        <NavItem icon={<LayoutDashboard size={20} />} label="仪表盘" />
        <NavItem icon={<Box size={20} />} label="自助柜管理" active />
        <NavItem icon={<Settings size={20} />} label="系统设置" />
      </nav>

      <div className="p-4 border-t border-slate-700">
        <button className="flex items-center space-x-3 text-slate-300 hover:text-white transition-colors w-full px-3 py-2 rounded-lg hover:bg-slate-800">
          <LogOut size={20} />
          <span>退出登录</span>
        </button>
      </div>
    </aside>
  );
};

interface NavItemProps {
  icon: React.ReactNode;
  label: string;
  active?: boolean;
}

const NavItem: React.FC<NavItemProps> = ({ icon, label, active }) => {
  return (
    <button
      className={`w-full flex items-center space-x-3 px-3 py-3 rounded-lg transition-all duration-200 ${
        active
          ? 'bg-blue-600 text-white shadow-lg shadow-blue-900/50'
          : 'text-slate-400 hover:bg-slate-800 hover:text-white'
      }`}
    >
      {icon}
      <span className="font-medium">{label}</span>
    </button>
  );
};

export default Sidebar;