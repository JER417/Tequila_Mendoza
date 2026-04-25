// app/lib/CartContext.tsx
import React, {
    createContext,
    useContext,
    useState,
    type ReactNode,
  } from 'react';
  
  interface CartContextValue {
    isOpen: boolean;
    open:  () => void;
    close: () => void;
  }
  
  const CartContext = createContext<CartContextValue>({
    isOpen: false,
    open:   () => {},
    close:  () => {},
  });
  
  export function CartProvider({children}: {children: ReactNode}) {
    const [isOpen, setIsOpen] = useState(false);
  
    return (
      <CartContext.Provider
        value={{
          isOpen,
          open:  () => setIsOpen(true),
          close: () => setIsOpen(false),
        }}
      >
        {children}
      </CartContext.Provider>
    );
  }
  
  export const useCartDrawer = () => useContext(CartContext);