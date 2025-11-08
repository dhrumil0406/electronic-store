import React from 'react'
import { BrowserRouter, Routes, Route } from 'react-router-dom'
import Home from './pages/Home'
import Navbar from './components/Navbar'
import AddItem from './pages/AddItem'
import PurchaseItem from './pages/PurchaseItem'
import EditItem from './pages/EditItem'
import PurchasedItems from './pages/PurchasedItems'

const App = () => {
  return (
    <div>
      <BrowserRouter>
        <Navbar />
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/addItem" element={<AddItem />} />
          <Route path="/purchaseItem" element={<PurchaseItem />} />
          <Route path="/purchasedItems" element={<PurchasedItems />} />
          <Route path="/editItem/:id" element={<EditItem />} />
        </Routes>
      </BrowserRouter>
    </div>
  )
}

export default App
