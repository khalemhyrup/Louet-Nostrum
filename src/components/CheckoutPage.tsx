import React, { useState, useEffect } from 'react';
import { useStore } from '../context/StoreContext';
import { Check, ShieldCheck, CreditCard, ChevronRight, ShoppingBag } from 'lucide-react';
import { supabase } from '../supabaseClient';

export const CheckoutPage: React.FC = () => {
  const { cart, clearCart, navigateTo, user } = useStore();

  const [step, setStep] = useState<1 | 2>(1); // 1: Shipping, 2: Payment
  const [success, setSuccess] = useState(false);
  const [orderId, setOrderId] = useState<string>('');

  // Shipping Form States
  const [fullName, setFullName] = useState(user?.full_name || '');
  const [email, setEmail] = useState(user?.email || '');

  // Auto-fill form fields when user profile loads or changes (e.g. after async auth load)
  useEffect(() => {
    if (user) {
      if (!fullName) setFullName(user.full_name || '');
      if (!email) setEmail(user.email || '');
    }
  }, [user]);
  const [phone, setPhone] = useState('');
  const [address, setAddress] = useState('');
  const [city, setCity] = useState('');
  const [postalCode, setPostalCode] = useState('');

  // Payment Form States
  const [cardNumber, setCardNumber] = useState('');
  const [expiry, setExpiry] = useState('');
  const [cvv, setCvv] = useState('');

  const subtotal = cart.reduce((total, item) => {
    const price = item.product?.price || 0;
    return total + (price * item.quantity);
  }, 0);

  const deliveryThreshold = 1500000;
  const deliveryFee = subtotal >= deliveryThreshold ? 0 : 50000;
  const totalAmount = subtotal + deliveryFee;

  const handleShippingSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!fullName || !email || !phone || !address || !city || !postalCode) return;
    setStep(2);
  };

  const handlePaymentSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!cardNumber || !expiry || !cvv) return;

    const generatedOrderId = `LN-${Math.floor(100000 + Math.random() * 900000)}`;
    setOrderId(generatedOrderId);

    // Save order in Supabase
    if (supabase) {
      try {
        const orderPayload: any = {
          email,
          full_name: fullName,
          address,
          city,
          postal_code: postalCode,
          phone,
          total_amount: totalAmount,
          status: 'completed'
        };

        // If user is logged in, attach their user_id
        if (user) {
          orderPayload.user_id = user.id;
        }

        const { data: orderData, error: orderErr } = await supabase
          .from('orders')
          .insert(orderPayload)
          .select()
          .single();

        if (orderErr) throw orderErr;

        if (orderData && cart.length > 0) {
          const orderItemsData = cart.map(item => ({
            order_id: orderData.id,
            product_id: item.product_id,
            size: item.size,
            quantity: item.quantity,
            price: item.product?.price || 0,
            color: item.color
          }));

          const { error: itemsErr } = await supabase
            .from('order_items')
            .insert(orderItemsData);

          if (itemsErr) throw itemsErr;
        }
      } catch (err) {
        console.warn('Could not save order history to database, proceeding locally:', err);
      }
    }

    // Success state
    setSuccess(true);
    clearCart();
  };

  if (success) {
    return (
      <div className="max-w-md mx-auto px-6 py-20 text-center space-y-6 flex flex-col items-center" id="checkout-success-view">
        <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center text-green-600">
          <Check size={32} />
        </div>
        <div className="space-y-2">
          <h2 className="text-2xl font-black italic uppercase">ORDER CONFIRMED!</h2>
          <p className="text-sm text-gray-500 font-medium">Thank you for your athletic purchase. Your order has been registered.</p>
        </div>

        <div className="bg-[#f5f5f5] rounded-xl p-5 border border-gray-100 w-full space-y-3 text-left text-xs font-semibold" id="receipt-details">
          <div className="flex justify-between border-b pb-2 border-gray-200">
            <span className="text-gray-500">Order Number</span>
            <span className="text-black">{orderId}</span>
          </div>
          <div className="flex justify-between border-b pb-2 border-gray-200">
            <span className="text-gray-500">Total Charged</span>
            <span className="text-black">Rp {totalAmount.toLocaleString('id-ID')}</span>
          </div>
          <div className="flex justify-between border-b pb-2 border-gray-200">
            <span className="text-gray-500">Delivery Address</span>
            <span className="text-black text-right max-w-[200px] truncate">{address}, {city}</span>
          </div>
          <div className="flex justify-between">
            <span className="text-gray-500">Estimated Delivery</span>
            <span className="text-green-600">3 - 5 Business Days</span>
          </div>
        </div>

        <button
          onClick={() => navigateTo('home')}
          className="bg-black text-white font-extrabold text-xs md:text-sm px-8 py-3.5 rounded-full cursor-pointer hover:bg-gray-800 transition-transform hover:scale-105"
          id="success-return-home-btn"
        >
          Continue Shopping
        </button>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-6 md:px-12 py-10 text-black" id="checkout-page">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12" id="checkout-main-grid">
        {/* LEFT COLUMN: MULTI-STEP CHECKOUT FORM (7 columns) */}
        <div className="lg:col-span-7 space-y-8" id="checkout-forms-section">
          {/* Checkout Steps Navigation */}
          <div className="flex items-center space-x-3 text-xs font-bold text-gray-500 uppercase border-b pb-4 border-gray-100" id="checkout-steps-indicator">
            <span className={step === 1 ? 'text-black font-extrabold' : ''}>1. Delivery Info</span>
            <ChevronRight size={14} className="text-gray-400" />
            <span className={step === 2 ? 'text-black font-extrabold' : ''}>2. Payment</span>
          </div>

          {/* STEP 1: SHIPPING INFORMATION FORM */}
          {step === 1 && (
            <form onSubmit={handleShippingSubmit} className="space-y-4" id="shipping-form">
              <h2 className="text-lg font-extrabold mb-4">Where should we send your new gear?</h2>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-1.5">
                  <label className="text-xs font-bold text-[#757575] uppercase">Full Name</label>
                  <input
                    type="text"
                    required
                    placeholder="Cristiano Ronaldo"
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    className="w-full bg-white border border-gray-200 rounded-lg py-2.5 px-4 text-xs font-semibold text-black focus:outline-none focus:border-black"
                    id="shipping-input-name"
                  />
                </div>
                <div className="space-y-1.5">
                  <label className="text-xs font-bold text-[#757575] uppercase">Email</label>
                  <input
                    type="email"
                    required
                    placeholder="cr7@cr7.com"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="w-full bg-white border border-gray-200 rounded-lg py-2.5 px-4 text-xs font-semibold text-black focus:outline-none focus:border-black"
                    id="shipping-input-email"
                  />
                </div>
              </div>

              <div className="space-y-1.5">
                <label className="text-xs font-bold text-[#757575] uppercase">Phone Number</label>
                <input
                  type="tel"
                  required
                  placeholder="+62 812-3456-7890"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  className="w-full bg-white border border-gray-200 rounded-lg py-2.5 px-4 text-xs font-semibold text-black focus:outline-none focus:border-black"
                  id="shipping-input-phone"
                />
              </div>

              <div className="space-y-1.5">
                <label className="text-xs font-bold text-[#757575] uppercase">Delivery Address</label>
                <input
                  type="text"
                  required
                  placeholder="Street name, Building No. 24, Apartment block"
                  value={address}
                  onChange={(e) => setAddress(e.target.value)}
                  className="w-full bg-white border border-gray-200 rounded-lg py-2.5 px-4 text-xs font-semibold text-black focus:outline-none focus:border-black"
                  id="shipping-input-address"
                />
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-1.5">
                  <label className="text-xs font-bold text-[#757575] uppercase">City</label>
                  <input
                    type="text"
                    required
                    placeholder="Jakarta"
                    value={city}
                    onChange={(e) => setCity(e.target.value)}
                    className="w-full bg-white border border-gray-200 rounded-lg py-2.5 px-4 text-xs font-semibold text-black focus:outline-none focus:border-black"
                    id="shipping-input-city"
                  />
                </div>
                <div className="space-y-1.5">
                  <label className="text-xs font-bold text-[#757575] uppercase">Postal Code</label>
                  <input
                    type="text"
                    required
                    placeholder="12345"
                    value={postalCode}
                    onChange={(e) => setPostalCode(e.target.value)}
                    className="w-full bg-white border border-gray-200 rounded-lg py-2.5 px-4 text-xs font-semibold text-black focus:outline-none focus:border-black"
                    id="shipping-input-postalcode"
                  />
                </div>
              </div>

              <button
                type="submit"
                className="w-full bg-black hover:bg-gray-800 text-white font-extrabold text-xs md:text-sm py-4 rounded-full cursor-pointer transition-colors mt-6"
                id="shipping-continue-btn"
              >
                Continue to Payment
              </button>
            </form>
          )}

          {/* STEP 2: SECURE PAYMENT METHOD */}
          {step === 2 && (
            <form onSubmit={handlePaymentSubmit} className="space-y-4" id="payment-form">
              <h2 className="text-lg font-extrabold mb-4">Enter secure credit card details</h2>

              {/* Visual Card Mockup */}
              <div className="bg-gradient-to-br from-black to-zinc-800 text-white rounded-xl p-5 shadow-lg space-y-6 border border-zinc-700 relative overflow-hidden" id="card-graphic-mock">
                <div className="flex justify-between items-center">
                  <span className="text-xs font-black italic tracking-widest">LOUET NOSTRUM</span>
                  <CreditCard size={24} className="text-zinc-400" />
                </div>
                <div className="text-base font-bold tracking-widest font-mono">
                  {cardNumber || '•••• •••• •••• ••••'}
                </div>
                <div className="flex justify-between text-xs font-mono">
                  <div>
                    <p className="text-[9px] text-zinc-500 uppercase">Cardholder</p>
                    <p className="font-bold">{fullName || 'Cristiano Ronaldo'}</p>
                  </div>
                  <div className="text-right">
                    <p className="text-[9px] text-zinc-500 uppercase">Expires</p>
                    <p className="font-bold">{expiry || 'MM/YY'}</p>
                  </div>
                </div>
              </div>

              <div className="space-y-1.5">
                <label className="text-xs font-bold text-[#757575] uppercase">Card Number</label>
                <input
                  type="text"
                  required
                  placeholder="4111 2222 3333 4444"
                  maxLength={19}
                  value={cardNumber}
                  onChange={(e) => setCardNumber(e.target.value)}
                  className="w-full bg-white border border-gray-200 rounded-lg py-2.5 px-4 text-xs font-semibold text-black focus:outline-none focus:border-black"
                  id="payment-input-cardnumber"
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-1.5">
                  <label className="text-xs font-bold text-[#757575] uppercase">Expiry Date</label>
                  <input
                    type="text"
                    required
                    placeholder="MM/YY"
                    maxLength={5}
                    value={expiry}
                    onChange={(e) => {
                      let val = e.target.value.replace(/\D/g, '');
                      if (val.length > 4) val = val.substring(0, 4);
                      if (val.length > 2) {
                        val = val.substring(0, 2) + '/' + val.substring(2);
                      }
                      setExpiry(val);
                    }}
                    className="w-full bg-white border border-gray-200 rounded-lg py-2.5 px-4 text-xs font-semibold text-black focus:outline-none focus:border-black"
                    id="payment-input-expiry"
                  />
                </div>
                <div className="space-y-1.5">
                  <label className="text-xs font-bold text-[#757575] uppercase">Secure CVV</label>
                  <input
                    type="password"
                    required
                    placeholder="•••"
                    maxLength={3}
                    value={cvv}
                    onChange={(e) => setCvv(e.target.value)}
                    className="w-full bg-white border border-gray-200 rounded-lg py-2.5 px-4 text-xs font-semibold text-black focus:outline-none focus:border-black"
                    id="payment-input-cvv"
                  />
                </div>
              </div>

              <div className="flex gap-4 pt-4">
                <button
                  type="button"
                  onClick={() => setStep(1)}
                  className="w-1/2 bg-white hover:bg-gray-50 text-black border border-gray-200 font-extrabold text-xs md:text-sm py-4 rounded-full cursor-pointer transition-colors"
                  id="payment-back-btn"
                >
                  Back to Delivery
                </button>
                <button
                  type="submit"
                  className="w-1/2 bg-black hover:bg-gray-800 text-white font-extrabold text-xs md:text-sm py-4 rounded-full cursor-pointer transition-colors shadow"
                  id="payment-place-order-btn"
                >
                  Place Order
                </button>
              </div>

              <div className="text-center text-[10px] text-gray-500 mt-4 flex items-center justify-center gap-1">
                <ShieldCheck size={12} className="text-green-600" />
                <span>Your transaction is encrypted securely by Vercel and SSL protocols.</span>
              </div>
            </form>
          )}
        </div>

        {/* RIGHT COLUMN: MINI ORDER SUMMARY VIEW (5 columns) */}
        <div className="lg:col-span-5" id="checkout-summary-section">
          <div className="bg-[#f9f9f9] rounded-2xl p-6 border border-gray-100 space-y-6 sticky top-6" id="checkout-sticky-summary">
            <h2 className="text-base font-extrabold tracking-tight">Order Summary</h2>

            {/* List mini products */}
            <div className="space-y-4 max-h-[300px] overflow-y-auto pr-2 divide-y divide-gray-100" id="checkout-summary-products">
              {cart.map((item, idx) => {
                const prod = item.product;
                if (!prod) return null;

                return (
                  <div 
                    key={item.id} 
                    className={`flex items-start gap-3 pt-4 ${idx === 0 ? 'pt-0' : ''}`}
                    id={`checkout-summary-row-${item.id}`}
                  >
                    <img 
                      src={prod.images[0]} 
                      alt={prod.name} 
                      className="w-12 h-12 object-cover rounded-md border bg-white"
                      referrerPolicy="no-referrer"
                    />
                    <div className="flex-1 min-w-0 text-xs font-semibold text-black">
                      <p className="truncate font-bold">{prod.name}</p>
                      <p className="text-[10px] text-gray-500">Qty: {item.quantity} | Size: {item.size}</p>
                      <p className="text-[10px] text-gray-500">Color: {item.color}</p>
                    </div>
                    <span className="text-xs font-bold">
                      Rp {(prod.price * item.quantity).toLocaleString('id-ID')}
                    </span>
                  </div>
                );
              })}
            </div>

            <div className="border-t border-gray-200 pt-4 space-y-3 text-xs font-semibold">
              <div className="flex justify-between text-[#757575]">
                <span>Subtotal</span>
                <span>Rp {subtotal.toLocaleString('id-ID')}</span>
              </div>
              <div className="flex justify-between text-[#757575]">
                <span>Delivery</span>
                <span>{deliveryFee === 0 ? 'Free' : `Rp ${deliveryFee.toLocaleString('id-ID')}`}</span>
              </div>
              <div className="flex justify-between text-[#757575] border-b pb-4">
                <span>Taxes</span>
                <span className="text-gray-400">Included</span>
              </div>
              <div className="flex justify-between text-sm font-extrabold text-black pt-2">
                <span>Total Amount</span>
                <span>Rp {totalAmount.toLocaleString('id-ID')}</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
