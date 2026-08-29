import React, { createContext, useContext, useState, useEffect, useCallback } from 'react';

const CustomerCartContext = createContext();

const CART_STORAGE_KEY = 'tarik_customer_cart_v2';
const TABLE_STORAGE_KEY = 'tarik_customer_table_v2';
const ORDERS_STORAGE_KEY = 'tarik_customer_orders_v2';

export const CustomerCartProvider = ({ children }) => {
  // 1. Cart State
  const [cart, setCart] = useState(() => {
    try {
      const saved = sessionStorage.getItem(CART_STORAGE_KEY);
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  // 2. Table Number State (Auto-detected from ?table=12 or selected)
  const [tableNumber, setTableNumberState] = useState(() => {
    try {
      return sessionStorage.getItem(TABLE_STORAGE_KEY) || '';
    } catch {
      return '';
    }
  });

  // 3. Placed Orders State (for live tracking without login)
  const [orders, setOrders] = useState(() => {
    try {
      const saved = sessionStorage.getItem(ORDERS_STORAGE_KEY);
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  // 4. Non-intrusive Toast Notification Feedback
  const [toast, setToast] = useState(null);

  const showToast = useCallback((message, type = 'success') => {
    setToast({ message, type, id: Date.now() });
    setTimeout(() => {
      setToast(null);
    }, 2400);
  }, []);

  // Persist Cart
  useEffect(() => {
    try {
      sessionStorage.setItem(CART_STORAGE_KEY, JSON.stringify(cart));
    } catch (e) {
      console.error('Failed to persist customer cart', e);
    }
  }, [cart]);

  // Persist Orders
  useEffect(() => {
    try {
      sessionStorage.setItem(ORDERS_STORAGE_KEY, JSON.stringify(orders));
    } catch (e) {
      console.error('Failed to persist customer orders', e);
    }
  }, [orders]);

  // Set Table Number
  const setTableNumber = (table) => {
    if (table) {
      setTableNumberState(table);
      try {
        sessionStorage.setItem(TABLE_STORAGE_KEY, table);
      } catch (e) {
        console.error('Failed to persist table number', e);
      }
    }
  };

  // Generate unique item cart key based on id and customizations
  const getItemCartKey = (item, customizations) => {
    const sizePart = customizations?.size || '';
    const spicePart = customizations?.spiceLevel || '';
    const addonsPart = customizations?.addons?.map((a) => a.id).sort().join(',') || '';
    return `${item.id}-${sizePart}-${spicePart}-${addonsPart}`;
  };

  // Add Item to Cart
  const addToCart = (item, quantity = 1, notes = '') => {
    const cartKey = getItemCartKey(item, item.customizations);
    const itemUnitPrice = item.price;

    setCart((prevCart) => {
      const existingIndex = prevCart.findIndex((ci) => ci.cartKey === cartKey || ci.id === cartKey);
      if (existingIndex > -1) {
        const updated = [...prevCart];
        updated[existingIndex] = {
          ...updated[existingIndex],
          quantity: updated[existingIndex].quantity + quantity,
          notes: notes || updated[existingIndex].notes,
        };
        return updated;
      }
      return [
        ...prevCart,
        {
          cartKey,
          id: item.id,
          name: item.name,
          price: itemUnitPrice,
          basePrice: item.basePrice || item.price,
          description: item.description,
          category: item.category,
          tag: item.tag,
          image: item.image,
          prepTime: item.prepTime,
          customizations: item.customizations || null,
          quantity,
          notes,
        },
      ];
    });

    showToast(`Added ${quantity}× ${item.name} to cart`);
  };

  // Update Item Quantity
  const updateQuantity = (cartKeyOrId, delta) => {
    setCart((prevCart) =>
      prevCart
        .map((ci) => {
          if (ci.cartKey === cartKeyOrId || ci.id === cartKeyOrId) {
            const newQty = ci.quantity + delta;
            return newQty > 0 ? { ...ci, quantity: newQty } : null;
          }
          return ci;
        })
        .filter(Boolean)
    );
  };

  // Remove Item
  const removeFromCart = (cartKeyOrId) => {
    setCart((prevCart) => prevCart.filter((ci) => ci.cartKey !== cartKeyOrId && ci.id !== cartKeyOrId));
    showToast('Item removed from cart', 'info');
  };

  // Clear Cart
  const clearCart = () => {
    setCart([]);
  };

  // Calculations
  const subtotal = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const serviceFee = subtotal > 0 ? Math.round(subtotal * 0.05) : 0;
  const totalItemsCount = cart.reduce((sum, item) => sum + item.quantity, 0);

  // Place Guest Order
  const placeOrder = ({ name, phone, email = '', orderType, customTable, deliveryAddress = '', paymentMethod, notes = '' }) => {
    const assignedTable = customTable || tableNumber || '4';
    const orderId = `TS-${Math.floor(1000 + Math.random() * 9000)}`;
    const deliveryFee = orderType === 'DELIVERY' ? 50 : 0;
    const finalTotal = subtotal + serviceFee + deliveryFee;

    const newOrder = {
      orderId,
      createdAt: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      timestamp: Date.now(),
      items: [...cart],
      subtotal,
      serviceFee,
      deliveryFee,
      total: finalTotal,
      orderType,
      tableNumber: orderType === 'DINE_IN' ? assignedTable : null,
      customerName: name,
      customerPhone: phone,
      customerEmail: email,
      deliveryAddress,
      paymentMethod,
      specialNotes: notes,
      status: 'RECEIVED',
    };

    setOrders((prev) => [newOrder, ...prev]);
    clearCart();
    return newOrder;
  };

  // Get Order by ID
  const getOrder = (orderId) => {
    return orders.find((o) => o.orderId === orderId) || null;
  };

  return (
    <CustomerCartContext.Provider
      value={{
        cart,
        tableNumber,
        setTableNumber,
        addToCart,
        updateQuantity,
        removeFromCart,
        clearCart,
        subtotal,
        serviceFee,
        totalItemsCount,
        placeOrder,
        getOrder,
        orders,
        toast,
        showToast,
      }}
    >
      {children}
    </CustomerCartContext.Provider>
  );
};

export const useCustomerCart = () => {
  const context = useContext(CustomerCartContext);
  if (!context) {
    throw new Error('useCustomerCart must be used within a CustomerCartProvider');
  }
  return context;
};
