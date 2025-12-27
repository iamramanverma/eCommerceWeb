import React, { createContext, useContext, useState, useEffect } from 'react';
import { STORAGE_KEYS, TOAST_MESSAGES } from '../utils/constants';
import { getCartTotal, getCartItemCount } from '../utils/helpers';
import toast from 'react-hot-toast';

const CartContext = createContext();

export const useCart = () => {
  const context = useContext(CartContext);
  if (!context) {
    throw new Error('useCart must be used within a CartProvider');
  }
  return context;
};

export const CartProvider = ({ children }) => {
  const [items, setItems] = useState([]);
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    const loadCart = () => {
      try {
        const savedCart = localStorage.getItem(STORAGE_KEYS.CART_ITEMS);
        if (savedCart) {
          setItems(JSON.parse(savedCart));
        }
      } catch (error) {
        console.error('Error loading cart:', error);
      }
    };

    loadCart();
  }, []);

  useEffect(() => {
    const saveCart = () => {
      try {
        localStorage.setItem(STORAGE_KEYS.CART_ITEMS, JSON.stringify(items));
      } catch (error) {
        console.error('Error saving cart:', error);
      }
    };

    saveCart();
  }, [items]);

  const addToCart = (product, quantity = 1) => {
    setItems(prevItems => {
      const existingItem = prevItems.find(item => item.id === product.id);
      
      if (existingItem) {
        return prevItems.map(item =>
          item.id === product.id
            ? { ...item, quantity: item.quantity + quantity }
            : item
        );
      } else {
        return [...prevItems, { ...product, quantity }];
      }
    });
    
    toast.success(TOAST_MESSAGES.ADD_TO_CART);
  };

  const removeFromCart = (productId) => {
    setItems(prevItems => {
      const filteredItems = prevItems.filter(item => item.id !== productId);
      toast.success(TOAST_MESSAGES.REMOVE_FROM_CART);
      return filteredItems;
    });
  };

  const updateQuantity = (productId, quantity) => {
    if (quantity <= 0) {
      removeFromCart(productId);
      return;
    }

    setItems(prevItems =>
      prevItems.map(item =>
        item.id === productId ? { ...item, quantity } : item
      )
    );
    
    toast.success(TOAST_MESSAGES.CART_UPDATE);
  };

  const clearCart = () => {
    setItems([]);
    toast.success('Cart cleared');
  };

  const toggleCart = () => {
    setIsOpen(!isOpen);
  };

  const closeCart = () => {
    setIsOpen(false);
  };

  const total = getCartTotal(items);
  const itemCount = getCartItemCount(items);

  const value = {
    items,
    total,
    itemCount,
    isOpen,
    addToCart,
    removeFromCart,
    updateQuantity,
    clearCart,
    toggleCart,
    closeCart
  };

  return (
    <CartContext.Provider value={value}>
      {children}
    </CartContext.Provider>
  );
};