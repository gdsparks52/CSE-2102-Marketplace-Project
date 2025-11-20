import React, { createContext, useContext, useState, type ReactNode } from 'react';

interface StoreItem {
  id: number;
  name: string;
  price: number;
  description: string;
  owner_id: number;
  imageUrl?: string;
}

interface CartItem extends StoreItem {
  quantity: number;
}

interface CartContextType {
  cart: CartItem[];
  addToCart: (item: StoreItem, quantity?: number) => void;
  removeFromCart: (itemId: number) => void;
  updateQuantity: (itemId: number, quantity: number) => void;
  clearCart: () => void;
  getTotal: () => number;
  getItemCount: () => number;
  buyItems: () => Promise<boolean>;
}

// --- Context and Hook ---

const CartContext = createContext<CartContextType | undefined>(undefined);

export const useCart = () => {
  const context = useContext(CartContext);
  if (!context) {
    throw new Error('useCart must be used within a CartProvider');
  }
  return context;
};

// --- Provider Component ---

const API_BASE_URL = "http://localhost:5000";
const CURRENT_USER_ID = 1; 

export const CartProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [cart, setCart] = useState<CartItem[]>([]);

  const addToCart = (item: StoreItem, quantity: number = 1) => {
    setCart(prevCart => {
      const existingItem = prevCart.find(i => i.id === item.id);
      if (existingItem) {
        return prevCart.map(i =>
          i.id === item.id ? { ...i, quantity: i.quantity + quantity } : i
        );
      } else {
        return [...prevCart, { ...item, quantity }];
      }
    });
  };

  const removeFromCart = (itemId: number) => {
    setCart(prevCart => prevCart.filter(item => item.id !== itemId));
  };

  const updateQuantity = (itemId: number, newQuantity: number) => {
    setCart(prevCart => {
      if (newQuantity <= 0) {
        return prevCart.filter(item => item.id !== itemId);
      }
      return prevCart.map(item =>
        item.id === itemId ? { ...item, quantity: newQuantity } : item
      );
    });
  };

  const clearCart = () => setCart([]);

  const getTotal = () => cart.reduce((acc, item) => acc + item.price * item.quantity, 0);

  const getItemCount = () => cart.reduce((acc, item) => acc + item.quantity, 0);

  const buyItems = async (): Promise<boolean> => {
    if (cart.length === 0) return true;

    console.log(`Starting purchase for ${cart.length} unique items...`);

    const itemsToPurchase: StoreItem[] = cart.map(item => ({
        id: item.id,
        name: item.name,
        price: item.price,
        description: item.description,
        owner_id: item.owner_id,
        imageUrl: item.imageUrl
    }));

    const successfulPurchases = await Promise.all(
        itemsToPurchase.map(item =>
            fetch(`${API_BASE_URL}/items/${item.id}/purchase`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ buyer_id: CURRENT_USER_ID }),
            })
            .then(res => {
                if (!res.ok) {
                    console.error(`Failed to purchase item ${item.name} (ID: ${item.id}). Status: ${res.status}`);
                    return false;
                }
                return true;
            })
            .catch(err => {
                console.error('Network error during purchase:', err);
                return false;
            })
        )
    );

    const allSuccessful = successfulPurchases.every(success => success);
    
    if (allSuccessful) {
        clearCart();
    }
    
    return allSuccessful;
  };


  return (
    <CartContext.Provider value={{
      cart,
      addToCart,
      removeFromCart,
      updateQuantity,
      clearCart,
      getTotal,
      getItemCount,
      buyItems
    }}>
      {children}
    </CartContext.Provider>
  );
};