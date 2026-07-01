import React, { useState } from 'react';
import { X, ShieldCheck, CreditCard, ChevronRight, CheckCircle2, Ticket, Sparkles, Building, Phone, User, Landmark, HelpCircle } from 'lucide-react';
import { CartItem } from '../types';

interface CheckoutModalProps {
  isOpen: boolean;
  onClose: () => void;
  cartItems: CartItem[];
  onClearCart: () => void;
}

export default function CheckoutModal({ isOpen, onClose, cartItems, onClearCart }: CheckoutModalProps) {
  const [step, setStep] = useState<1 | 2 | 3>(1);
  const [formData, setFormData] = useState({
    fullName: '',
    phone: '',
    email: '',
    district: 'Srinagar',
    address: '',
    landmark: '',
    paymentMethod: 'cod', // 'cod' or 'card'
    cardNum: '',
    cardExpiry: '',
    cardCvv: '',
  });

  const [errors, setErrors] = useState<Record<string, string>>({});
  const [promoCode, setPromoCode] = useState('');
  const [discountApplied, setDiscountApplied] = useState(false);

  if (!isOpen) return null;

  const subtotal = cartItems.reduce((acc, item) => acc + item.product.price * item.quantity, 0);
  const shipping = subtotal > 150 ? 0 : 15;
  const discount = discountApplied ? subtotal * 0.1 : 0; // 10% coupon
  const total = subtotal + shipping - discount;

  const validateStep1 = () => {
    const errs: Record<string, string> = {};
    if (!formData.fullName.trim()) errs.fullName = 'Full Name is required';
    if (!formData.phone.trim()) errs.phone = 'Phone Number is required';
    else if (!/^\+?[\d\s-]{10,14}$/.test(formData.phone)) errs.phone = 'Please enter a valid phone number';
    if (!formData.address.trim()) errs.address = 'Delivery address is required';
    if (formData.email && !/\S+@\S+\.\S+/.test(formData.email)) errs.email = 'Invalid email format';
    
    setErrors(errs);
    return Object.keys(errs).length === 0;
  };

  const validateStep2 = () => {
    const errs: Record<string, string> = {};
    if (formData.paymentMethod === 'card') {
      if (!formData.cardNum.trim() || formData.cardNum.length < 16) errs.cardNum = '16-digit Card Number is required';
      if (!formData.cardExpiry.trim()) errs.cardExpiry = 'Expiry is required';
      if (!formData.cardCvv.trim() || formData.cardCvv.length < 3) errs.cardCvv = 'CVV is required';
    }
    setErrors(errs);
    return Object.keys(errs).length === 0;
  };

  const handleStep1Submit = (e: React.FormEvent) => {
    e.preventDefault();
    if (validateStep1()) {
      setStep(2);
    }
  };

  const handleStep2Submit = (e: React.FormEvent) => {
    e.preventDefault();
    if (validateStep2()) {
      setStep(3);
    }
  };

  const applyPromo = () => {
    if (promoCode.toUpperCase() === 'KASHMIR10') {
      setDiscountApplied(true);
    } else {
      alert('Invalid promo code. Try "KASHMIR10" for 10% off!');
    }
  };

  const handleSuccessFinish = () => {
    onClearCart();
    onClose();
    setStep(1);
    setFormData({
      fullName: '',
      phone: '',
      email: '',
      district: 'Srinagar',
      address: '',
      landmark: '',
      paymentMethod: 'cod',
      cardNum: '',
      cardExpiry: '',
      cardCvv: '',
    });
    setDiscountApplied(false);
    setPromoCode('');
  };

  const districts = [
    'Srinagar', 'Anantnag', 'Baramulla', 'Budgam', 'Ganderbal', 
    'Kulgam', 'Kupwara', 'Pulwama', 'Shopian', 'Bandipora'
  ];

  const orderNumber = (() => {
    const randomArray = new Uint32Array(1);
    crypto.getRandomValues(randomArray);
    return `KG-${100000 + (randomArray[0] % 900000)}`;
  })();

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 overflow-y-auto">
      {/* Backdrop */}
      <div className="fixed inset-0 bg-black/60 backdrop-blur-xs" onClick={onClose} />

      <div className="relative bg-white border border-gray-100 rounded-xl w-full max-w-2xl overflow-hidden shadow-2xl z-10 text-black flex flex-col max-h-[90vh]">
        
        {/* Header */}
        <div className="px-6 py-5 border-b border-blue-50 flex justify-between items-center bg-white">
          <div className="flex items-center gap-2">
            <ShieldCheck className="w-4.5 h-4.5 text-blue-600" />
            <h2 className="text-xs font-bold tracking-widest uppercase text-blue-900">
              {step === 3 ? 'Order Secured successfully' : `Secure Checkout — Step ${step} of 2`}
            </h2>
          </div>
          {step !== 3 && (
            <button
              onClick={onClose}
              className="p-1.5 bg-blue-50/50 hover:bg-blue-50 text-zinc-500 hover:text-blue-600 rounded-full transition-colors"
            >
              <X className="w-4 h-4" />
            </button>
          )}
        </div>

        {/* Form container */}
        <div className="p-6 overflow-y-auto flex-1 custom-scrollbar text-zinc-800">
          
          {/* STEP 1: DELIVERY INFO */}
          {step === 1 && (
            <form onSubmit={handleStep1Submit} className="space-y-4">
              <div className="bg-blue-50/50 border border-blue-100 p-3 rounded-sm mb-4 text-center">
                <span className="text-[10px] text-blue-700 font-bold uppercase tracking-wider">💡 Tip: Use promo code <span className="underline text-blue-600 font-black">KASHMIR10</span> to get an instant 10% off!</span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {/* Full Name */}
                <div className="space-y-1">
                  <label className="text-[10px] text-zinc-400 font-bold uppercase tracking-widest flex items-center gap-1">
                    <User className="w-3.5 h-3.5 text-zinc-400" /> Full Name *
                  </label>
                  <input
                    type="text"
                    required
                    value={formData.fullName}
                    onChange={(e) => setFormData({ ...formData, fullName: e.target.value })}
                    placeholder="Enter your full name"
                    className={`w-full bg-gray-50 border rounded-sm px-4 py-2 text-xs text-gray-900 placeholder-zinc-400 focus:outline-none focus:border-blue-500 ${
                      errors.fullName ? 'border-red-500' : 'border-gray-200'
                    }`}
                  />
                  {errors.fullName && <p className="text-[10px] text-red-500">{errors.fullName}</p>}
                </div>

                {/* Phone */}
                <div className="space-y-1">
                  <label className="text-[10px] text-zinc-400 font-bold uppercase tracking-widest flex items-center gap-1">
                    <Phone className="w-3.5 h-3.5 text-zinc-400" /> Kashmir Phone *
                  </label>
                  <input
                    type="tel"
                    required
                    value={formData.phone}
                    onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                    placeholder="+91 9906XXXXXX"
                    className={`w-full bg-gray-50 border rounded-sm px-4 py-2 text-xs text-gray-900 placeholder-zinc-400 focus:outline-none focus:border-blue-500 ${
                      errors.phone ? 'border-red-500' : 'border-gray-200'
                    }`}
                  />
                  {errors.phone && <p className="text-[10px] text-red-500">{errors.phone}</p>}
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {/* Email (Optional) */}
                <div className="space-y-1">
                  <label className="text-[10px] text-zinc-400 font-bold uppercase tracking-widest">Email Address (Optional)</label>
                  <input
                    type="email"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    placeholder="name@example.com"
                    className="w-full bg-gray-50 border border-gray-200 rounded-sm px-4 py-2 text-xs text-gray-900 placeholder-zinc-400 focus:outline-none focus:border-blue-500"
                  />
                  {errors.email && <p className="text-[10px] text-red-500">{errors.email}</p>}
                </div>

                {/* District */}
                <div className="space-y-1">
                  <label className="text-[10px] text-zinc-400 font-bold uppercase tracking-widest flex items-center gap-1">
                    <Landmark className="w-3.5 h-3.5 text-zinc-400" /> District *
                  </label>
                  <select
                    value={formData.district}
                    onChange={(e) => setFormData({ ...formData, district: e.target.value })}
                    className="w-full bg-gray-50 border border-gray-200 rounded-sm px-4 py-2 text-xs text-gray-900 focus:outline-none focus:border-blue-500"
                  >
                    {districts.map((d) => (
                      <option key={d} value={d} className="bg-white text-zinc-800">{d}</option>
                    ))}
                  </select>
                </div>
              </div>

              {/* Delivery Address */}
              <div className="space-y-1">
                <label className="text-[10px] text-zinc-400 font-bold uppercase tracking-widest flex items-center gap-1">
                  <Building className="w-3.5 h-3.5 text-zinc-400" /> Specific Address *
                </label>
                <textarea
                  required
                  rows={2}
                  value={formData.address}
                  onChange={(e) => setFormData({ ...formData, address: e.target.value })}
                  placeholder="Street, Mohalla, Block, House number/name"
                  className={`w-full bg-gray-50 border rounded-sm px-4 py-2 text-xs text-gray-900 placeholder-zinc-400 focus:outline-none focus:border-blue-500 ${
                    errors.address ? 'border-red-500' : 'border-gray-200'
                  }`}
                />
                {errors.address && <p className="text-[10px] text-red-500">{errors.address}</p>}
              </div>

              {/* Landmark */}
              <div className="space-y-1">
                <label className="text-[10px] text-zinc-400 font-bold uppercase tracking-widest">Landmark (Optional)</label>
                <input
                  type="text"
                  value={formData.landmark}
                  onChange={(e) => setFormData({ ...formData, landmark: e.target.value })}
                  placeholder="e.g. Near Khyber Hospital, Opposite Park"
                  className="w-full bg-gray-50 border border-gray-200 rounded-sm px-4 py-2 text-xs text-gray-900 placeholder-zinc-400 focus:outline-none focus:border-blue-500"
                />
              </div>

              {/* Coupon Row */}
              <div className="pt-4 border-t border-gray-100 flex gap-2">
                <input
                  type="text"
                  placeholder="PROMO CODE (KASHMIR10)"
                  value={promoCode}
                  onChange={(e) => setPromoCode(e.target.value)}
                  className="bg-gray-50 border border-blue-100 rounded-sm px-4 py-2 text-xs flex-1 text-zinc-800 uppercase focus:outline-none focus:border-blue-500"
                />
                <button
                  type="button"
                  onClick={applyPromo}
                  className="px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-sm button-text uppercase tracking-widest transition-all flex items-center gap-1 cursor-pointer"
                >
                  <Ticket className="w-3.5 h-3.5" />
                  Apply
                </button>
              </div>

              {/* Summary calculations card */}
              <div className="p-4 bg-gray-50 rounded-lg border border-gray-100 text-xs space-y-2 text-zinc-600">
                <div className="flex justify-between">
                  <span>Subtotal:</span>
                  <span className="text-zinc-900 font-medium">₦{subtotal.toLocaleString()}</span>
                </div>
                {discountApplied && (
                  <div className="flex justify-between text-green-600 font-bold">
                    <span>Discount (10% KASHMIR10):</span>
                    <span>-₦{discount.toLocaleString()}</span>
                  </div>
                )}
                <div className="flex justify-between">
                  <span>Express Shipping:</span>
                  <span className="text-zinc-900 font-medium">{shipping === 0 ? 'Free' : `₦${shipping}`}</span>
                </div>
                <div className="border-t border-gray-150 pt-2 flex justify-between text-xs font-bold text-black uppercase tracking-wider">
                  <span>Total Amount Payable:</span>
                  <span className="text-black font-black text-sm">₦{total.toLocaleString()}</span>
                </div>
              </div>

              {/* Next step button */}
              <button
                type="submit"
                className="w-full bg-blue-600 hover:bg-blue-700 text-white font-bold py-3 rounded-sm transition-all flex items-center justify-center gap-1.5 text-xs uppercase tracking-widest cursor-pointer"
              >
                <span>Select Payment Method</span>
                <ChevronRight className="w-4 h-4" />
              </button>
            </form>
          )}

          {/* STEP 2: PAYMENT METHOD */}
          {step === 2 && (
            <form onSubmit={handleStep2Submit} className="space-y-5 text-black">
              <div className="space-y-3">
                <p className="text-[10px] font-bold text-zinc-400 uppercase tracking-widest">Select secure payment option</p>

                {/* Cash On Delivery Option */}
                <label className={`flex items-center justify-between p-4 rounded-lg border cursor-pointer transition-all ${
                  formData.paymentMethod === 'cod' ? 'border-blue-500 bg-blue-50/10' : 'border-gray-200 bg-white'
                }`}>
                  <div className="flex items-center gap-3">
                    <input
                      type="radio"
                      name="paymentMethod"
                      value="cod"
                      checked={formData.paymentMethod === 'cod'}
                      onChange={() => setFormData({ ...formData, paymentMethod: 'cod' })}
                      className="accent-blue-600 w-4 h-4"
                    />
                    <div>
                      <p className="text-xs font-bold text-blue-900 uppercase tracking-wide">Cash On Delivery (COD)</p>
                      <p className="text-[11px] text-zinc-500 mt-0.5 leading-relaxed font-light font-sans">Pay in cash or UPI at your doorstep upon receipt of gadgets</p>
                    </div>
                  </div>
                  <span className="text-[9px] bg-blue-600 text-white px-2 py-0.5 rounded-sm font-bold uppercase tracking-wider">Recommended</span>
                </label>

                {/* Card Payment Option */}
                <label className={`flex items-center justify-between p-4 rounded-lg border cursor-pointer transition-all ${
                  formData.paymentMethod === 'card' ? 'border-blue-500 bg-blue-50/10' : 'border-gray-200 bg-white'
                }`}>
                  <div className="flex items-center gap-3">
                    <input
                      type="radio"
                      name="paymentMethod"
                      value="card"
                      checked={formData.paymentMethod === 'card'}
                      onChange={() => setFormData({ ...formData, paymentMethod: 'card' })}
                      className="accent-blue-600 w-4 h-4"
                    />
                    <div>
                      <p className="text-xs font-bold text-blue-900 uppercase tracking-wide">Credit / Debit Card</p>
                      <p className="text-[11px] text-zinc-500 mt-0.5 leading-relaxed font-light font-sans">Secure payment via instant merchant account</p>
                    </div>
                  </div>
                  <CreditCard className="w-5 h-5 text-zinc-400" />
                </label>
              </div>

              {/* Card Inputs - Only visible if Card payment is selected */}
              {formData.paymentMethod === 'card' && (
                <div className="p-4 bg-gray-50 border border-gray-150 rounded-lg space-y-3 animate-fade-in">
                  {/* Card Number */}
                  <div className="space-y-1">
                    <label className="text-[9px] text-zinc-400 font-bold uppercase tracking-widest">Card Number</label>
                    <input
                      type="text"
                      maxLength={16}
                      placeholder="4111 2222 3333 4444"
                      value={formData.cardNum}
                      onChange={(e) => setFormData({ ...formData, cardNum: e.target.value.replace(/\D/g, '') })}
                      className={`w-full bg-white border rounded-sm px-4 py-2 text-xs text-gray-900 focus:outline-none focus:border-blue-500 ${
                        errors.cardNum ? 'border-red-500' : 'border-gray-200'
                      }`}
                    />
                    {errors.cardNum && <p className="text-[10px] text-red-500">{errors.cardNum}</p>}
                  </div>

                  <div className="grid grid-cols-2 gap-3">
                    {/* Expiry */}
                    <div className="space-y-1">
                      <label className="text-[9px] text-zinc-400 font-bold uppercase tracking-widest">Expiry (MM/YY)</label>
                      <input
                        type="text"
                        placeholder="12/28"
                        maxLength={5}
                        value={formData.cardExpiry}
                        onChange={(e) => setFormData({ ...formData, cardExpiry: e.target.value })}
                        className={`w-full bg-white border rounded-sm px-4 py-2 text-xs text-gray-900 focus:outline-none focus:border-blue-500 ${
                          errors.cardExpiry ? 'border-red-500' : 'border-gray-200'
                        }`}
                      />
                      {errors.cardExpiry && <p className="text-[10px] text-red-500">{errors.cardExpiry}</p>}
                    </div>

                    {/* CVV */}
                    <div className="space-y-1">
                      <label className="text-[9px] text-zinc-400 font-bold uppercase tracking-widest">CVV Code</label>
                      <input
                        type="password"
                        maxLength={3}
                        placeholder="***"
                        value={formData.cardCvv}
                        onChange={(e) => setFormData({ ...formData, cardCvv: e.target.value.replace(/\D/g, '') })}
                        className={`w-full bg-white border rounded-sm px-4 py-2 text-xs text-gray-900 focus:outline-none focus:border-blue-500 ${
                          errors.cardCvv ? 'border-red-500' : 'border-gray-200'
                        }`}
                      />
                      {errors.cardCvv && <p className="text-[10px] text-red-500">{errors.cardCvv}</p>}
                    </div>
                  </div>
                </div>
              )}

              {/* Order total display */}
              <div className="p-4 bg-gray-50 rounded-lg border border-gray-150 text-xs">
                <div className="flex justify-between font-bold text-xs uppercase tracking-widest text-zinc-800">
                  <span>Grand Total to Pay:</span>
                  <span className="text-black text-sm font-black">₦{total.toLocaleString()}</span>
                </div>
              </div>

              {/* Buttons row */}
              <div className="flex gap-3 pt-2">
                <button
                  type="button"
                  onClick={() => setStep(1)}
                  className="px-6 py-3 border border-gray-200 text-zinc-500 hover:text-blue-600 rounded-sm text-xs font-bold uppercase tracking-widest transition-colors cursor-pointer"
                >
                  Back
                </button>
                <button
                  type="submit"
                  className="flex-1 bg-blue-600 hover:bg-blue-700 text-white font-bold py-3 rounded-sm transition-colors button-text uppercase tracking-widest shadow-sm cursor-pointer"
                >
                  <ShieldCheck className="w-4 h-4 inline-block mr-1.5 align-middle" />
                  <span className="align-middle">Secure Order ₦{total.toLocaleString()}</span>
                </button>
              </div>
            </form>
          )}

          {/* STEP 3: SUCCESS ORDER CONFIRMATION INVOICE */}
          {step === 3 && (
            <div className="text-center py-6 space-y-6 animate-scale-up text-black">
              <div className="w-16 h-16 bg-gray-50 border border-gray-150 rounded-full flex items-center justify-center mx-auto text-black animate-bounce">
                <CheckCircle2 className="w-10 h-10" />
              </div>

              <div>
                <span className="text-[9px] bg-blue-600 text-white px-3 py-1 rounded-sm uppercase tracking-widest font-bold inline-flex items-center gap-1 mb-2.5 shadow-sm">
                  <Sparkles className="w-3 h-3 text-white" /> Order Confirmed
                </span>
                <h3 className="text-xl font-bold text-zinc-950 tracking-tight">
                  Thank You, {formData.fullName.split(' ')[0]}!
                </h3>
                <p className="text-xs text-zinc-400 mt-1 max-w-[320px] mx-auto font-light leading-relaxed">
                  Your order has been safely registered at Kashmir-Gadgets. We are preparing your shipment!
                </p>
              </div>

              {/* Receipt Box */}
              <div className="bg-gray-50 border border-gray-100 rounded-xl p-5 text-left text-xs space-y-3.5 max-w-md mx-auto text-zinc-600">
                <div className="flex justify-between items-center pb-2.5 border-b border-gray-150">
                  <div>
                    <p className="text-[9px] text-zinc-400 font-bold uppercase tracking-widest">Order Reference</p>
                    <p className="text-sm font-bold text-zinc-900">{orderNumber}</p>
                  </div>
                  <div className="text-right">
                    <p className="text-[9px] text-zinc-400 font-bold uppercase tracking-widest">Payment Mode</p>
                    <p className="text-xs font-bold text-black uppercase">
                      {formData.paymentMethod === 'cod' ? 'Cash On Delivery' : 'Prepaid (Card)'}
                    </p>
                  </div>
                </div>

                <div className="space-y-1">
                  <p className="text-[9px] text-zinc-400 font-bold uppercase tracking-widest">Delivery Address</p>
                  <p className="text-zinc-700 font-medium leading-relaxed text-[11px]">
                    {formData.fullName}<br />
                    {formData.address}, {formData.landmark && `Landmark: ${formData.landmark}, `}
                    {formData.district}, Kashmir, IN<br />
                    Phone: {formData.phone}
                  </p>
                </div>

                <div className="border-t border-gray-150 pt-3 space-y-1">
                  <p className="text-[9px] text-zinc-400 font-bold uppercase tracking-widest mb-1.5">Purchased Accessories</p>
                  {cartItems.map((item) => (
                    <div key={item.product.id} className="flex justify-between text-zinc-600 font-light text-[11px]">
                      <span>{item.product.name} <span className="text-black font-semibold">x{item.quantity}</span></span>
                      <span>₦{(item.product.price * item.quantity).toLocaleString()}</span>
                    </div>
                  ))}
                </div>

                <div className="border-t border-blue-100 pt-3 flex justify-between font-bold text-xs uppercase tracking-widest text-blue-900 bg-blue-50/50 -mx-5 -mb-5 p-4 rounded-b-xl">
                  <span>Grand Invoice Total</span>
                  <span className="text-blue-950 font-black text-sm">₦{total.toLocaleString()}</span>
                </div>
              </div>

              {/* ETA Warning */}
              <div className="max-w-md mx-auto flex items-start gap-2.5 p-3 bg-blue-50/30 border border-blue-100 rounded-lg text-left text-xs text-zinc-600 leading-relaxed font-light">
                <HelpCircle className="w-4 h-4 text-blue-600 flex-shrink-0 mt-0.5" />
                <span>Our representative will call your phone (<span className="text-blue-900 font-bold">{formData.phone}</span>) within 4 hours to verify dispatch. Delivery will arrive in 24-48 hours.</span>
              </div>

              <button
                onClick={handleSuccessFinish}
                className="w-full max-w-md bg-blue-600 hover:bg-blue-700 text-white font-bold py-3 rounded-sm transition-all button-text uppercase tracking-widest cursor-pointer"
              >
                Complete & Empty Bag
              </button>
            </div>
          )}

        </div>

      </div>
    </div>
  );
}
