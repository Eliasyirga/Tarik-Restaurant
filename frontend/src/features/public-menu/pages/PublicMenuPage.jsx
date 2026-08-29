import React, { useState, useEffect } from 'react';
import { useParams, useSearchParams, Link } from 'react-router-dom';
import { restaurantConfig } from '../../../data/restaurantConfig';
import {
  Search, Utensils, Sparkles, Clock, QrCode, ArrowLeft,
  X, Check, Flame, Beef, Salad, Coffee, Soup, Info, Phone, MapPin,
  ShoppingBag, Plus, Minus, Trash2, Bell, CheckCircle2,
  ArrowRight, CreditCard, ChevronRight, User, AlertCircle
} from 'lucide-react';

const iconMap = {
  Soup: Soup,
  Flame: Flame,
  Salad: Salad,
  Beef: Beef,
  Coffee: Coffee,
  Utensils: Utensils,
};

const PublicMenuPage = () => {
  const { slug } = useParams();
  const [searchParams] = useSearchParams();
  const tableParam = searchParams.get('table');

  const restaurant = restaurantConfig;

  // Navigation & Filter States
  const [selectedCategory, setSelectedCategory] = useState('ALL');
  const [searchQuery, setSearchQuery] = useState('');
  const [activeItemModal, setActiveItemModal] = useState(null);
  const [fastingOnly, setFastingOnly] = useState(false);

  // Cart & Order States (Zero Registration Required)
  const [cart, setCart] = useState([]);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isCheckoutOpen, setIsCheckoutOpen] = useState(false);
  const [activeOrder, setActiveOrder] = useState(null);
  const [serviceRequestSent, setServiceRequestSent] = useState(null);

  // Guest Checkout Form
  const [checkoutData, setCheckoutData] = useState({
    name: '',
    phone: '',
    email: '',
    orderType: tableParam ? 'DINE_IN' : 'DINE_IN',
    tableNumber: tableParam || '4',
    deliveryAddress: '',
    paymentMethod: 'CASH',
    specialNotes: '',
  });

  // Add Item to Cart
  const handleAddToCart = (item, qty = 1, notes = '') => {
    setCart((prevCart) => {
      const existing = prevCart.find((ci) => ci.id === item.id);
      if (existing) {
        return prevCart.map((ci) =>
          ci.id === item.id ? { ...ci, quantity: ci.quantity + qty, notes: notes || ci.notes } : ci
        );
      }
      return [...prevCart, { ...item, quantity: qty, notes }];
    });
    if (activeItemModal) setActiveItemModal(null);
  };

  // Update Cart Quantity
  const handleUpdateQuantity = (itemId, delta) => {
    setCart((prevCart) =>
      prevCart
        .map((ci) => {
          if (ci.id === itemId) {
            const newQty = ci.quantity + delta;
            return newQty > 0 ? { ...ci, quantity: newQty } : null;
          }
          return ci;
        })
        .filter(Boolean)
    );
  };

  // Calculations
  const cartSubtotal = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const serviceFee = cartSubtotal > 0 ? Math.round(cartSubtotal * 0.05) : 0;
  const deliveryFee = checkoutData.orderType === 'DELIVERY' ? 50 : 0;
  const cartTotal = cartSubtotal + serviceFee + deliveryFee;
  const totalItemsCount = cart.reduce((sum, item) => sum + item.quantity, 0);

  // Submit Guest Order
  const handlePlaceOrder = (e) => {
    e.preventDefault();
    if (!checkoutData.name || !checkoutData.phone) return;

    const newOrder = {
      orderId: `TS-${Math.floor(1000 + Math.random() * 9000)}`,
      createdAt: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      items: [...cart],
      total: cartTotal,
      orderType: checkoutData.orderType,
      tableNumber: checkoutData.tableNumber,
      customerName: checkoutData.name,
      customerPhone: checkoutData.phone,
      deliveryAddress: checkoutData.deliveryAddress,
      status: 'RECEIVED', // RECEIVED -> CONFIRMED -> PREPARING -> READY -> COMPLETED
    };

    setActiveOrder(newOrder);
    setCart([]);
    setIsCheckoutOpen(false);
    setIsCartOpen(false);
  };

  // Table Service Request
  const handleServiceRequest = (type) => {
    setServiceRequestSent(type);
    setTimeout(() => setServiceRequestSent(null), 4000);
  };

  // Filter items
  const filteredItems = restaurant.featuredItems.filter((item) => {
    const matchesCategory =
      selectedCategory === 'ALL' || item.category === selectedCategory;
    const matchesSearch =
      item.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.description.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesFasting = !fastingOnly || item.tag === '100% Vegan';
    return matchesCategory && matchesSearch && matchesFasting;
  });

  return (
    <div className="flex flex-col min-h-screen bg-[#FAFAF7] text-[#17201A] relative">
      
      {/* 1. Restaurant Top Header Banner */}
      <div className="bg-[#14532D] text-white p-6 border-b border-[#166534] relative">
        <div className="flex items-start justify-between">
          <div>
            <div className="flex items-center gap-2 mb-2">
              <span className="inline-block px-2.5 py-0.5 bg-[#0B3B24] border border-[#166534] text-[#B08D57] text-[10px] font-bold uppercase tracking-wider rounded-md">
                Authentic Ethiopian Cuisine
              </span>
              {tableParam && (
                <span className="inline-block px-2.5 py-0.5 bg-[#DCFCE7] text-[#14532D] text-[10px] font-bold uppercase tracking-wider rounded-md">
                  Table #{tableParam} Identified
                </span>
              )}
            </div>
            <h1 className="text-2xl font-bold font-serif text-white">{restaurant.name}</h1>
            <p className="text-xs text-[#DCFCE7] mt-1 max-w-xs leading-relaxed">
              {restaurant.tagline}
            </p>
          </div>

          <div className="w-12 h-12 rounded-2xl bg-[#0B3B24] border border-[#166534] flex items-center justify-center flex-shrink-0 text-white shadow-sm">
            <Utensils className="w-6 h-6 text-[#DCFCE7]" />
          </div>
        </div>

        {/* Quick Table Service Action Bar */}
        <div className="mt-4 pt-3 border-t border-[#166534] flex items-center justify-between gap-2 text-xs">
          <div className="flex items-center gap-1.5 text-[11px] text-[#DCFCE7]">
            <MapPin className="w-3.5 h-3.5 text-[#B08D57]" />
            <span>Bole, Addis Ababa</span>
          </div>

          <div className="flex items-center gap-1.5">
            <button
              onClick={() => handleServiceRequest('Call Waiter')}
              className="px-2.5 py-1 bg-[#0B3B24] hover:bg-[#166534] border border-[#166534] text-[10px] font-semibold text-white rounded-lg transition flex items-center gap-1"
              title="Request Waiter Assistance"
            >
              <Bell className="w-3 h-3 text-[#B08D57]" />
              <span>Call Waiter</span>
            </button>
            <button
              onClick={() => handleServiceRequest('Request Bill')}
              className="px-2.5 py-1 bg-[#0B3B24] hover:bg-[#166534] border border-[#166534] text-[10px] font-semibold text-white rounded-lg transition"
            >
              Request Bill
            </button>
          </div>
        </div>

        {/* Notification Toast */}
        {serviceRequestSent && (
          <div className="mt-3 p-2 bg-[#0B3B24] border border-[#B08D57] rounded-xl text-center text-xs text-[#DCFCE7] flex items-center justify-center gap-1.5 animate-fadeIn">
            <CheckCircle2 className="w-3.5 h-3.5 text-[#B08D57]" />
            <span>{serviceRequestSent} sent to staff table dispatch!</span>
          </div>
        )}
      </div>

      {/* 2. Active Order Tracker Banner (If Order Placed) */}
      {activeOrder && (
        <div className="p-4 bg-[#0B3B24] text-white border-b border-[#166534] shadow-sm space-y-3">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <span className="w-2.5 h-2.5 rounded-full bg-[#B08D57] animate-ping"></span>
              <span className="text-xs font-bold font-serif text-white">Active Order: {activeOrder.orderId}</span>
            </div>
            <span className="text-[10px] font-mono text-[#DCFCE7]">{activeOrder.createdAt}</span>
          </div>

          {/* 4-Step Order Progress */}
          <div className="grid grid-cols-4 gap-1 text-center text-[9px] pt-1">
            <div className="p-1.5 rounded-lg bg-[#14532D] text-[#DCFCE7] font-bold border border-[#166534]">
              1. Received
            </div>
            <div className="p-1.5 rounded-lg bg-[#14532D] text-[#DCFCE7] font-bold border border-[#166534]">
              2. Confirmed
            </div>
            <div className="p-1.5 rounded-lg bg-white text-[#14532D] font-extrabold shadow-sm">
              3. Cooking (KDS)
            </div>
            <div className="p-1.5 rounded-lg bg-[#0B3B24] text-[#DCFCE7]/50 border border-[#166534]/50">
              4. Ready
            </div>
          </div>

          <div className="flex items-center justify-between text-xs text-[#DCFCE7] pt-1">
            <span>{activeOrder.items.length} items • {activeOrder.total} ETB</span>
            <span className="text-[10px] text-[#B08D57] font-bold">
              {activeOrder.orderType === 'DINE_IN' ? `Dine-In (Table #${activeOrder.tableNumber})` : activeOrder.orderType}
            </span>
          </div>
        </div>
      )}

      {/* 3. Search & Dietary Filter */}
      <div className="p-4 bg-white border-b border-slate-200 space-y-3 sticky top-12 z-10 shadow-sm">
        <div className="relative">
          <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-[#5F6B63]" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search dishes, ingredients, Shiro..."
            className="w-full pl-10 pr-4 py-2.5 bg-[#FAFAF7] border border-slate-200 rounded-xl text-xs sm:text-sm text-[#17201A] placeholder-[#5F6B63] focus:outline-none focus:ring-2 focus:ring-[#14532D]/20 focus:border-[#14532D] transition"
          />
          {searchQuery && (
            <button
              onClick={() => setSearchQuery('')}
              className="absolute right-3 top-1/2 -translate-y-1/2 p-1 text-slate-400 hover:text-slate-600"
            >
              <X className="w-3.5 h-3.5" />
            </button>
          )}
        </div>

        {/* Quick Fasting Toggle */}
        <div className="flex items-center justify-between pt-1">
          <span className="text-xs text-[#5F6B63] font-medium">Filter preferences:</span>
          <button
            onClick={() => setFastingOnly(!fastingOnly)}
            className={`px-3 py-1 rounded-full text-xs font-semibold border transition flex items-center gap-1.5 ${
              fastingOnly
                ? 'bg-[#14532D] text-white border-[#14532D]'
                : 'bg-[#FAFAF7] text-[#5F6B63] border-slate-200 hover:border-[#14532D]'
            }`}
          >
            <Salad className="w-3.5 h-3.5" />
            <span>Fasting / Vegan Only</span>
          </button>
        </div>
      </div>

      {/* 4. Category Scrolling Tabs */}
      <div className="bg-white border-b border-slate-200 px-4 py-2.5 flex gap-2 overflow-x-auto custom-scrollbar sticky top-[125px] z-10">
        <button
          onClick={() => setSelectedCategory('ALL')}
          className={`px-4 py-1.5 rounded-xl text-xs font-semibold whitespace-nowrap transition ${
            selectedCategory === 'ALL'
              ? 'bg-[#14532D] text-white shadow-sm'
              : 'bg-[#FAFAF7] text-[#5F6B63] border border-slate-200 hover:bg-[#DCFCE7] hover:text-[#14532D]'
          }`}
        >
          All Items ({restaurant.featuredItems.length})
        </button>

        {restaurant.categories.map((cat) => (
          <button
            key={cat.id}
            onClick={() => setSelectedCategory(cat.name)}
            className={`px-4 py-1.5 rounded-xl text-xs font-semibold whitespace-nowrap transition ${
              selectedCategory === cat.name
                ? 'bg-[#14532D] text-white shadow-sm'
                : 'bg-[#FAFAF7] text-[#5F6B63] border border-slate-200 hover:bg-[#DCFCE7] hover:text-[#14532D]'
            }`}
          >
            {cat.name}
          </button>
        ))}
      </div>

      {/* 5. Menu Dishes Grid / List with One-Tap Add to Cart */}
      <div className="p-4 space-y-3.5 flex-1 pb-24">
        <div className="flex items-center justify-between text-xs text-[#5F6B63] px-1 pb-1">
          <span className="font-semibold text-[#17201A]">
            {selectedCategory === 'ALL' ? 'All Dishes' : selectedCategory}
          </span>
          <span>{filteredItems.length} items found</span>
        </div>

        {filteredItems.length === 0 ? (
          <div className="p-10 bg-white rounded-2xl border border-slate-200 text-center space-y-3">
            <div className="w-12 h-12 rounded-xl bg-[#DCFCE7] text-[#14532D] flex items-center justify-center mx-auto">
              <Search className="w-6 h-6" />
            </div>
            <h4 className="text-sm font-bold text-[#14532D]">No dishes match your filter</h4>
            <p className="text-xs text-[#5F6B63]">Try clearing your search query or category filter.</p>
            <button
              onClick={() => { setSelectedCategory('ALL'); setSearchQuery(''); setFastingOnly(false); }}
              className="px-4 py-2 bg-[#14532D] text-white rounded-xl text-xs font-semibold"
            >
              Reset Filters
            </button>
          </div>
        ) : (
          filteredItems.map((item) => {
            const IconComponent = iconMap[item.iconName] || Utensils;
            const inCartItem = cart.find((ci) => ci.id === item.id);

            return (
              <div
                key={item.id}
                className="p-4 rounded-2xl border border-slate-200 hover:border-[#14532D] bg-white shadow-sm transition flex gap-3.5 group"
              >
                {/* Food Icon Frame */}
                <div
                  onClick={() => setActiveItemModal(item)}
                  className="w-20 h-20 rounded-xl bg-[#FAFAF7] border border-slate-100 group-hover:border-[#14532D]/30 flex-shrink-0 flex items-center justify-center relative overflow-hidden cursor-pointer"
                >
                  <div className="w-12 h-12 rounded-lg bg-[#DCFCE7] text-[#14532D] flex items-center justify-center group-hover:scale-105 transition">
                    <IconComponent className="w-6 h-6 text-[#14532D]" />
                  </div>
                </div>

                {/* Content Details */}
                <div className="flex-1 flex flex-col justify-between">
                  <div onClick={() => setActiveItemModal(item)} className="cursor-pointer">
                    <div className="flex items-center gap-1.5 mb-1">
                      {item.tag && (
                        <span className="px-2 py-0.5 bg-[#DCFCE7] text-[#14532D] text-[9px] font-bold rounded">
                          {item.tag}
                        </span>
                      )}
                      <span className="text-[10px] text-[#5F6B63] font-medium">
                        {item.prepTime}
                      </span>
                    </div>

                    <h3 className="text-sm font-bold text-[#14532D] font-serif group-hover:text-[#0B3B24] transition leading-tight">
                      {item.name}
                    </h3>

                    <p className="text-xs text-[#5F6B63] line-clamp-2 mt-1 leading-relaxed">
                      {item.description}
                    </p>
                  </div>

                  <div className="mt-3 flex items-center justify-between pt-2 border-t border-slate-100">
                    <span className="text-sm font-extrabold text-[#14532D]">
                      {item.price} {restaurant.currency}
                    </span>

                    {/* Add to Cart / Quantity Controller */}
                    {inCartItem ? (
                      <div className="flex items-center gap-2 bg-[#FAFAF7] border border-[#14532D] rounded-xl px-2 py-1">
                        <button
                          onClick={() => handleUpdateQuantity(item.id, -1)}
                          className="p-1 hover:bg-[#DCFCE7] text-[#14532D] rounded"
                        >
                          <Minus className="w-3.5 h-3.5" />
                        </button>
                        <span className="text-xs font-bold text-[#14532D] px-1">{inCartItem.quantity}</span>
                        <button
                          onClick={() => handleUpdateQuantity(item.id, 1)}
                          className="p-1 hover:bg-[#DCFCE7] text-[#14532D] rounded"
                        >
                          <Plus className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    ) : (
                      <button
                        onClick={() => handleAddToCart(item, 1)}
                        className="px-3.5 py-1.5 bg-[#14532D] hover:bg-[#0B3B24] text-white text-xs font-semibold rounded-xl shadow-sm transition flex items-center gap-1.5"
                      >
                        <Plus className="w-3.5 h-3.5" />
                        <span>Add</span>
                      </button>
                    )}
                  </div>
                </div>
              </div>
            );
          })
        )}
      </div>

      {/* 6. Floating Customer Cart Bar (When Items Added) */}
      {cart.length > 0 && !isCartOpen && !isCheckoutOpen && (
        <div className="fixed bottom-16 left-1/2 -translate-x-1/2 w-full max-w-md px-4 z-30 animate-slideUp">
          <div className="bg-[#14532D] text-white rounded-2xl p-3.5 shadow-lg border border-[#166534] flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-[#0B3B24] border border-[#166534] flex items-center justify-center text-white relative">
                <ShoppingBag className="w-5 h-5" />
                <span className="absolute -top-1.5 -right-1.5 w-5 h-5 rounded-full bg-[#B08D57] text-white text-[10px] font-bold flex items-center justify-center">
                  {totalItemsCount}
                </span>
              </div>
              <div>
                <p className="text-xs font-bold text-white font-serif">{cartTotal} {restaurant.currency}</p>
                <p className="text-[10px] text-[#DCFCE7]">{totalItemsCount} items in tray</p>
              </div>
            </div>

            <button
              onClick={() => setIsCartOpen(true)}
              className="px-5 py-2 bg-white text-[#14532D] hover:bg-[#FAFAF7] text-xs font-bold rounded-xl shadow-sm transition flex items-center gap-1.5"
            >
              <span>View Cart</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      )}

      {/* 7. Cart Drawer Sheet */}
      {isCartOpen && (
        <div
          className="fixed inset-0 z-50 bg-black/50 flex items-end sm:items-center justify-center p-0 sm:p-4 backdrop-blur-xs"
          onClick={() => setIsCartOpen(false)}
        >
          <div
            className="w-full max-w-md bg-white rounded-t-3xl sm:rounded-2xl p-6 space-y-5 max-h-[85vh] overflow-y-auto border border-slate-200 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex justify-between items-center pb-3 border-b border-slate-100">
              <div className="flex items-center gap-2">
                <ShoppingBag className="w-5 h-5 text-[#14532D]" />
                <h3 className="text-lg font-bold font-serif text-[#14532D]">Your Dining Order</h3>
              </div>
              <button
                onClick={() => setIsCartOpen(false)}
                className="p-1.5 rounded-full hover:bg-slate-100 text-slate-400 hover:text-slate-600 transition"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Cart Items List */}
            <div className="divide-y divide-slate-100 max-h-60 overflow-y-auto">
              {cart.map((ci) => (
                <div key={ci.id} className="py-3 flex items-center justify-between text-xs">
                  <div className="space-y-0.5">
                    <p className="font-bold text-[#17201A]">{ci.name}</p>
                    <p className="text-[#5F6B63] text-[11px]">
                      {ci.quantity} × {ci.price} = {ci.quantity * ci.price} {restaurant.currency}
                    </p>
                  </div>

                  <div className="flex items-center gap-2">
                    <button
                      onClick={() => handleUpdateQuantity(ci.id, -1)}
                      className="w-7 h-7 rounded-lg bg-[#FAFAF7] border border-slate-200 text-[#14532D] flex items-center justify-center hover:bg-[#DCFCE7]"
                    >
                      <Minus className="w-3.5 h-3.5" />
                    </button>
                    <span className="font-bold text-xs px-1">{ci.quantity}</span>
                    <button
                      onClick={() => handleUpdateQuantity(ci.id, 1)}
                      className="w-7 h-7 rounded-lg bg-[#FAFAF7] border border-slate-200 text-[#14532D] flex items-center justify-center hover:bg-[#DCFCE7]"
                    >
                      <Plus className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              ))}
            </div>

            {/* Order Price Breakdown */}
            <div className="pt-3 border-t border-slate-100 space-y-1.5 text-xs text-[#5F6B63]">
              <div className="flex justify-between">
                <span>Subtotal</span>
                <span>{cartSubtotal} {restaurant.currency}</span>
              </div>
              <div className="flex justify-between">
                <span>Service Charge (5%)</span>
                <span>{serviceFee} {restaurant.currency}</span>
              </div>
              <div className="flex justify-between text-sm font-extrabold text-[#14532D] pt-2 border-t border-slate-200">
                <span>Total Amount</span>
                <span>{cartTotal} {restaurant.currency}</span>
              </div>
            </div>

            {/* Action */}
            <button
              onClick={() => {
                setIsCartOpen(false);
                setIsCheckoutOpen(true);
              }}
              className="w-full py-3.5 bg-[#14532D] hover:bg-[#0B3B24] text-white text-xs font-bold rounded-xl shadow-sm transition flex items-center justify-center gap-2"
            >
              <span>Proceed to Guest Checkout</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      )}

      {/* 8. Guest Checkout Modal (No Registration Required) */}
      {isCheckoutOpen && (
        <div
          className="fixed inset-0 z-50 bg-black/50 flex items-end sm:items-center justify-center p-0 sm:p-4 backdrop-blur-xs"
          onClick={() => setIsCheckoutOpen(false)}
        >
          <div
            className="w-full max-w-md bg-white rounded-t-3xl sm:rounded-2xl p-6 space-y-5 max-h-[88vh] overflow-y-auto border border-slate-200 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex justify-between items-center pb-3 border-b border-slate-100">
              <div>
                <h3 className="text-lg font-bold font-serif text-[#14532D]">Guest Checkout</h3>
                <p className="text-[11px] text-[#5F6B63]">No account required • Instant kitchen order</p>
              </div>
              <button
                onClick={() => setIsCheckoutOpen(false)}
                className="p-1.5 rounded-full hover:bg-slate-100 text-slate-400 hover:text-slate-600 transition"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handlePlaceOrder} className="space-y-4 text-xs">
              {/* Order Type Tabs */}
              <div>
                <label className="block font-bold text-[#17201A] mb-1.5">Order Type</label>
                <div className="grid grid-cols-3 gap-2">
                  {[
                    { id: 'DINE_IN', label: 'Dine In' },
                    { id: 'TAKEAWAY', label: 'Takeaway' },
                    { id: 'DELIVERY', label: 'Delivery' },
                  ].map((t) => (
                    <button
                      type="button"
                      key={t.id}
                      onClick={() => setCheckoutData({ ...checkoutData, orderType: t.id })}
                      className={`py-2 rounded-xl font-bold border transition ${
                        checkoutData.orderType === t.id
                          ? 'bg-[#14532D] text-white border-[#14532D]'
                          : 'bg-[#FAFAF7] text-[#5F6B63] border-slate-200'
                      }`}
                    >
                      {t.label}
                    </button>
                  ))}
                </div>
              </div>

              {/* Dine In Table Number */}
              {checkoutData.orderType === 'DINE_IN' && (
                <div className="p-3 bg-[#DCFCE7] border border-[#166534]/20 rounded-xl flex items-center justify-between">
                  <span className="font-bold text-[#14532D]">Dining Table:</span>
                  <input
                    type="text"
                    required
                    value={checkoutData.tableNumber}
                    onChange={(e) => setCheckoutData({ ...checkoutData, tableNumber: e.target.value })}
                    placeholder="Table #"
                    className="w-20 px-2 py-1 bg-white border border-[#14532D]/30 rounded-lg text-center font-bold text-[#14532D]"
                  />
                </div>
              )}

              {/* Delivery Address */}
              {checkoutData.orderType === 'DELIVERY' && (
                <div>
                  <label className="block font-bold text-[#17201A] mb-1">Delivery Address</label>
                  <input
                    type="text"
                    required
                    value={checkoutData.deliveryAddress}
                    onChange={(e) => setCheckoutData({ ...checkoutData, deliveryAddress: e.target.value })}
                    placeholder="House / Street / Bole Sub-City"
                    className="w-full px-3.5 py-2.5 bg-[#FAFAF7] border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#14532D]"
                  />
                </div>
              )}

              {/* Name & Phone */}
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block font-bold text-[#17201A] mb-1">Your Name</label>
                  <input
                    type="text"
                    required
                    value={checkoutData.name}
                    onChange={(e) => setCheckoutData({ ...checkoutData, name: e.target.value })}
                    placeholder="Abebe B."
                    className="w-full px-3.5 py-2.5 bg-[#FAFAF7] border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#14532D]"
                  />
                </div>
                <div>
                  <label className="block font-bold text-[#17201A] mb-1">Phone Number</label>
                  <input
                    type="tel"
                    required
                    value={checkoutData.phone}
                    onChange={(e) => setCheckoutData({ ...checkoutData, phone: e.target.value })}
                    placeholder="+251 9..."
                    className="w-full px-3.5 py-2.5 bg-[#FAFAF7] border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#14532D]"
                  />
                </div>
              </div>

              {/* Payment Method */}
              <div>
                <label className="block font-bold text-[#17201A] mb-1.5">Payment Method</label>
                <div className="grid grid-cols-2 gap-2">
                  <button
                    type="button"
                    onClick={() => setCheckoutData({ ...checkoutData, paymentMethod: 'CASH' })}
                    className={`p-2.5 rounded-xl font-semibold border text-left flex items-center justify-between ${
                      checkoutData.paymentMethod === 'CASH'
                        ? 'bg-[#DCFCE7] border-[#14532D] text-[#14532D]'
                        : 'bg-[#FAFAF7] border-slate-200 text-[#5F6B63]'
                    }`}
                  >
                    <span>Cash on Service</span>
                    {checkoutData.paymentMethod === 'CASH' && <Check className="w-3.5 h-3.5" />}
                  </button>

                  <button
                    type="button"
                    onClick={() => setCheckoutData({ ...checkoutData, paymentMethod: 'TELEBIRR' })}
                    className={`p-2.5 rounded-xl font-semibold border text-left flex items-center justify-between ${
                      checkoutData.paymentMethod === 'TELEBIRR'
                        ? 'bg-[#DCFCE7] border-[#14532D] text-[#14532D]'
                        : 'bg-[#FAFAF7] border-slate-200 text-[#5F6B63]'
                    }`}
                  >
                    <span>Telebirr / CBE</span>
                    {checkoutData.paymentMethod === 'TELEBIRR' && <Check className="w-3.5 h-3.5" />}
                  </button>
                </div>
              </div>

              {/* Total & Submit */}
              <div className="pt-4 border-t border-slate-100 flex items-center justify-between">
                <div>
                  <span className="text-[10px] text-[#5F6B63] block">Total to Pay</span>
                  <span className="text-lg font-extrabold text-[#14532D]">{cartTotal} {restaurant.currency}</span>
                </div>

                <button
                  type="submit"
                  className="px-6 py-3 bg-[#14532D] hover:bg-[#0B3B24] text-white text-xs font-bold rounded-xl shadow-sm transition flex items-center gap-2"
                >
                  <span>Confirm & Send to Kitchen</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* 9. Food Item Details Modal */}
      {activeItemModal && (
        <div
          className="fixed inset-0 z-50 bg-black/50 flex items-end sm:items-center justify-center p-0 sm:p-4 backdrop-blur-xs"
          onClick={() => setActiveItemModal(null)}
        >
          <div
            className="w-full max-w-md bg-white rounded-t-3xl sm:rounded-2xl p-6 space-y-4 max-h-[85vh] overflow-y-auto border border-slate-200 shadow-xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex justify-between items-start">
              <div>
                <span className="px-2.5 py-1 rounded bg-[#DCFCE7] text-[#14532D] text-[10px] font-bold uppercase tracking-wider">
                  {activeItemModal.category}
                </span>
                <h3 className="text-xl font-bold font-serif text-[#14532D] mt-2">
                  {activeItemModal.name}
                </h3>
              </div>
              <button
                onClick={() => setActiveItemModal(null)}
                className="p-1.5 rounded-full hover:bg-slate-100 text-slate-400 hover:text-slate-600 transition"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Visual Frame */}
            <div className="h-40 rounded-2xl bg-[#FAFAF7] border border-slate-200 flex flex-col items-center justify-center text-center p-4">
              <div className="w-16 h-16 rounded-2xl bg-[#14532D] text-white flex items-center justify-center shadow-sm mb-2">
                <Utensils className="w-8 h-8 text-white" />
              </div>
              <p className="text-xs font-serif text-[#14532D] font-bold">Authentic Clay Pot Preparation</p>
              <p className="text-[11px] text-[#5F6B63]">Served with fresh 100% Teff Injera</p>
            </div>

            {/* Description */}
            <div className="space-y-1">
              <h4 className="text-xs font-bold text-[#17201A] uppercase tracking-wider">Description & Recipe</h4>
              <p className="text-xs text-[#5F6B63] leading-relaxed">
                {activeItemModal.description}
              </p>
            </div>

            {/* Price & Add to Cart Action */}
            <div className="pt-4 border-t border-slate-100 flex items-center justify-between">
              <div>
                <span className="text-[10px] text-[#5F6B63] uppercase font-bold block">Price</span>
                <span className="text-xl font-extrabold text-[#14532D]">
                  {activeItemModal.price} {restaurant.currency}
                </span>
              </div>

              <button
                onClick={() => handleAddToCart(activeItemModal, 1)}
                className="px-6 py-2.5 bg-[#14532D] hover:bg-[#0B3B24] text-white text-xs font-semibold rounded-xl transition flex items-center gap-1.5"
              >
                <ShoppingBag className="w-4 h-4" />
                <span>Add to Order</span>
              </button>
            </div>
          </div>
        </div>
      )}

    </div>
  );
};

export default PublicMenuPage;
