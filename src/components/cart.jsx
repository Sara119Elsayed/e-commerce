import React from 'react'
import { Link } from 'react-router-dom'
import { useShop } from '../Context/ShopContext'

export default function Cart() {
  const { cart, cartTotal, updateQuantity, removeFromCart, clearCart } = useShop()

  if (!cart || cart.length === 0) {
    return (
      <section className="mx-auto flex min-h-[50vh] max-w-xl flex-col items-center justify-center rounded-2xl border border-slate-200 bg-white p-8 text-center shadow-sm">
        <span className="mb-4 text-5xl" aria-hidden="true">🛍️</span>
        <h1 className="text-2xl font-bold text-slate-900">Your cart is empty</h1>
        <p className="mt-2 text-slate-600">Browse our products and add items to your cart.</p>
        <Link to="/products" className="mt-6 rounded-lg bg-emerald-700 px-5 py-3 font-bold text-white transition-colors hover:bg-emerald-800">Shop products</Link>
      </section>
    )
  }

  return (
    <div className="space-y-6">
      <h1 className="text-3xl font-bold text-slate-900">Shopping cart <span className="text-lg font-medium text-slate-500">({cart.length})</span></h1>
      <div className="grid gap-6 lg:grid-cols-[minmax(0,1fr)_320px]">
        <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6">

          <div className="divide-y divide-slate-100">
            {cart.map((item) => (
              <div key={item.id} className="flex flex-col gap-4 py-4 first:pt-0 last:pb-0 sm:flex-row sm:items-center">
                <Link to={`/product/${item.id}`} className="h-24 w-24 shrink-0 overflow-hidden rounded-xl bg-stone-100">
                  <img className="h-full w-full object-cover" src={item.thumbnail || item.image} alt={item.title} />
                </Link>

                <div className="min-w-0 flex-1">
                  <Link to={`/product/${item.id}`} className="font-bold text-slate-900 hover:text-emerald-800">{item.title}</Link>
                  <div className="mt-1 text-sm capitalize text-slate-500">{item.category}</div>

                  <div className="mt-3 flex flex-wrap items-center gap-4">
                    <div className="flex items-center overflow-hidden rounded-lg border border-slate-200">
                      <button className="px-3 py-1.5 text-slate-700 hover:bg-slate-100" aria-label="Decrease quantity" onClick={() => updateQuantity(item.id, Number(item.quantity || 0) - 1)}>-</button>
                      <span className="min-w-10 px-2 text-center text-sm font-semibold">{item.quantity}</span>
                      <button className="px-3 py-1.5 text-slate-700 hover:bg-slate-100" aria-label="Increase quantity" onClick={() => updateQuantity(item.id, Number(item.quantity || 0) + 1)}>+</button>
                    </div>

                    <div className="font-bold text-slate-900">${(Number(item.price) * Number(item.quantity || 0)).toFixed(2)}</div>
                  </div>
                </div>

                <button className="self-start text-sm font-semibold text-rose-700 hover:text-rose-900 sm:self-center" onClick={() => removeFromCart(item.id)}>Remove</button>
              </div>
            ))}
          </div>
        </section>

        <aside className="h-fit rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6">
          <h2 className="mb-5 text-lg font-bold text-slate-900">Order summary</h2>
          <div className="flex items-center justify-between border-b border-slate-100 pb-4">
            <span className="text-slate-600">Subtotal</span>
            <strong className="text-slate-900">${Number(cartTotal || 0).toFixed(2)}</strong>
          </div>
          <p className="my-4 text-sm leading-6 text-slate-500">Taxes and shipping calculated at checkout.</p>

          <button className="w-full rounded-lg bg-emerald-700 px-4 py-3 font-bold text-white transition-colors hover:bg-emerald-800">Checkout</button>
          <button className="mt-2 w-full rounded-lg bg-slate-100 px-4 py-2.5 font-semibold text-slate-700 transition-colors hover:bg-slate-200" onClick={() => clearCart()}>Clear cart</button>
        </aside>
      </div>
    </div>
  )
}
