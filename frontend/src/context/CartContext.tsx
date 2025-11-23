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
  removeFromCart: (itemId: number) => Promise<void>;
  updateQuantity: (itemId: number, quantity: number) => void;
  clearCart: () => Promise<void>;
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

  // 1. Fetch Cart on Load/Login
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
             id: item.id,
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

  // 2. Add to Cart (FIXED ERROR HANDLING)
  const addToCart = async (item: StoreItem): Promise<boolean> => {
    if (!user) {
      alert("Please log in to add items.");
      return false;
    }

    console.log("Attempting to add to cart:", { user_id: user.uid, item_id: item.id });

    // Optimistic Update
    setCart(prev => {
        const exists = prev.find(i => i.id === item.id);
        if (exists) {
            return prev.map(i => i.id === item.id ? { ...i, quantity: i.quantity + 1 } : i);
        }
        return [...prev, { ...item, quantity: 1 }];
    });

    try {
        const res = await fetch(`${API_BASE_URL}/cart/add`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ user_id: user.uid, item_id: item.id })
        });

        if (!res.ok) {
            // FIX: Only call res.json() ONCE
            const errorData = await res.json();
            console.error("Server failed to save to cart:", errorData);
            alert(`Error adding to cart: ${errorData.error || res.statusText}`);
            
            // Revert the optimistic update immediately
            setCart(prev => prev.filter(i => i.id !== item.id));
            return false;
        }

        console.log("Successfully saved to database.");
        return true;
    } catch (error) {
        console.error("Network error adding to cart:", error);
        setCart(prev => prev.filter(i => i.id !== item.id));
        return false;
    }
  };

  // 3. Remove from Cart
  const removeFromCart = async (itemId: number) => {
    setCart(prev => prev.filter(i => i.id !== itemId));
    if (user) {
        try {
            await fetch(`${API_BASE_URL}/cart/remove`, {
              method: 'POST',
              headers: { 'Content-Type': 'application/json' },
              body: JSON.stringify({ user_id: user.uid, item_id: itemId })
            });
        } catch (error) { console.error("Remove failed DB sync", error); }
    }
  };

  // 4. Update Quantity (Prevents Negatives)
  const updateQuantity = (itemId: number, newQuantity: number) => {
    if (newQuantity <= 0) {
        removeFromCart(itemId);
        return;
    }
    setCart(prev => prev.map(item => item.id === itemId ? { ...item, quantity: newQuantity } : item));
  };

  // 5. Clear Cart
  const clearCart = async () => {
    setCart([]); 
    if (user) {
        await fetch(`${API_BASE_URL}/cart/clear`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ user_id: user.uid })
        });
    }
  };

  const getTotal = () => cart.reduce((acc, item) => acc + item.price * item.quantity, 0);
  const getItemCount = () => cart.reduce((acc, item) => acc + item.quantity, 0);

  // 6. Buy Items (ADDED DETAILED LOGGING)
  const buyItems = async (): Promise<boolean> => {
    if (cart.length === 0 || !user) return false;

    try {
        console.log("Starting checkout for user:", user.uid);
        
        // We process items one by one or via Promise.all. 
        // We'll use Promise.all but with individual logging.
        const results = await Promise.all(
            cart.map(async (item) => {
                const response = await fetch(`${API_BASE_URL}/items/${item.id}/purchase`, { 
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify({ buyer_id: user.uid }),
                });
                
                if (!response.ok) {
                    const errText = await response.text();
                    console.error(`Failed to buy item ${item.name} (ID: ${item.id}). Status: ${response.status}. Error: ${errText}`);
                    return false;
                }
                return true;
            })
        );

        // Check if ALL items succeeded
        const allSuccessful = results.every(success => success);
        
        if (allSuccessful) {
            console.log("Checkout successful, clearing cart...");
            await clearCart();
        } else {
            console.warn("Checkout partially failed. Check console for specific item errors.");
        }
        
        return allSuccessful;
    } catch (e) {
        console.error("Checkout Exception:", e);
        return false;
    }
  };

  return (
    <CartContext.Provider value={{ cart, addToCart, removeFromCart, updateQuantity, clearCart, getTotal, getItemCount, buyItems }}>
      {children}
    </CartContext.Provider>
  );
};