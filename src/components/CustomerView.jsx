import React from 'react'
import { Plus, Minus, ShoppingCart } from 'lucide-react'

export default function CustomerView({
  categories, menuItems, addToCart, cart, cartTotal, updateQuantity, removeFromCart,
  tableNumber, setTableNumber, placeOrder
}){
  return (
    <div className="min-h-screen bg-gradient-to-br from-orange-50 to-red-50 pb-32">
      <div className="bg-gradient-to-r from-orange-500 to-red-500 text-white p-6 shadow-lg">
        <div className="max-w-4xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="text-2xl">🍽️</div>
            <h1 className="text-2xl font-bold">Karibu! Welcome!</h1>
          </div>
          <div className="bg-white/20 px-3 py-1 rounded-lg text-sm">Public Menu</div>
        </div>
      </div>

      <div className="max-w-4xl mx-auto p-4">
        {!tableNumber ? (
          <div className="bg-white/20 rounded-lg p-4 mb-4">
            <label className="block text-sm font-medium mb-2">Enter Your Table Number</label>
            <input type="text" value={tableNumber} onChange={(e)=>setTableNumber(e.target.value)}
              className="w-full px-4 py-3 rounded-lg text-gray-900 text-lg" placeholder="e.g., Table 5" />
          </div>
        ) : (
          <div className="bg-white/20 rounded-lg px-4 py-2 inline-block mb-4">
            <span className="font-semibold">Table: {tableNumber}</span>
          </div>
        )}

        {categories.map(cat=>{
          const items = menuItems.filter(i=> i.category===cat && i.available)
          if(items.length===0) return null
          return (
            <div key={cat} className="mb-8">
              <h2 className="text-2xl font-bold text-gray-800 mb-4 border-b-2 border-orange-500 pb-2">{cat}</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {items.map(item=>(
                  <div key={item.id} className="bg-white rounded-xl shadow-md p-5">
                    <div className="flex items-start justify-between mb-3">
                      <div className="flex items-center gap-3">
                        <span className="text-4xl">{item.image}</span>
                        <div>
                          <h3 className="font-bold text-lg">{item.name}</h3>
                          <p className="text-sm text-gray-600">{item.description}</p>
                        </div>
                      </div>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-xl font-bold text-orange-600">{item.price.toLocaleString()} RWF</span>
                      <button onClick={()=>addToCart(item)} className="bg-orange-500 text-white px-4 py-2 rounded-lg">
                        <Plus size={18}/> Add
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )
        })}
      </div>

      {cart.length>0 && (
        <div className="fixed bottom-0 left-0 right-0 bg-white border-t-4 border-orange-500 shadow-lg">
          <div className="max-w-4xl mx-auto p-4">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-xl font-bold flex items-center gap-2"><ShoppingCart/> Your Order</h3>
              <span className="text-2xl font-bold text-orange-600">{cartTotal.toLocaleString()} RWF</span>
            </div>
            <div className="space-y-2 mb-4 max-h-40 overflow-y-auto">
              {cart.map(item=>(
                <div key={item.id} className="flex items-center justify-between bg-gray-50 p-3 rounded-lg">
                  <div className="flex items-center gap-3 flex-1">
                    <span className="text-2xl">{item.image}</span>
                    <span className="font-medium">{item.name}</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <div className="flex items-center gap-2 bg-white rounded-lg px-2 py-1">
                      <button onClick={()=>updateQuantity(item.id, -1)} className="text-orange-500"><Minus/></button>
                      <span className="font-bold w-8 text-center">{item.quantity}</span>
                      <button onClick={()=>updateQuantity(item.id, 1)} className="text-orange-500"><Plus/></button>
                    </div>
                    <span className="font-bold w-24 text-right">{(item.price*item.quantity).toLocaleString()} RWF</span>
                    <button onClick={()=>removeFromCart(item.id)} className="text-red-500">🗑️</button>
                  </div>
                </div>
              ))}
            </div>

            <button onClick={placeOrder} className="w-full bg-gradient-to-r from-orange-500 to-red-500 text-white font-bold py-4 rounded-xl shadow-lg">
              {tableNumber? 'Place Order 🎉' : 'Enter Table Number First'}
            </button>
          </div>
        </div>
      )}
    </div>
  )
}
