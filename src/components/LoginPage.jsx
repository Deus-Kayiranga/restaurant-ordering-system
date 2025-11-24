import React, { useState } from 'react'
import { Lock } from 'lucide-react'

export default function LoginPage({ type, onLogin, correctPassword }){
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')

  const handleLogin = ()=>{
    if(password === correctPassword){
      onLogin()
      setError('')
    } else setError('Incorrect password')
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-100 to-gray-200 flex items-center justify-center p-4">
      <div className="bg-white rounded-2xl shadow-2xl p-8 max-w-md w-full">
        <div className="text-center mb-8">
          <div className="inline-block p-4 bg-blue-100 rounded-full mb-4"><Lock size={48} className="text-blue-600" /></div>
          <h1 className="text-2xl font-bold text-gray-800 mb-2">{type==='kitchen'? 'Kitchen Access' : 'Admin Access'}</h1>
          <p className="text-gray-600">{type==='kitchen'? 'Staff only - Enter kitchen password' : 'Restaurant owner only'}</p>
        </div>

        <div className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Password</label>
            <input type="password" value={password} onChange={(e)=>setPassword(e.target.value)}
              onKeyPress={(e)=> e.key==='Enter' && handleLogin()}
              className="w-full px-4 py-3 border-2 border-gray-300 rounded-lg focus:border-blue-500 focus:outline-none" placeholder="Enter password" />
          </div>

          {error && <div className="bg-red-50 border border-red-300 text-red-700 px-4 py-3 rounded-lg">{error}</div>}

          <button onClick={handleLogin} className="w-full bg-blue-600 text-white font-bold py-3 rounded-lg">Login</button>
          <button onClick={()=> window.location.href = '#customer'} className="w-full bg-gray-200 text-gray-700 py-3 rounded-lg">Back to Customer View</button>

          <div className="mt-6 p-4 bg-yellow-50 border border-yellow-200 rounded-lg">
            <p className="text-sm text-yellow-800 font-medium mb-1">Demo Credentials:</p>
            <p className="text-xs text-yellow-700">{type==='kitchen' ? 'Kitchen: kitchen123' : 'Admin: admin123'}</p>
          </div>
        </div>
      </div>
    </div>
  )
}
