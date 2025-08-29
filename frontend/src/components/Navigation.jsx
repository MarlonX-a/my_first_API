import React from 'react'
import { Link } from 'react-router-dom'

export function Navigation() {
  return (
    <nav>
      <ul>
        <li>
          <Link to="/login">Login</Link>
        </li>
        <li>
          <Link to="/register">Register</Link>
        </li>
        <li>
          <Link to="/categorias">Categorías</Link>
        </li>
        <li>
          <Link to="/transacciones">Transacciones</Link>
        </li>
      </ul>
    </nav>
  )
}
