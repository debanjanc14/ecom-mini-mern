
import { createRoot } from 'react-dom/client'
import App from './App.jsx'
import { CartProvider } from './context/CartContext.jsx'
import { BrowserRouter } from "react-router-dom";
import { Toaster } from "react-hot-toast"

createRoot(document.getElementById('root')).render(
  <BrowserRouter>
    <CartProvider>
      <Toaster position='top-right'/>
      <App />
    </CartProvider>
  </BrowserRouter>
)
