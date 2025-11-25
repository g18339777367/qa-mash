import React, { useState } from 'react';
import Sidebar from './components/Sidebar';
import CabinetDetail from './views/CabinetDetail';
import { Cabinet, CabinetStatus, ViewState, DoorSize, DoorStatus } from './types';
import { MapPin, Plus, Search, Trash2, HardDrive } from 'lucide-react';

// Initial Mock Data
const INITIAL_CABINETS: Cabinet[] = [
  {
    id: '1',
    code: 'SH-001',
    location: '上海市浦东新区张江高科园区 A栋大厅',
    status: CabinetStatus.ONLINE,
    doors: [
      { id: 'd1', code: 'A1', size: DoorSize.LARGE, status: DoorStatus.OCCUPIED },
      { id: 'd2', code: 'A2', size: DoorSize.MEDIUM, status: DoorStatus.AVAILABLE },
    ],
    products: [
      { id: 'p1', name: '可口可乐 330ml', price: 3.5, isOnShelf: true, discountAmount: 0 },
      { id: 'p2', name: '百事薯片', price: 7.0, isOnShelf: true, discountAmount: 1.5 },
    ]
  },
  {
    id: '2',
    code: 'BJ-102',
    location: '北京市朝阳区国贸中心 B1层',
    status: CabinetStatus.MAINTENANCE,
    doors: [],
    products: []
  }
];

const App: React.FC = () => {
  const [cabinets, setCabinets] = useState<Cabinet[]>(INITIAL_CABINETS);
  const [viewState, setViewState] = useState<ViewState>('LIST');
  const [selectedCabinetId, setSelectedCabinetId] = useState<string | null>(null);

  // Filter State
  const [searchTerm, setSearchTerm] = useState('');

  // Add Cabinet State
  const [isAdding, setIsAdding] = useState(false);
  const [newCabCode, setNewCabCode] = useState('');
  const [newCabLocation, setNewCabLocation] = useState('');
  const [newCabStatus, setNewCabStatus] = useState<CabinetStatus>(CabinetStatus.ONLINE);

  // --- Actions ---

  const handleSelectCabinet = (id: string) => {
    setSelectedCabinetId(id);
    setViewState('DETAIL');
  };

  const handleBackToList = () => {
    setSelectedCabinetId(null);
    setViewState('LIST');
  };

  const handleAddCabinet = () => {
    if (!newCabCode || !newCabLocation) return;
    const newCabinet: Cabinet = {
      id: Date.now().toString(),
      code: newCabCode,
      location: newCabLocation,
      status: newCabStatus,
      doors: [],
      products: []
    };
    setCabinets([...cabinets, newCabinet]);
    setIsAdding(false);
    setNewCabCode('');
    setNewCabLocation('');
  };

  const handleDeleteCabinet = (e: React.MouseEvent, id: string) => {
    e.stopPropagation(); // Prevent triggering row click
    if (window.confirm('确定要删除该柜子吗？此操作无法撤销。')) {
      setCabinets(cabinets.filter(c => c.id !== id));
      if (selectedCabinetId === id) {
        handleBackToList();
      }
    }
  };

  const handleUpdateCabinet = (updatedCabinet: Cabinet) => {
    setCabinets(cabinets.map(c => c.id === updatedCabinet.id ? updatedCabinet : c));
  };

  // --- Derived Data ---
  
  const selectedCabinet = cabinets.find(c => c.id === selectedCabinetId);
  const filteredCabinets = cabinets.filter(c => 
    c.code.toLowerCase().includes(searchTerm.toLowerCase()) || 
    c.location.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="flex h-screen bg-slate-100 font-sans">
      <Sidebar />

      <main className="flex-1 flex flex-col overflow-hidden relative">
        {/* Render List View */}
        {viewState === 'LIST' && (
          <div className="flex flex-col h-full">
            {/* Toolbar */}
            <div className="bg-white border-b border-slate-200 px-8 py-5 flex flex-col md:flex-row md:items-center justify-between gap-4 shadow-sm z-10">
              <div>
                <h1 className="text-2xl font-bold text-slate-800 tracking-tight">自助柜列表</h1>
                <p className="text-slate-500 text-sm mt-1">管理所有终端设备的分布与状态</p>
              </div>
              <div className="flex items-center space-x-3">
                <div className="relative">
                  <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-slate-400" size={18} />
                  <input
                    type="text"
                    placeholder="搜索编号或地点..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="pl-10 pr-4 py-2 border border-slate-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent w-64"
                  />
                </div>
                <button
                  onClick={() => setIsAdding(!isAdding)}
                  className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg text-sm font-medium flex items-center transition-colors shadow-sm"
                >
                  <Plus size={18} className="mr-2" />
                  新建柜机
                </button>
              </div>
            </div>

            {/* Quick Add Form Area */}
            {isAdding && (
              <div className="bg-blue-50 border-b border-blue-100 px-8 py-4 animate-in slide-in-from-top-4 duration-200">
                 <div className="flex flex-col md:flex-row gap-4 items-end max-w-5xl">
                    <div className="flex-1 w-full">
                       <label className="block text-xs font-semibold text-blue-800 mb-1">设备编号</label>
                       <input 
                          type="text" 
                          placeholder="例如: SH-005"
                          className="w-full px-3 py-2 rounded border border-blue-200 focus:outline-none focus:border-blue-500 text-sm"
                          value={newCabCode}
                          onChange={e => setNewCabCode(e.target.value)}
                       />
                    </div>
                    <div className="flex-[2] w-full">
                       <label className="block text-xs font-semibold text-blue-800 mb-1">部署地点</label>
                       <input 
                          type="text" 
                          placeholder="例如: 某某商场 1F"
                          className="w-full px-3 py-2 rounded border border-blue-200 focus:outline-none focus:border-blue-500 text-sm"
                          value={newCabLocation}
                          onChange={e => setNewCabLocation(e.target.value)}
                       />
                    </div>
                    <div className="w-40">
                       <label className="block text-xs font-semibold text-blue-800 mb-1">初始状态</label>
                       <select 
                          className="w-full px-3 py-2 rounded border border-blue-200 focus:outline-none focus:border-blue-500 text-sm"
                          value={newCabStatus}
                          onChange={e => setNewCabStatus(e.target.value as CabinetStatus)}
                       >
                         {Object.values(CabinetStatus).map(s => <option key={s} value={s}>{s}</option>)}
                       </select>
                    </div>
                    <div className="flex space-x-2">
                      <button onClick={handleAddCabinet} className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded text-sm">保存</button>
                      <button onClick={() => setIsAdding(false)} className="bg-white border border-blue-200 text-blue-600 hover:bg-blue-50 px-4 py-2 rounded text-sm">取消</button>
                    </div>
                 </div>
              </div>
            )}

            {/* Content List */}
            <div className="flex-1 overflow-y-auto p-8">
              <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
                {filteredCabinets.map((cabinet) => (
                  <div 
                    key={cabinet.id}
                    onClick={() => handleSelectCabinet(cabinet.id)}
                    className="bg-white rounded-xl border border-slate-200 p-6 cursor-pointer hover:shadow-lg hover:border-blue-300 transition-all duration-200 group relative"
                  >
                    <div className="flex justify-between items-start mb-4">
                      <div className="flex items-center space-x-3">
                        <div className={`p-2.5 rounded-lg ${cabinet.status === CabinetStatus.ONLINE ? 'bg-blue-50 text-blue-600' : 'bg-slate-100 text-slate-500'}`}>
                          <HardDrive size={24} />
                        </div>
                        <div>
                          <h3 className="font-bold text-lg text-slate-800">{cabinet.code}</h3>
                          <span className={`inline-block px-2 py-0.5 rounded text-[10px] font-bold tracking-wide uppercase ${
                            cabinet.status === CabinetStatus.ONLINE ? 'bg-green-100 text-green-700' : 
                            cabinet.status === CabinetStatus.MAINTENANCE ? 'bg-amber-100 text-amber-700' : 'bg-red-100 text-red-700'
                          }`}>
                            {cabinet.status}
                          </span>
                        </div>
                      </div>
                      <button 
                        onClick={(e) => handleDeleteCabinet(e, cabinet.id)}
                        className="text-slate-300 hover:text-red-500 hover:bg-red-50 p-2 rounded-full transition-colors opacity-0 group-hover:opacity-100"
                        title="删除柜机"
                      >
                        <Trash2 size={18} />
                      </button>
                    </div>

                    <div className="flex items-start space-x-2 text-slate-500 text-sm mb-4 min-h-[40px]">
                      <MapPin size={16} className="mt-0.5 flex-shrink-0" />
                      <span className="line-clamp-2">{cabinet.location}</span>
                    </div>

                    <div className="border-t border-slate-100 pt-4 flex justify-between text-xs text-slate-400 font-medium">
                       <div>柜门: <span className="text-slate-700">{cabinet.doors.length}</span></div>
                       <div>商品: <span className="text-slate-700">{cabinet.products.length}</span></div>
                       <div>ID: {cabinet.id}</div>
                    </div>
                  </div>
                ))}
                
                {filteredCabinets.length === 0 && (
                   <div className="col-span-full flex flex-col items-center justify-center py-20 text-slate-400 border-2 border-dashed border-slate-200 rounded-xl">
                      <HardDrive size={48} className="mb-4 opacity-50" />
                      <p>未找到相关设备</p>
                      <button onClick={() => setIsAdding(true)} className="mt-4 text-blue-600 hover:underline text-sm">点击新建</button>
                   </div>
                )}
              </div>
            </div>
          </div>
        )}

        {/* Render Detail View */}
        {viewState === 'DETAIL' && selectedCabinet && (
          <CabinetDetail 
            cabinet={selectedCabinet} 
            onBack={handleBackToList}
            onUpdate={handleUpdateCabinet}
          />
        )}
      </main>
    </div>
  );
};

export default App;