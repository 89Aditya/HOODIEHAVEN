import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { Product, CartItem, CartContextType } from '../types';

const CartContext = createContext<CartContextType | undefined>(undefined);

export const CartProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [items, setItems] = useState<CartItem[]>([]);

  // Load cart from local storage on mount
  useEffect(() => {
    const savedCart = localStorage.getItem('hoodiehaven_cart');
    if (savedCart) {
      try {
        setItems(JSON.parse(savedCart));
      } catch (e) {
        console.error("Failed to parse cart", e);
      }
    }
  }, []);

  // Save cart to local storage whenever it changes
  useEffect(() => {
    localStorage.setItem('hoodiehaven_cart', JSON.stringify(items));
  }, [items]);

  const addToCart = (product: Product, size?: string, color?: string, quantity: number = 1) => {
    setItems(prev => {
      // Create a unique ID for the cart item based on product ID and variants
      const newItemId = `${product.id}-${size || 'default'}-${color || 'default'}`;
      
      const existing = prev.find(item => item.cartId === newItemId);
      
      if (existing) {
        return prev.map(item =>
          item.cartId === newItemId ? { ...item, quantity: item.quantity + quantity } : item
        );
      }
      
      return [...prev, { 
        ...product, 
        cartId: newItemId,
        quantity: quantity,
        selectedSize: size,
        selectedColor: color
      }];
    });
  };

  const removeFromCart = (cartId: string) => {
    setItems(prev => prev.filter(item => item.cartId !== cartId));
  };

  const updateQuantity = (cartId: string, quantity: number) => {
    if (quantity < 1) {
      removeFromCart(cartId);
      return;
    }
    setItems(prev =>
      prev.map(item =>
        item.cartId === cartId ? { ...item, quantity } : item
      )
    );
  };

  const clearCart = () => setItems([]);

  const total = items.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const itemCount = items.reduce((sum, item) => sum + item.quantity, 0);

  return (
    <CartContext.Provider value={{ items, addToCart, removeFromCart, updateQuantity, clearCart, total, itemCount }}>
      {children}
    </CartContext.Provider>
  );
};

export const useCart = () => {
  const context = useContext(CartContext);
  if (context === undefined) {
    throw new Error('useCart must be used within a CartProvider');
  }
  return context;
};