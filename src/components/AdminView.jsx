import React from 'react'
import { Settings, LogOut } from 'lucide-react'

export default function AdminView({ orders, menuItems, toggleAvailability, setIsAdminAuth, setCurrentPage }){
  return (
    <div className="min-h-screen bg-gray-100">
      <div className="bg-gradient-to-r from-purple-600 to-indigo-600 text-white p-6">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3"><Settings size={36}/> <h1 className="text-2xl font-bold">Admin Panel</h1></div>
          <button onClick={()=>{ setIsAdminAuth(false); setCurrentPage('customer') }} className="bg-white/20 px-3 py-2 rounded-lg">Logout</button>
        </div>
      </div>

      <div className="p-6">
        <div className="bg-white rounded-xl shadow-lg p-6 mb-6">
          <h2 className="text-2xl font-bold mb-4">Today's Stats</h2>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            <div className="bg-blue-50 p-4 rounded-lg"><p className="text-sm text-gray-600">Total Orders</p><p className="text-2xl font-bold">{orders.length}</p></div>
            <div className="bg-green-50 p-4 rounded-lg"><p className="text-sm text-gray-600">Completed</p><p className="text-2xl font-bold">{orders.filter(o=> o.status==='ready').length}</p></div>
            <div className="bg-yellow-50 p-4 rounded-lg"><p className="text-sm text-gray-600">In Progress</p><p className="text-2xl font-bold">{orders.filter(o=> o.status==='preparing' || o.status==='pending').length}</p></div>
            <div className="bg-purple-50 p-4 rounded-lg"><p className="text-sm text-gray-600">Total Revenue</p><p className="text-2xl font-bold">{orders.reduce((s,o)=> s+o.total,0).toLocaleString()} RWF</p></div>
          </div>
        </div>

        <div className="bg-white rounded-xl shadow-lg p-6">
          <h2 className="text-2xl font-bold mb-4">Menu Management</h2>
          <p className="text-gray-600 mb-4">Toggle availability of menu items</p>
          <div className="space-y-3">
            {menuItems.map(item=>(
              <div key={item.id} className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                <div className="flex items-center gap-3">
                  <span className="text-3xl">{item.image}</span>
                  <div><h3 className="font-bold">{item.name}</h3><p className="text-sm text-gray-600">{item.category} • {item.price.toLocaleString()} RWF</p></div>
                </div>
                <button onClick={()=>toggleAvailability(item.id)} className={`px-4 py-2 rounded-lg ${item.available? 'bg-green-500 text-white':'bg-red-500 text-white'}`}>
                  {item.available? '✓ Available' : '✗ Out of Stock'}
                </button>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}
