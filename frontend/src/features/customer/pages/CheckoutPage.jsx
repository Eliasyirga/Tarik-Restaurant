import React, { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { ArrowLeft, ArrowRight, Check, MapPin, Package, Bike, UtensilsCrossed } from 'lucide-react';
import { useCustomerCart } from '../context/CustomerCartContext';

const ORDER_TYPES = [
  { id: 'DINE_IN', label: 'Dine In', icon: UtensilsCrossed, desc: 'Eat at the restaurant' },
  { id: 'TAKEAWAY', label: 'Take Away', icon: Package, desc: 'Pick up and go' },
  { id: 'DELIVERY', label: 'Delivery', icon: Bike, desc: 'Delivered to your address' },
];

const PAYMENT_METHODS = [
  { id: 'CASH', label: 'Cash on Service' },
  { id: 'TELEBIRR', label: 'Telebirr / CBE Birr' },
];

const CheckoutPage = () => {
  const { slug } = useParams();
  const navigate = useNavigate();
  const { subtotal, serviceFee, placeOrder, tableNumber, cart } = useCustomerCart();

  const [form, setForm] = useState({
    name: '',
    phone: '',
    email: '',
    orderType: tableNumber ? 'DINE_IN' : 'DINE_IN',
    customTable: tableNumber || '',
    deliveryAddress: '',
    paymentMethod: 'CASH',
    notes: '',
  });

  const [errors, setErrors] = useState({});

  const set = (key, val) => setForm((f) => ({ ...f, [key]: val }));

  const deliveryFee = form.orderType === 'DELIVERY' ? 50 : 0;
  const total = subtotal + serviceFee + deliveryFee;

  const validate = () => {
    const e = {};
    if (!form.name.trim()) e.name = 'Name is required';
    if (!form.phone.trim()) e.phone = 'Phone number is required';
    if (form.orderType === 'DELIVERY' && !form.deliveryAddress.trim())
      e.deliveryAddress = 'Delivery address is required';
    if (form.orderType === 'DINE_IN' && !form.customTable.trim())
      e.customTable = 'Table number is required';
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!validate()) return;
    const order = placeOrder({ ...form });
    navigate(`/menu/${slug}/order/${order.orderId}`);
  };

  if (cart.length === 0) {
    return (
      <div className="min-h-[60vh] flex flex-col items-center justify-center gap-4 px-6 text-center">
        <p className="text-sm text-[#5F6B63]">Your cart is empty.</p>
        <button
          onClick={() => navigate(`/menu/${slug}`)}
          className="px-5 py-2.5 bg-[#14532D] text-white text-xs font-semibold rounded-xl"
        >
          Back to Menu
        </button>
      </div>
    );
  }

  return (
    <div className="p-4 pb-12 space-y-6">

      {/* Page Header */}
      <div className="flex items-center gap-3 pt-2">
        <button
          onClick={() => navigate(-1)}
          className="p-2 rounded-xl hover:bg-slate-100 text-[#5F6B63] hover:text-[#14532D] transition"
        >
          <ArrowLeft className="w-4 h-4" />
        </button>
        <div>
          <h1 className="text-xl font-bold font-serif text-[#14532D]">Guest Checkout</h1>
          <p className="text-xs text-[#5F6B63]">No account required</p>
        </div>
      </div>

      <form onSubmit={handleSubmit} className="space-y-6">

        {/* Order Type */}
        <div className="bg-white rounded-2xl border border-slate-200 p-5 space-y-3">
          <h2 className="text-xs font-bold text-[#17201A] uppercase tracking-wider">Order Type</h2>
          <div className="grid grid-cols-3 gap-2">
            {ORDER_TYPES.map((t) => (
              <button
                type="button"
                key={t.id}
                onClick={() => set('orderType', t.id)}
                className={`p-3 rounded-xl border text-left transition duration-150 ${
                  form.orderType === t.id
                    ? 'bg-[#14532D] text-white border-[#14532D]'
                    : 'bg-[#FAFAF7] text-[#5F6B63] border-slate-200 hover:border-[#14532D]'
                }`}
              >
                <t.icon className={`w-4 h-4 mb-1.5 ${form.orderType === t.id ? 'text-[#DCFCE7]' : 'text-[#14532D]'}`} />
                <p className="text-[11px] font-bold leading-tight">{t.label}</p>
                <p className={`text-[9px] mt-0.5 leading-tight ${form.orderType === t.id ? 'text-[#DCFCE7]' : 'text-[#5F6B63]'}`}>{t.desc}</p>
              </button>
            ))}
          </div>

          {/* Dine-In Table */}
          {form.orderType === 'DINE_IN' && (
            <div className="pt-2">
              {tableNumber ? (
                <div className="p-3 bg-[#DCFCE7] border border-[#166534]/20 rounded-xl flex items-center gap-2 text-xs">
                  <Check className="w-4 h-4 text-[#14532D]" />
                  <span className="font-bold text-[#14532D]">
                    Dining at Table #{tableNumber} — auto-detected from QR
                  </span>
                </div>
              ) : (
                <div>
                  <label className="text-xs font-bold text-[#17201A] block mb-1">Table Number</label>
                  <input
                    type="text"
                    value={form.customTable}
                    onChange={(e) => set('customTable', e.target.value)}
                    placeholder="e.g. 5, 12, A2"
                    className={`w-full px-3.5 py-2.5 bg-[#FAFAF7] border rounded-xl text-xs focus:outline-none focus:ring-2 focus:ring-[#14532D]/20 focus:border-[#14532D] ${errors.customTable ? 'border-red-400' : 'border-slate-200'}`}
                  />
                  {errors.customTable && <p className="text-[10px] text-red-500 mt-1">{errors.customTable}</p>}
                </div>
              )}
            </div>
          )}

          {/* Delivery Address */}
          {form.orderType === 'DELIVERY' && (
            <div className="pt-2 space-y-1">
              <label className="text-xs font-bold text-[#17201A] flex items-center gap-1.5">
                <MapPin className="w-3.5 h-3.5 text-[#14532D]" /> Delivery Address
              </label>
              <input
                type="text"
                value={form.deliveryAddress}
                onChange={(e) => set('deliveryAddress', e.target.value)}
                placeholder="House number, Street, Sub-City..."
                className={`w-full px-3.5 py-2.5 bg-[#FAFAF7] border rounded-xl text-xs focus:outline-none focus:ring-2 focus:ring-[#14532D]/20 focus:border-[#14532D] ${errors.deliveryAddress ? 'border-red-400' : 'border-slate-200'}`}
              />
              {errors.deliveryAddress && <p className="text-[10px] text-red-500 mt-1">{errors.deliveryAddress}</p>}
              <p className="text-[10px] text-[#5F6B63]">Delivery fee: 50 ETB</p>
            </div>
          )}
        </div>

        {/* Customer Info */}
        <div className="bg-white rounded-2xl border border-slate-200 p-5 space-y-4">
          <h2 className="text-xs font-bold text-[#17201A] uppercase tracking-wider">Your Information</h2>

          <div className="space-y-1">
            <label className="text-xs font-bold text-[#17201A] block">Full Name</label>
            <input
              type="text"
              value={form.name}
              onChange={(e) => set('name', e.target.value)}
              placeholder="Abebe Girma"
              className={`w-full px-3.5 py-2.5 bg-[#FAFAF7] border rounded-xl text-xs focus:outline-none focus:ring-2 focus:ring-[#14532D]/20 focus:border-[#14532D] ${errors.name ? 'border-red-400' : 'border-slate-200'}`}
            />
            {errors.name && <p className="text-[10px] text-red-500">{errors.name}</p>}
          </div>

          <div className="space-y-1">
            <label className="text-xs font-bold text-[#17201A] block">Phone Number</label>
            <input
              type="tel"
              value={form.phone}
              onChange={(e) => set('phone', e.target.value)}
              placeholder="+251 9..."
              className={`w-full px-3.5 py-2.5 bg-[#FAFAF7] border rounded-xl text-xs focus:outline-none focus:ring-2 focus:ring-[#14532D]/20 focus:border-[#14532D] ${errors.phone ? 'border-red-400' : 'border-slate-200'}`}
            />
            {errors.phone && <p className="text-[10px] text-red-500">{errors.phone}</p>}
          </div>

          <div className="space-y-1">
            <label className="text-xs font-bold text-[#17201A] block">
              Email <span className="text-[#5F6B63] font-normal">(Optional)</span>
            </label>
            <input
              type="email"
              value={form.email}
              onChange={(e) => set('email', e.target.value)}
              placeholder="email@example.com"
              className="w-full px-3.5 py-2.5 bg-[#FAFAF7] border border-slate-200 rounded-xl text-xs focus:outline-none focus:ring-2 focus:ring-[#14532D]/20 focus:border-[#14532D]"
            />
          </div>

          <div className="space-y-1">
            <label className="text-xs font-bold text-[#17201A] block">
              Special Instructions <span className="text-[#5F6B63] font-normal">(Optional)</span>
            </label>
            <input
              type="text"
              value={form.notes}
              onChange={(e) => set('notes', e.target.value)}
              placeholder="Allergy info, special requests..."
              className="w-full px-3.5 py-2.5 bg-[#FAFAF7] border border-slate-200 rounded-xl text-xs focus:outline-none focus:ring-2 focus:ring-[#14532D]/20 focus:border-[#14532D]"
            />
          </div>
        </div>

        {/* Payment Method */}
        <div className="bg-white rounded-2xl border border-slate-200 p-5 space-y-3">
          <h2 className="text-xs font-bold text-[#17201A] uppercase tracking-wider">Payment Method</h2>
          <div className="grid grid-cols-2 gap-2">
            {PAYMENT_METHODS.map((pm) => (
              <button
                type="button"
                key={pm.id}
                onClick={() => set('paymentMethod', pm.id)}
                className={`p-3.5 rounded-xl border font-semibold text-xs text-left flex items-center justify-between transition duration-150 ${
                  form.paymentMethod === pm.id
                    ? 'bg-[#DCFCE7] border-[#14532D] text-[#14532D]'
                    : 'bg-[#FAFAF7] border-slate-200 text-[#5F6B63]'
                }`}
              >
                <span>{pm.label}</span>
                {form.paymentMethod === pm.id && <Check className="w-3.5 h-3.5 flex-shrink-0" />}
              </button>
            ))}
          </div>
        </div>

        {/* Order Summary & Submit */}
        <div className="bg-white rounded-2xl border border-slate-200 p-5 space-y-4">
          <h2 className="text-xs font-bold text-[#17201A] uppercase tracking-wider">Order Summary</h2>
          <div className="space-y-1.5 text-xs text-[#5F6B63]">
            <div className="flex justify-between">
              <span>Subtotal ({cart.reduce((s, i) => s + i.quantity, 0)} items)</span>
              <span>{subtotal} ETB</span>
            </div>
            <div className="flex justify-between">
              <span>Service Charge</span>
              <span>{serviceFee} ETB</span>
            </div>
            {deliveryFee > 0 && (
              <div className="flex justify-between">
                <span>Delivery Fee</span>
                <span>{deliveryFee} ETB</span>
              </div>
            )}
            <div className="pt-2 border-t border-slate-100 flex justify-between text-sm font-extrabold text-[#14532D]">
              <span>Total to Pay</span>
              <span>{total} ETB</span>
            </div>
          </div>

          <button
            type="submit"
            className="w-full py-4 bg-[#14532D] hover:bg-[#0B3B24] active:bg-[#0B3B24] text-white text-sm font-bold rounded-2xl shadow-xs transition flex items-center justify-center gap-2"
          >
            <span>Place Order • {total} ETB</span>
            <ArrowRight className="w-4 h-4" />
          </button>
          <p className="text-center text-[10px] text-[#5F6B63]">
            No account required. Your order is sent directly to the kitchen.
          </p>
        </div>

      </form>
    </div>
  );
};

export default CheckoutPage;
