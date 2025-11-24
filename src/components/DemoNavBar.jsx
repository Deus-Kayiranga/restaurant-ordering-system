import React from 'react'

export default function DemoNavBar({ currentPage, setCurrentPage, isKitchenAuth, isAdminAuth }){
  return (
    <div className="fixed top-4 right-4 z-50 bg-white rounded-lg shadow-lg p-2 border-2 border-gray-200">
      <div className="text-xs text-gray-600 mb-2 px-2">Demo Navigation:</div>
      <div className="flex gap-2">
        <button onClick={()=>setCurrentPage('customer')} className={`px-3 py-2 rounded-lg text-sm ${currentPage==='customer'? 'bg-orange-500 text-white':'bg-gray-100'}`}>👤 Customer</button>
        <button onClick={()=>{
          if(isKitchenAuth) setCurrentPage('kitchen')
          else setCurrentPage('kitchen-login')
        }} className={`px-3 py-2 rounded-lg text-sm ${currentPage==='kitchen' || currentPage==='kitchen-login'? 'bg-blue-600 text-white':'bg-gray-100'}`}>🍳 Kitchen</button>
        <button onClick={()=>{
          if(isAdminAuth) setCurrentPage('admin')
          else setCurrentPage('admin-login')
        }} className={`px-3 py-2 rounded-lg text-sm ${currentPage==='admin' || currentPage==='admin-login'? 'bg-purple-600 text-white':'bg-gray-100'}`}>⚙️ Admin</button>
      </div>
    </div>
  )
}
