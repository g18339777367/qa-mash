import React, { useState } from 'react';
import { Cabinet, Door, Product, DoorSize, DoorStatus, TabState } from '../types';
import { ArrowLeft, Plus, Trash2, Grid, ShoppingCart, Save, Tag, Power, DollarSign } from 'lucide-react';

interface CabinetDetailProps {
  cabinet: Cabinet;
  onBack: () => void;
  onUpdate: (updatedCabinet: Cabinet) => void;
}

const CabinetDetail: React.FC<CabinetDetailProps> = ({ cabinet, onBack, onUpdate }) => {
  const [activeTab, setActiveTab] = useState<TabState>('DOORS');

  // Door Form State
  const [newDoorCode, setNewDoorCode] = useState('');
  const [newDoorSize, setNewDoorSize] = useState<DoorSize>(DoorSize.MEDIUM);

  // Product Form State
  const [newProdName, setNewProdName] = useState('');
  const [newProdPrice, setNewProdPrice] = useState('');
  const [newProdDiscount, setNewProdDiscount] = useState('0');

  // Handlers
  const handleAddDoor = () => {
    if (!newDoorCode) return;
    const newDoor: Door = {
      id: Date.now().toString(),
      code: newDoorCode,
      size: newDoorSize,
      status: DoorStatus.AVAILABLE
    };
    onUpdate({
      ...cabinet,
      doors: [...cabinet.doors, newDoor]
    });
    setNewDoorCode('');
  };

  const handleDeleteDoor = (doorId: string) => {
    onUpdate({
      ...cabinet,
      doors: cabinet.doors.filter(d => d.id !== doorId)
    });
  };

  const handleAddProduct = () => {
    if (!newProdName || !newProdPrice) return;
    const newProduct: Product = {
      id: Date.now().toString(),
      name: newProdName,
      price: parseFloat(newProdPrice),
      isOnShelf: true,
      discountAmount: parseFloat(newProdDiscount) || 0
    };
    onUpdate({
      ...cabinet,
      products: [...cabinet.products, newProduct]
    });
    setNewProdName('');
    setNewProdPrice('');
    setNewProdDiscount('0');
  };

  const handleDeleteProduct = (prodId: string) => {
    onUpdate({
      ...cabinet,
      products: cabinet.products.filter(p => p.id !== prodId)
    });
  };

  const toggleProductShelf = (prodId: string) => {
    const updatedProducts = cabinet.products.map(p => 
      p.id === prodId ? { ...p, isOnShelf: !p.isOnShelf } : p
    );
    onUpdate({ ...cabinet, products: updatedProducts });
  };

  return (
    <div className="flex flex-col h-full bg-slate-50">
      {/* Header */}
      <div className="bg-white border-b border-slate-200 px-6 py-4 flex items-center justify-between flex-shrink-0">
        <div className="flex items-center space-x-4">
          <button 
            onClick={onBack}
            className="p-2 rounded-full hover:bg-slate-100 text-slate-600 transition-colors"
          >
            <ArrowLeft size={20} />
          </button>
          <div>
            <h2 className="text-xl font-bold text-slate-800">{cabinet.code}</h2>
            <div className="flex items-center space-x-2 text-sm text-slate-500">
              <span>{cabinet.location}</span>
              <span className="w-1 h-1 bg-slate-300 rounded-full"></span>
              <span className={`px-2 py-0.5 rounded text-xs font-medium ${
                  cabinet.status === '正常运行' ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'
              }`}>
                {cabinet.status}
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Tabs */}
      <div className="px-6 pt-6 flex-shrink-0">
        <div className="flex space-x-1 bg-slate-200 p-1 rounded-lg w-fit">
          <button
            onClick={() => setActiveTab('DOORS')}
            className={`flex items-center space-x-2 px-4 py-2 rounded-md text-sm font-medium transition-all ${
              activeTab === 'DOORS' ? 'bg-white text-blue-600 shadow-sm' : 'text-slate-600 hover:text-slate-800'
            }`}
          >
            <Grid size={16} />
            <span>柜门管理</span>
          </button>
          <button
            onClick={() => setActiveTab('PRODUCTS')}
            className={`flex items-center space-x-2 px-4 py-2 rounded-md text-sm font-medium transition-all ${
              activeTab === 'PRODUCTS' ? 'bg-white text-blue-600 shadow-sm' : 'text-slate-600 hover:text-slate-800'
            }`}
          >
            <ShoppingCart size={16} />
            <span>商品管理</span>
          </button>
        </div>
      </div>

      {/* Content Area */}
      <div className="flex-1 overflow-y-auto p-6">
        
        {/* === DOORS TAB === */}
        {activeTab === 'DOORS' && (
          <div className="space-y-6">
            <div className="bg-white p-4 rounded-xl border border-slate-200 shadow-sm">
              <h3 className="text-sm font-bold text-slate-900 mb-4 flex items-center uppercase tracking-wide">
                <Plus size={16} className="mr-2 text-blue-500" /> 添加柜门
              </h3>
              <div className="flex flex-wrap gap-3 items-end">
                <div className="flex-1 min-w-[200px]">
                  <label className="block text-xs font-medium text-slate-500 mb-1">柜门编号</label>
                  <input 
                    type="text" 
                    value={newDoorCode}
                    onChange={(e) => setNewDoorCode(e.target.value)}
                    placeholder="例如: A-01" 
                    className="w-full px-3 py-2 bg-slate-50 border border-slate-300 rounded-lg text-sm focus:ring-2 focus:ring-blue-500 focus:outline-none"
                  />
                </div>
                <div className="w-40">
                  <label className="block text-xs font-medium text-slate-500 mb-1">规格</label>
                  <select 
                    value={newDoorSize}
                    onChange={(e) => setNewDoorSize(e.target.value as DoorSize)}
                    className="w-full px-3 py-2 bg-slate-50 border border-slate-300 rounded-lg text-sm focus:ring-2 focus:ring-blue-500 focus:outline-none"
                  >
                    {Object.values(DoorSize).map(size => (
                      <option key={size} value={size}>{size}</option>
                    ))}
                  </select>
                </div>
                <button 
                  onClick={handleAddDoor}
                  className="px-4 py-2 bg-blue-600 text-white rounded-lg text-sm font-medium hover:bg-blue-700 transition-colors flex items-center"
                >
                  <Save size={16} className="mr-2" /> 保存
                </button>
              </div>
            </div>

            <div className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden">
              <table className="w-full text-left text-sm">
                <thead className="bg-slate-50 text-slate-600 font-semibold border-b border-slate-200">
                  <tr>
                    <th className="px-6 py-4">柜门编号</th>
                    <th className="px-6 py-4">规格</th>
                    <th className="px-6 py-4">状态</th>
                    <th className="px-6 py-4 text-right">操作</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {cabinet.doors.length === 0 ? (
                     <tr>
                        <td colSpan={4} className="px-6 py-12 text-center text-slate-400">暂无柜门数据</td>
                     </tr>
                  ) : (
                    cabinet.doors.map((door) => (
                      <tr key={door.id} className="hover:bg-slate-50 group transition-colors">
                        <td className="px-6 py-4 font-medium text-slate-800">{door.code}</td>
                        <td className="px-6 py-4">
                          <span className={`px-2 py-1 rounded text-xs border ${
                            door.size === DoorSize.LARGE ? 'bg-orange-50 border-orange-200 text-orange-700' :
                            door.size === DoorSize.MEDIUM ? 'bg-blue-50 border-blue-200 text-blue-700' :
                            'bg-slate-100 border-slate-200 text-slate-600'
                          }`}>
                            {door.size}
                          </span>
                        </td>
                        <td className="px-6 py-4">
                          <span className={`flex items-center ${
                            door.status === DoorStatus.AVAILABLE ? 'text-green-600' : 
                            door.status === DoorStatus.BROKEN ? 'text-red-600' : 'text-amber-600'
                          }`}>
                            <span className={`w-2 h-2 rounded-full mr-2 ${
                              door.status === DoorStatus.AVAILABLE ? 'bg-green-500' : 
                              door.status === DoorStatus.BROKEN ? 'bg-red-500' : 'bg-amber-500'
                            }`}></span>
                            {door.status}
                          </span>
                        </td>
                        <td className="px-6 py-4 text-right">
                          <button 
                            onClick={() => handleDeleteDoor(door.id)}
                            className="text-slate-400 hover:text-red-500 transition-colors p-1"
                          >
                            <Trash2 size={16} />
                          </button>
                        </td>
                      </tr>
                    ))
                  )}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* === PRODUCTS TAB === */}
        {activeTab === 'PRODUCTS' && (
          <div className="space-y-6">
            <div className="bg-white p-4 rounded-xl border border-slate-200 shadow-sm">
              <h3 className="text-sm font-bold text-slate-900 mb-4 flex items-center uppercase tracking-wide">
                <Plus size={16} className="mr-2 text-purple-500" /> 添加商品
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-4 gap-3 items-end">
                <div className="col-span-1">
                  <label className="block text-xs font-medium text-slate-500 mb-1">商品名称</label>
                  <input 
                    type="text" 
                    value={newProdName}
                    onChange={(e) => setNewProdName(e.target.value)}
                    placeholder="输入名称" 
                    className="w-full px-3 py-2 bg-slate-50 border border-slate-300 rounded-lg text-sm focus:ring-2 focus:ring-purple-500 focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block text-xs font-medium text-slate-500 mb-1">销售价 (¥)</label>
                  <input 
                    type="number" 
                    value={newProdPrice}
                    onChange={(e) => setNewProdPrice(e.target.value)}
                    placeholder="0.00" 
                    className="w-full px-3 py-2 bg-slate-50 border border-slate-300 rounded-lg text-sm focus:ring-2 focus:ring-purple-500 focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block text-xs font-medium text-slate-500 mb-1">优惠金额 (¥)</label>
                  <input 
                    type="number" 
                    value={newProdDiscount}
                    onChange={(e) => setNewProdDiscount(e.target.value)}
                    placeholder="0.00" 
                    className="w-full px-3 py-2 bg-slate-50 border border-slate-300 rounded-lg text-sm focus:ring-2 focus:ring-purple-500 focus:outline-none"
                  />
                </div>
                <button 
                  onClick={handleAddProduct}
                  className="px-4 py-2 bg-purple-600 text-white rounded-lg text-sm font-medium hover:bg-purple-700 transition-colors flex items-center justify-center"
                >
                  <Save size={16} className="mr-2" /> 保存商品
                </button>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
               {cabinet.products.length === 0 && (
                 <div className="col-span-full py-12 text-center text-slate-400">暂无商品数据</div>
               )}
               {cabinet.products.map(product => (
                 <div key={product.id} className={`bg-white rounded-xl border p-4 shadow-sm transition-all hover:shadow-md ${product.isOnShelf ? 'border-slate-200' : 'border-slate-200 opacity-60 bg-slate-50'}`}>
                    <div className="flex justify-between items-start mb-3">
                      <div className="font-bold text-slate-800 truncate pr-2" title={product.name}>{product.name}</div>
                      <span className={`px-2 py-0.5 rounded-full text-[10px] font-bold ${product.isOnShelf ? 'bg-green-100 text-green-700' : 'bg-slate-200 text-slate-500'}`}>
                        {product.isOnShelf ? '已上架' : '下架中'}
                      </span>
                    </div>
                    
                    <div className="space-y-2 mb-4">
                      <div className="flex justify-between items-center text-sm">
                        <span className="text-slate-500 flex items-center"><DollarSign size={14} className="mr-1"/> 售价</span>
                        <span className="font-mono font-medium">¥{product.price.toFixed(2)}</span>
                      </div>
                      {product.discountAmount > 0 && (
                        <div className="flex justify-between items-center text-sm text-red-500">
                          <span className="flex items-center"><Tag size={14} className="mr-1"/> 优惠</span>
                          <span className="font-mono font-medium">-¥{product.discountAmount.toFixed(2)}</span>
                        </div>
                      )}
                    </div>

                    <div className="flex space-x-2 pt-3 border-t border-slate-100">
                      <button 
                        onClick={() => toggleProductShelf(product.id)}
                        className={`flex-1 py-1.5 rounded text-xs font-medium flex items-center justify-center space-x-1 ${product.isOnShelf ? 'bg-orange-50 text-orange-600 hover:bg-orange-100' : 'bg-green-50 text-green-600 hover:bg-green-100'}`}
                      >
                        <Power size={14} />
                        <span>{product.isOnShelf ? '下架' : '上架'}</span>
                      </button>
                      <button 
                         onClick={() => handleDeleteProduct(product.id)}
                         className="flex-1 py-1.5 bg-slate-50 text-slate-500 hover:bg-red-50 hover:text-red-600 rounded text-xs font-medium flex items-center justify-center transition-colors"
                      >
                        <Trash2 size={14} />
                        <span>删除</span>
                      </button>
                    </div>
                 </div>
               ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default CabinetDetail;