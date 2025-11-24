import React, { useState, useEffect } from 'react'
import CustomerView from './CustomerView'
import KitchenView from './KitchenView'
import AdminView from './AdminView'
import LoginPage from './LoginPage'
import DemoNavBar from './DemoNavBar'

export default function RestaurantOrderingSystem(){
  const [currentPage, setCurrentPage] = useState('customer') // 'customer','kitchen','admin','kitchen-login','admin-login'
  const [isKitchenAuth, setIsKitchenAuth] = useState(false)
  const [isAdminAuth, setIsAdminAuth] = useState(false)

  const KITCHEN_PASSWORD = 'kitchen123'
  const ADMIN_PASSWORD = 'admin123'

  const [tableNumber, setTableNumber] = useState('')
  const [cart, setCart] = useState([])
  const [orders, setOrders] = useState([])
  const [menuItems, setMenuItems] = useState([
    { id:1, name:'Brochette', price:3000, category:'Main Course', image:'🍢', available:true, description:'Grilled meat skewers' },
    { id:2, name:'Ugali', price:1500, category:'Main Course', image:'🍚', available:true, description:'Traditional corn meal' },
    { id:3, name:'Isombe', price:2500, category:'Main Course', image:'🥬', available:true, description:'Cassava leaves stew' },
    { id:4, name:'Sambaza', price:2000, category:'Appetizer', image:'🐟', available:true, description:'Fried small fish' },
    { id:5, name:'Chips', price:2000, category:'Side', image:'🍟', available:true, description:'French fries' },
    { id:6, name:'Primus Beer', price:1500, category:'Drinks', image:'🍺', available:true, description:'Local beer' },
    { id:7, name:'Fanta', price:800, category:'Drinks', image:'🥤', available:true, description:'Soft drink' },
    { id:8, name:'Ikawa', price:1000, category:'Drinks', image:'☕', available:true, description:'Rwandan coffee' },
  ])

  // load saved
  useEffect(()=>{
    const sOrders = localStorage.getItem('ros_orders')
    const sMenu = localStorage.getItem('ros_menu')
    if(sOrders) setOrders(JSON.parse(sOrders))
    if(sMenu) setMenuItems(JSON.parse(sMenu))
  },[])

  useEffect(()=> localStorage.setItem('ros_orders', JSON.stringify(orders)), [orders])
  useEffect(()=> localStorage.setItem('ros_menu', JSON.stringify(menuItems)), [menuItems])

  // cart ops
  const addToCart = (item)=>{
    const exists = cart.find(c=>c.id===item.id)
    if(exists) setCart(cart.map(c=>c.id===item.id?({...c, quantity:c.quantity+1}):c))
    else setCart([...cart, {...item, quantity:1}])
  }
  const removeFromCart = (id)=> setCart(cart.filter(c=>c.id!==id))
  const updateQuantity = (id, delta)=> setCart(cart.map(c=> c.id===id?({...c, quantity: Math.max(1,c.quantity+delta)}):c))
  const cartTotal = cart.reduce((s,i)=> s + i.price*i.quantity, 0)

  const placeOrder = ()=>{
    if(cart.length===0 || !tableNumber) return alert('Add items and enter table number first')
    const newOrder = {
      id: Date.now(),
      tableNumber,
      items: cart,
      total: cartTotal,
      status: 'pending',
      timestamp: new Date().toLocaleString()
    }
    setOrders([newOrder, ...orders])
    setCart([])
    setTableNumber('')
    alert('Order placed and sent to kitchen!')
  }

  const updateOrderStatus = (orderId, newStatus)=>{
    setOrders(orders.map(o=> o.id===orderId?({...o, status:newStatus}):o))
  }
  const deleteOrder = (orderId)=> setOrders(orders.filter(o=> o.id!==orderId))
  const toggleAvailability = (itemId)=> setMenuItems(menuItems.map(i=> i.id===itemId?({...i, available: !i.available}):i))
  const categories = [...new Set(menuItems.map(i=>i.category))]

  return (
    <div>
      <DemoNavBar
        currentPage={currentPage}
        setCurrentPage={setCurrentPage}
        isKitchenAuth={isKitchenAuth}
        isAdminAuth={isAdminAuth}
      />

      {currentPage === 'customer' && (
        <CustomerView
          categories={categories}
          menuItems={menuItems}
          addToCart={addToCart}
          cart={cart}
          cartTotal={cartTotal}
          updateQuantity={updateQuantity}
          removeFromCart={removeFromCart}
          tableNumber={tableNumber}
          setTableNumber={setTableNumber}
          placeOrder={placeOrder}
        />
      )}

      {currentPage === 'kitchen-login' && (
        <LoginPage
          type="kitchen"
          onLogin={()=>{
            setIsKitchenAuth(true)
            setCurrentPage('kitchen')
          }}
          correctPassword={KITCHEN_PASSWORD}
        />
      )}

      {currentPage === 'kitchen' && isKitchenAuth && (
        <KitchenView
          orders={orders}
          updateOrderStatus={updateOrderStatus}
          deleteOrder={deleteOrder}
          setIsKitchenAuth={setIsKitchenAuth}
          setCurrentPage={setCurrentPage}
        />
      )}

      {currentPage === 'admin-login' && (
        <LoginPage
          type="admin"
          onLogin={()=>{
            setIsAdminAuth(true)
            setCurrentPage('admin')
          }}
          correctPassword={ADMIN_PASSWORD}
        />
      )}

      {currentPage === 'admin' && isAdminAuth && (
        <AdminView
          orders={orders}
          menuItems={menuItems}
          toggleAvailability={toggleAvailability}
          setIsAdminAuth={setIsAdminAuth}
          setCurrentPage={setCurrentPage}
        />
      )}
    </div>
  )
}
