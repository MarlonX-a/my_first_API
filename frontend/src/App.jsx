import React from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { CategoriaPages } from './pages/CategoriaPages';
import { CategoriaForm } from './pages/CategoriaForm';
import { TransaccionForm } from './pages/TransaccionForm';
import { TransaccionPages } from './pages/TransaccionPages';
import { Navigation } from './components/Navigation';
import { Login } from './pages/Login';
import { Register } from './pages/Register';


function App() {
  return (
    <BrowserRouter>
      <Navigation />
      <Routes>
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
          <Route path="/categorias" element={<CategoriaPages />} />
          <Route path="/categorias/form" element={<CategoriaForm />} />
          <Route path="/transacciones" element={<TransaccionPages />} />
          <Route path="/transacciones/form" element={<TransaccionForm />} />
          <Route path="/categorias/:id" element={<CategoriaForm />} />
          <Route path="/transacciones/:id" element={<TransaccionForm />} />
      </Routes>
    </BrowserRouter>
  )
}

export default App;