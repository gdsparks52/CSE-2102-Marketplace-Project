import React, { createContext, useContext, useState, useEffect, type ReactNode } from 'react';
import { useAuth } from './AuthContext';

interface StoreItem {
  id: number;
  name: string;
  price: number;
  description: string;
  owner_id: number;
  imageUrl?: string;
  image_path?: string;
}

interface CartItem extends StoreItem {
  quantity: number;
}

interface CartContextType {
  cart: CartItem[];
  addToCart: (item: StoreItem) => Promise<boolean>;
  removeFromCart: (itemId: number) => void;
  updateQuantity: (itemId: number, quantity: number) => void;
  clearCart: () => void;
  getTotal: () => number;
  getItemCount: () => number;
  buyItems: () => Promise<boolean>;
}

const CartContext = createContext<CartContextType | undefined>(undefined);

export const useCart = () => {
  const context = useContext(CartContext);
  if (!context) throw new Error('useCart must be used within a CartProvider');
  return context;
};

const API_BASE_URL = "http://localhost:5000";

export const CartProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const { user } = useAuth();
  const [cart, setCart] = useState<CartItem[]>([]);

  // 1. Fetch Cart
  useEffect(() => {
    if (user) {
      console.log(`Fetching cart for User UID: ${user.uid}`);
      fetch(`${API_BASE_URL}/cart/${user.uid}`)
        .then(res => {
            if (!res.ok) throw new Error(`Server returned ${res.status}`);
            return res.json();
        })
        .then(data => {
          console.log("Cart data received:", data);
          const formattedCart = data.map((item: any) => ({
             id: item.id, // Ensure this maps to Items.id from your JOIN query
             name: item.name,
             price: item.price,
             description: item.description,
             owner_id: item.owner_id,
             image_path: item.image_path,
             imageUrl: item.image_path ? `${API_BASE_URL}/uploads/${item.image_path.split('/').pop()}` : undefined,
             quantity: item.quantity || 1 
          }));
          setCart(formattedCart);
        })
        .catch(err => console.error("Error fetching cart:", err));
    } else {
      setCart([]);
    }
  }, [user]);

  // 2. Add to Cart (With Debugging)
  const addToCart = async (item: StoreItem): Promise<boolean> => {
    if (!user) {
      alert("Please log in to add items.");
      return false;
    }

    console.log("Attempting to add to cart:", { user_id: user.uid, item_id: item.id });

    // Optimistic Update (Show it immediately)
    setCart(prev => {
        const exists = prev.find(i => i.id === item.id);
        if (exists) return prev; 
        return [...prev, { ...item, quantity: 1 }];
    });

    try {
        const res = await fetch(`${API_BASE_URL}/cart/add`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ user_id: user.uid, item_id: item.id })
        });

        // CRITICAL CHECK: Did the server actually save it?
        if (!res.ok) {
            const errorData = await res.json();
            console.error("Server failed to save to cart:", errorData);
            alert(`Error adding to cart: ${errorData.error || res.statusText}`);
            
            // Revert the optimistic update (remove the item we just added)
            setCart(prev => prev.filter(i => i.id !== item.id));
            return false;
        }

        console.log("Successfully saved to database.");
        return true;
    } catch (error) {
        console.error("Network error adding to cart:", error);
        // Revert optimistic update
        setCart(prev => prev.filter(i => i.id !== item.id));
        return false;
    }
  };

  const removeFromCart = async (itemId: number) => {
    if (!user) return;
    setCart(prev => prev.filter(i => i.id !== itemId));
    try {
        await fetch(`${API_BASE_URL}/cart/remove`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ user_id: user.uid, item_id: itemId })
        });
    } catch (error) { console.error("Remove failed", error); }
  };

  const updateQuantity = (itemId: number, newQuantity: number) => {
    setCart(prev => prev.map(item => item.id === itemId ? { ...item, quantity: newQuantity } : item));
  };

  const clearCart = async () => {
    if (user) {
        await fetch(`${API_BASE_URL}/cart/clear`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ user_id: user.uid })
        });
    }
    setCart([]);
  };

  const getTotal = () => cart.reduce((acc, item) => acc + item.price * item.quantity, 0);
  const getItemCount = () => cart.reduce((acc, item) => acc + item.quantity, 0);

  const buyItems = async (): Promise<boolean> => {
    if (cart.length === 0 || !user) return false;
    const successfulPurchases = await Promise.all(
        cart.map(item =>
            fetch(`${API_BASE_URL}/items/${item.id}/purchase`, { 
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ buyer_id: user.uid }),
            }).then(res => res.ok)
        )
    );
    const allSuccessful = successfulPurchases.every(s => s);
    if (allSuccessful) await clearCart();
    return allSuccessful;
  };

  return (
    <CartContext.Provider value={{ cart, addToCart, removeFromCart, updateQuantity, clearCart, getTotal, getItemCount, buyItems }}>
      {children}
    </CartContext.Provider>
  );
};