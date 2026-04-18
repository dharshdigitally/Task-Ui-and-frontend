import React from 'react'
import { BrowserRouter, Route, Routes } from 'react-router-dom'
import ProductLists from './pages/ProductLists'
import Home from './pages/Home/Home';

const App = () => {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home/>} />
        <Route path="/list" element={<ProductLists />} />
       
     
      </Routes>
    </BrowserRouter>
  );
}

export default App
