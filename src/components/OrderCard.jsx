import React from 'react'

export default function OrderCard({ order, onUpdateStatus, onDelete }){
  const statusColors = {
    pending: 'bg-red-50 border-red-300',
    preparing: 'bg-yellow-50 border-yellow-300',
    ready: 'bg-green-50 border-green-300'
  }
  return (
    <div className={`${statusColors[order.status]} border-2 rounded-lg p-4 mb-4`}>
      <div className="flex justify-between items-start mb-3">
        <div>
          <h3 className="font-bold text-lg">{order.tableNumber}</h3>
          <p className="text-sm text-gray-600">{order.timestamp}</p>
        </div>
        <span className="font-bold text-lg text-orange-600">{order.total.toLocaleString()} RWF</span>
      </div>

      <div className="space-y-2 mb-3">
        {order.items.map(item=>(
          <div key={item.id} className="flex justify-between text-sm">
            <span><strong>{item.quantity}x</strong> {item.name}</span>
            <span className="font-medium">{(item.price * item.quantity).toLocaleString()} RWF</span>
          </div>
        ))}
      </div>

      <div className="space-y-2">
        {order.status === 'pending' && <button onClick={()=> onUpdateStatus(order.id, 'preparing')} className="w-full bg-yellow-500 text-white py-2 rounded-lg">Start Preparing</button>}
        {order.status === 'preparing' && <button onClick={()=> onUpdateStatus(order.id, 'ready')} className="w-full bg-green-500 text-white py-2 rounded-lg">Mark as Ready</button>}
        {order.status === 'ready' && <button onClick={()=> onDelete(order.id)} className="w-full bg-gray-500 text-white py-2 rounded-lg">Complete & Remove</button>}
      </div>
    </div>
  )
}
