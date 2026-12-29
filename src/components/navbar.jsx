import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { useShop } from '../Context/ShopContext';

export default function Navbar() {
  const { cartCount, user, isAuthenticated, logout } = useShop();
  const location = useLocation();

  const isActive = (path) => {
    if (path === '/') return location.pathname === '/';
    return location.pathname.startsWith(path);
  };

  return (
    <header className="sticky top-0 z-20 border-b border-slate-100 bg-white text-slate-900">
      <div className="mx-auto flex w-full max-w-[1440px] flex-col items-center justify-between gap-4 px-5 py-4 sm:px-8 lg:flex-row lg:px-12">
        <Link to="/" className="flex shrink-0 items-center gap-2" aria-label="Plants and Home homepage">
          <svg className="h-9 w-9 text-emerald-700" viewBox="0 0 32 32" fill="none" aria-hidden="true">
            <path d="M16 28V15" stroke="currentColor" strokeLinecap="round" strokeWidth="1.8" />
            <path d="M16 18C8.5 17 5 12 5 5c7-.2 12.5 3.2 12 11" fill="currentColor" fillOpacity=".22" stroke="currentColor" strokeLinejoin="round" strokeWidth="1.8" />
            <path d="M16 15C17 8 21.5 5 28 5c0 6.5-3 11-12 12" fill="currentColor" fillOpacity=".22" stroke="currentColor" strokeLinejoin="round" strokeWidth="1.8" />
          </svg>
          <span className="font-serif text-2xl font-semibold italic tracking-tight text-emerald-950">Shelfly</span>
        </Link>

        <nav className="flex flex-wrap items-center justify-center gap-x-7 gap-y-1 sm:gap-x-10" aria-label="Main navigation">
          <Link to="/" className={`py-2 text-sm font-semibold tracking-[0.12em] transition-colors ${location.pathname === '/' ? 'text-emerald-700' : 'text-slate-800 hover:text-emerald-700'}`}>Home</Link>
          <Link to="/products" className={`py-2 text-sm font-semibold tracking-[0.12em] transition-colors ${isActive('/products') ? 'text-emerald-700' : 'text-slate-800 hover:text-emerald-700'}`}>Shop</Link>
          <Link to="/about" className={`py-2 text-sm font-semibold tracking-[0.12em] transition-colors ${isActive('/about') && !location.hash ? 'text-emerald-700' : 'text-slate-800 hover:text-emerald-700'}`}>About</Link>
        </nav>

        <div className="flex flex-wrap items-center justify-center gap-2">
          {isAuthenticated && (
            <>
              <Link to="/wishlist" className="rounded-lg p-2 text-slate-700 transition-colors hover:bg-emerald-50 hover:text-emerald-800" aria-label="Wishlist" title="Wishlist">
                <svg className="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.7l-1.1-1.1a5.5 5.5 0 0 0-7.8 7.8l1.1 1.1L12 21l7.8-7.5 1.1-1.1a5.5 5.5 0 0 0-.1-7.8Z" />
                </svg>
              </Link>
              <Link to="/cart" className="relative rounded-lg p-2 text-slate-700 transition-colors hover:bg-emerald-50 hover:text-emerald-800" aria-label={`Cart${cartCount > 0 ? `, ${cartCount} items` : ''}`} title="Cart">
                <svg className="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M3 3h2l2.2 11.1a2 2 0 0 0 2 1.6h8.9a2 2 0 0 0 1.9-1.4L22 8H6" />
                  <circle cx="10" cy="20" r="1" />
                  <circle cx="18" cy="20" r="1" />
                </svg>
                {cartCount > 0 && <span className="absolute -right-1 -top-1 grid h-4 min-w-4 place-items-center rounded-full bg-emerald-600 px-1 text-[10px] font-bold text-white">{cartCount}</span>}
              </Link>
            </>
          )}

          {isAuthenticated ? (
            <>
              <span className="hidden text-sm font-medium text-slate-600 sm:inline">Hi, {user?.firstName || user?.username}</span>
              <button type="button" className="rounded-lg border border-slate-300 bg-white px-4 py-2 text-sm font-semibold text-slate-800 transition-colors hover:bg-slate-50" onClick={logout}>Logout</button>
            </>
          ) : (
            <>
              <Link to="/login" className="rounded-xl border border-slate-300 bg-white px-4 py-2 text-sm font-semibold text-slate-800 transition-colors hover:bg-slate-50">Sign In</Link>
              <Link to="/signup" className="rounded-xl bg-emerald-600 px-4 py-2 text-sm font-semibold text-white transition-colors hover:bg-emerald-700">Sign Up</Link>
            </>
          )}
        </div>
      </div>
    </header>
  );
}
