import React from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { CheckCircle2, Clock, ArrowLeft, ChefHat, UtensilsCrossed } from 'lucide-react';
import { useCustomerCart } from '../context/CustomerCartContext';

const STATUS_STEPS = [
  { key: 'RECEIVED', label: 'Order Received', desc: 'Your order has been placed' },
  { key: 'CONFIRMED', label: 'Confirmed', desc: 'Restaurant confirmed your order' },
  { key: 'PREPARING', label: 'Preparing', desc: 'Kitchen is cooking your food' },
  { key: 'READY', label: 'Ready', desc: 'Your order is ready' },
  { key: 'COMPLETED', label: 'Served', desc: 'Enjoy your meal!' },
];

const OrderConfirmationPage = () => {
  const { slug, orderId } = useParams();
  const { getOrder } = useCustomerCart();
  const navigate = useNavigate();

  const order = getOrder(orderId);

  if (!order) {
    return (
      <div className="min-h-[60vh] flex flex-col items-center justify-center gap-4 px-6 text-center">
        <div className="w-14 h-14 rounded-2xl bg-[#DCFCE7] flex items-center justify-center">
          <ChefHat className="w-7 h-7 text-[#14532D]" />
        </div>
        <div>
          <h2 className="text-lg font-bold font-serif text-[#14532D]">Order not found</h2>
          <p className="text-xs text-[#5F6B63] mt-1">This order may have expired from your session.</p>
        </div>
        <Link
          to={`/menu/${slug}`}
          className="px-5 py-2.5 bg-[#14532D] text-white text-xs font-semibold rounded-xl"
        >
          Back to Menu
        </Link>
      </div>
    );
  }

  const currentStepIndex = STATUS_STEPS.findIndex((s) => s.key === order.status);

  return (
    <div className="p-4 pb-12 space-y-5">

      {/* Confirmation Banner */}
      <div className="mt-2 p-6 bg-[#14532D] rounded-3xl text-white text-center space-y-2 border border-[#166534]">
        <div className="w-14 h-14 rounded-2xl bg-[#0B3B24] border border-[#166534] flex items-center justify-center mx-auto">
          <CheckCircle2 className="w-7 h-7 text-[#DCFCE7]" />
        </div>
        <h1 className="text-2xl font-bold font-serif">Order Confirmed!</h1>
        <p className="text-xs text-[#DCFCE7]">
          Thank you, {order.customerName}. Your order has been sent to the kitchen.
        </p>
        <div className="inline-block px-3 py-1 bg-[#0B3B24] border border-[#166534] rounded-lg text-[#B08D57] text-xs font-bold">
          Order {order.orderId}
        </div>
      </div>

      {/* Order Status Progress */}
      <div className="bg-white rounded-2xl border border-slate-200 p-5 space-y-4">
        <div className="flex items-center gap-2">
          <Clock className="w-4 h-4 text-[#14532D]" />
          <h2 className="text-sm font-bold text-[#14532D] font-serif">Live Order Status</h2>
        </div>

        <div className="space-y-0">
          {STATUS_STEPS.map((step, idx) => {
            const isCompleted = idx < currentStepIndex;
            const isCurrent = idx === currentStepIndex;
            const isPending = idx > currentStepIndex;

            return (
              <div key={step.key} className="flex gap-3">
                {/* Spine */}
                <div className="flex flex-col items-center">
                  <div
                    className={`w-6 h-6 rounded-full flex items-center justify-center flex-shrink-0 border-2 transition ${
                      isCompleted
                        ? 'bg-[#14532D] border-[#14532D]'
                        : isCurrent
                        ? 'bg-white border-[#14532D]'
                        : 'bg-white border-slate-200'
                    }`}
                  >
                    {isCompleted && (
                      <CheckCircle2 className="w-3.5 h-3.5 text-white" />
                    )}
                    {isCurrent && (
                      <span className="w-2.5 h-2.5 rounded-full bg-[#14532D] animate-pulse block" />
                    )}
                  </div>
                  {idx < STATUS_STEPS.length - 1 && (
                    <div className={`w-0.5 h-8 mt-1 ${isCompleted ? 'bg-[#14532D]' : 'bg-slate-200'}`} />
                  )}
                </div>

                {/* Content */}
                <div className="pb-6 flex-1 pt-0.5">
                  <p
                    className={`text-xs font-bold ${
                      isCurrent ? 'text-[#14532D]' : isCompleted ? 'text-[#5F6B63]' : 'text-slate-400'
                    }`}
                  >
                    {step.label}
                    {isCurrent && (
                      <span className="ml-2 text-[9px] font-bold text-[#B08D57] uppercase tracking-wide">
                        Current
                      </span>
                    )}
                  </p>
                  <p className={`text-[10px] mt-0.5 ${isCurrent || isCompleted ? 'text-[#5F6B63]' : 'text-slate-300'}`}>
                    {step.desc}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Order Details */}
      <div className="bg-white rounded-2xl border border-slate-200 p-5 space-y-3">
        <h2 className="text-xs font-bold text-[#17201A] uppercase tracking-wider">Order Details</h2>

        <div className="space-y-2.5">
          {order.items.map((item) => (
            <div key={item.id} className="flex items-center gap-2.5 text-xs">
              <div className="w-8 h-8 rounded-lg bg-[#DCFCE7] flex items-center justify-center flex-shrink-0">
                <UtensilsCrossed className="w-4 h-4 text-[#14532D]" />
              </div>
              <span className="flex-1 font-medium text-[#17201A]">
                {item.quantity}× {item.name}
              </span>
              <span className="font-bold text-[#14532D]">{item.price * item.quantity} ETB</span>
            </div>
          ))}
        </div>

        <div className="pt-3 border-t border-slate-100 space-y-1 text-xs text-[#5F6B63]">
          <div className="flex justify-between">
            <span>Subtotal</span>
            <span>{order.subtotal} ETB</span>
          </div>
          <div className="flex justify-between">
            <span>Service Charge</span>
            <span>{order.serviceFee} ETB</span>
          </div>
          {order.deliveryFee > 0 && (
            <div className="flex justify-between">
              <span>Delivery Fee</span>
              <span>{order.deliveryFee} ETB</span>
            </div>
          )}
          <div className="flex justify-between text-sm font-extrabold text-[#14532D] pt-2 border-t border-slate-100">
            <span>Total</span>
            <span>{order.total} ETB</span>
          </div>
        </div>

        <div className="pt-2 grid grid-cols-2 gap-2 text-[10px] text-[#5F6B63]">
          <div>
            <span className="font-bold text-[#17201A] block">Order Type</span>
            <span>{order.orderType.replace('_', ' ')}</span>
          </div>
          {order.tableNumber && (
            <div>
              <span className="font-bold text-[#17201A] block">Table</span>
              <span>#{order.tableNumber}</span>
            </div>
          )}
          <div>
            <span className="font-bold text-[#17201A] block">Payment</span>
            <span>{order.paymentMethod === 'CASH' ? 'Cash on Service' : 'Mobile Payment'}</span>
          </div>
          <div>
            <span className="font-bold text-[#17201A] block">Placed At</span>
            <span>{order.createdAt}</span>
          </div>
        </div>
      </div>

      {/* Back to Menu */}
      <Link
        to={`/menu/${slug}`}
        className="w-full py-3.5 bg-[#FAFAF7] hover:bg-[#DCFCE7] border border-slate-200 hover:border-[#14532D] text-[#14532D] text-xs font-bold rounded-2xl transition flex items-center justify-center gap-2"
      >
        <ArrowLeft className="w-4 h-4" />
        Back to Menu
      </Link>
    </div>
  );
};

export default OrderConfirmationPage;
