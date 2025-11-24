import React from 'react'
import { ChefHat, Clock, Package, CheckCircle, LogOut } from 'lucide-react'
import OrderCard from './OrderCard'

export default function KitchenView({ orders, updateOrderStatus, deleteOrder, setIsKitchenAuth, setCurrentPage }){
  const pending = orders.filter(o=> o.status==='pending')
  const preparing = orders.filter(o=> o.status==='preparing')
  const ready = orders.filter(o=> o.status==='ready')

  return (
    <div className="min-h-screen bg-gray-100">
      <div className="bg-gradient-to-r from-blue-600 to-blue-800 text-white p-6">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3"><ChefHat size={36}/> <h1 className="text-2xl font-bold">Kitchen Display</h1></div>
          <div>
            <button onClick={()=>{ setIsKitchenAuth(false); setCurrentPage('customer') }} className="bg-white/20 px-3 py-2 rounded-lg">Logout</button>
          </div>
        </div>
      </div>

      <div className="p-6 grid grid-cols-1 md:grid-cols-3 gap-6">
        <div>
          <h2 className="text-xl font-bold mb-4 flex items-center gap-2 text-red-600"><Clock size={20}/> New Orders ({pending.length})</h2>
          {pending.length===0 ? <div className="bg-white p-8 rounded-lg text-center text-gray-500">No new orders</div> :
            pending.map(o=> <OrderCard key={o.id} order={o} onUpdateStatus={updateOrderStatus} onDelete={deleteOrder} />)
          }
        </div>

        <div>
          <h2 className="text-xl font-bold mb-4 flex items-center gap-2 text-yellow-600"><Package size={20}/> Preparing ({preparing.length})</h2>
          {preparing.length===0 ? <div className="bg-white p-8 rounded-lg text-center text-gray-500">No orders in preparation</div> :
            preparing.map(o=> <OrderCard key={o.id} order={o} onUpdateStatus={updateOrderStatus} onDelete={deleteOrder} />)
          }
        </div>

        <div>
          <h2 className="text-xl font-bold mb-4 flex items-center gap-2 text-green-600"><CheckCircle size={20}/> Ready ({ready.length})</h2>
          {ready.length===0 ? <div className="bg-white p-8 rounded-lg text-center text-gray-500">No orders ready</div> :
            ready.map(o=> <OrderCard key={o.id} order={o} onUpdateStatus={updateOrderStatus} onDelete={deleteOrder} />)
          }
        </div>
      </div>
    </div>
  )
}
