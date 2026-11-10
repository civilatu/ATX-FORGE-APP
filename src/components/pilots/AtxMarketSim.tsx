'use client';

import React, { useState } from 'react';
import {
  ShoppingBag,
  ShoppingCart,
  Star,
  Check,
  Plus,
  Minus,
  Trash2,
  X,
  CreditCard,
  Tag,
} from 'lucide-react';

interface Product {
  id: string;
  title: string;
  vendor: string;
  price: number;
  rating: number;
  category: string;
}

const PRODUCTS: Product[] = [
  { id: 'p1', title: 'AeroPulse Active Noise-Cancelling Headphones', vendor: 'SoundCrafters Inc', price: 179.99, rating: 4.8, category: 'Electronics' },
  { id: 'p2', title: 'Ergonomic Mechanical Bamboo Keyboard', vendor: 'DeskCraft Studio', price: 119.5, rating: 4.9, category: 'Peripherals' },
  { id: 'p3', title: 'Precision CNC Aluminum Laptop Stand', vendor: 'ForgeWork Gear', price: 59.0, rating: 4.7, category: 'Accessories' },
  { id: 'p4', title: 'Smart 4K Wireless Presentation Hub', vendor: 'Apex Connect', price: 249.0, rating: 4.6, category: 'Office Tech' },
];

export const AtxMarketSim: React.FC = () => {
  const [cart, setCart] = useState<Record<string, number>>({});
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [selectedCat, setSelectedCat] = useState('All');
  const [coupon, setCoupon] = useState('');
  const [discountPercent, setDiscountPercent] = useState(0);

  const cartItemCount = Object.values(cart).reduce((a, b) => a + b, 0);

  const handleAddToCart = (id: string) => {
    setCart((prev) => ({ ...prev, [id]: (prev[id] || 0) + 1 }));
  };

  const handleUpdateQty = (id: string, delta: number) => {
    setCart((prev) => {
      const current = prev[id] || 0;
      const next = current + delta;
      if (next <= 0) {
        const copy = { ...prev };
        delete copy[id];
        return copy;
      }
      return { ...prev, [id]: next };
    });
  };

  const calculateSubtotal = () => {
    return Object.entries(cart).reduce((sum, [id, qty]) => {
      const prod = PRODUCTS.find((p) => p.id === id);
      return sum + (prod ? prod.price * qty : 0);
    }, 0);
  };

  const applyCoupon = () => {
    if (coupon.toUpperCase() === 'FORGE20') {
      setDiscountPercent(20);
    } else {
      alert('Invalid code. Try "FORGE20" for 20% off!');
    }
  };

  const subtotal = calculateSubtotal();
  const discount = (subtotal * discountPercent) / 100;
  const total = subtotal - discount;

  return (
    <div className="w-full max-w-4xl mx-auto bg-slate-900 border border-slate-800 rounded-2xl overflow-hidden shadow-2xl text-slate-100 font-sans relative">
      {/* Marketplace Header */}
      <div className="bg-slate-950 px-6 py-4 border-b border-slate-800 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 rounded-xl bg-emerald-600 flex items-center justify-center text-white font-bold shadow-md">
            M
          </div>
          <div>
            <h2 className="font-bold text-base text-white tracking-tight">ATX Market</h2>
            <p className="text-xs text-slate-400">Multi-Vendor Verified Digital Marketplace</p>
          </div>
        </div>

        <button
          onClick={() => setIsCartOpen(true)}
          className="relative flex items-center gap-2 px-3.5 py-2 rounded-xl bg-slate-900 hover:bg-slate-800 border border-slate-800 text-xs font-semibold text-slate-200 transition-all"
        >
          <ShoppingCart className="w-4 h-4 text-emerald-400" />
          <span>Cart</span>
          {cartItemCount > 0 && (
            <span className="w-5 h-5 rounded-full bg-emerald-500 text-white font-bold text-[10px] flex items-center justify-center">
              {cartItemCount}
            </span>
          )}
        </button>
      </div>

      {/* Catalog */}
      <div className="p-6 md:p-8 space-y-6">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {PRODUCTS.map((prod) => (
            <div
              key={prod.id}
              className="p-5 rounded-xl bg-slate-950/70 border border-slate-800/80 hover:border-emerald-500/40 transition-all flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between text-[11px] text-slate-400 mb-1">
                  <span>{prod.vendor}</span>
                  <span className="flex items-center gap-1 text-amber-400">
                    <Star className="w-3 h-3 fill-amber-400" /> {prod.rating}
                  </span>
                </div>
                <h3 className="font-bold text-white text-sm leading-snug">{prod.title}</h3>
                <div className="mt-2 text-base font-extrabold text-emerald-400">
                  ${prod.price.toFixed(2)} USD
                </div>
              </div>

              <div className="mt-4 pt-3 border-t border-slate-800/80 flex items-center justify-between">
                <span className="text-[10px] px-2 py-0.5 rounded bg-slate-900 text-slate-400">
                  {prod.category}
                </span>
                <button
                  onClick={() => handleAddToCart(prod.id)}
                  className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-semibold transition-colors"
                >
                  <Plus className="w-3.5 h-3.5" />
                  <span>Add to Cart</span>
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Slide-over Cart Drawer */}
      {isCartOpen && (
        <div className="absolute inset-0 z-30 bg-slate-950/90 backdrop-blur-sm p-6 flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between border-b border-slate-800 pb-3 mb-4">
              <h3 className="text-base font-bold text-white flex items-center gap-2">
                <ShoppingBag className="w-4 h-4 text-emerald-400" />
                <span>Your Shopping Cart ({cartItemCount} items)</span>
              </h3>
              <button
                onClick={() => setIsCartOpen(false)}
                className="p-1 rounded-lg text-slate-400 hover:text-white"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="space-y-3 max-h-[300px] overflow-y-auto pr-1">
              {Object.keys(cart).length === 0 ? (
                <p className="text-xs text-slate-500 text-center py-8">Your cart is empty.</p>
              ) : (
                Object.entries(cart).map(([id, qty]) => {
                  const p = PRODUCTS.find((item) => item.id === id);
                  if (!p) return null;
                  return (
                    <div
                      key={id}
                      className="p-3 rounded-lg bg-slate-900 border border-slate-800 flex items-center justify-between"
                    >
                      <div>
                        <div className="font-semibold text-xs text-white">{p.title}</div>
                        <div className="text-[11px] text-emerald-400 font-bold">
                          ${(p.price * qty).toFixed(2)}
                        </div>
                      </div>
                      <div className="flex items-center gap-2">
                        <button
                          onClick={() => handleUpdateQty(id, -1)}
                          className="w-6 h-6 rounded bg-slate-800 flex items-center justify-center text-slate-300"
                        >
                          <Minus className="w-3 h-3" />
                        </button>
                        <span className="text-xs font-mono font-bold px-1">{qty}</span>
                        <button
                          onClick={() => handleUpdateQty(id, 1)}
                          className="w-6 h-6 rounded bg-slate-800 flex items-center justify-center text-slate-300"
                        >
                          <Plus className="w-3 h-3" />
                        </button>
                      </div>
                    </div>
                  );
                })
              )}
            </div>
          </div>

          <div className="border-t border-slate-800 pt-4 space-y-3">
            <div className="flex items-center gap-2">
              <input
                type="text"
                placeholder="Discount code (try FORGE20)"
                value={coupon}
                onChange={(e) => setCoupon(e.target.value)}
                className="flex-1 bg-slate-900 border border-slate-800 text-xs px-3 py-1.5 rounded-lg text-slate-200"
              />
              <button
                onClick={applyCoupon}
                className="px-3 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-xs font-semibold text-slate-200"
              >
                Apply
              </button>
            </div>

            <div className="space-y-1 text-xs">
              <div className="flex justify-between text-slate-400">
                <span>Subtotal:</span>
                <span>${subtotal.toFixed(2)}</span>
              </div>
              {discountPercent > 0 && (
                <div className="flex justify-between text-emerald-400 font-semibold">
                  <span>Discount ({discountPercent}%):</span>
                  <span>-${discount.toFixed(2)}</span>
                </div>
              )}
              <div className="flex justify-between text-sm font-bold text-white pt-1 border-t border-slate-800">
                <span>Total:</span>
                <span>${total.toFixed(2)} USD</span>
              </div>
            </div>

            <button
              onClick={() => {
                alert('Order simulated successfully! Payment processed via ATX AppForge Mock Gateway.');
                setCart({});
                setIsCartOpen(false);
              }}
              disabled={Object.keys(cart).length === 0}
              className="w-full py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs shadow-lg shadow-emerald-500/20 disabled:opacity-50"
            >
              Checkout & Pay Now
            </button>
          </div>
        </div>
      )}
    </div>
  );
};
