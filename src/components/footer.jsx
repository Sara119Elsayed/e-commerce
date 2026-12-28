import React from 'react';
import { Link } from 'react-router-dom';

export default function Footer() {
  return (
    <footer className="mt-12 bg-emerald-950 text-emerald-50">
      <div className="mx-auto grid max-w-[1440px] gap-8 px-4 py-10 sm:grid-cols-2 sm:px-8 lg:grid-cols-4 lg:px-12">
        <div>
          <h4 className="mb-3 font-bold text-white">Shop</h4>
          <ul className="space-y-2 text-sm text-emerald-100/80">
            <li><Link className="hover:text-white" to="/products">All products</Link></li>
            <li><Link className="hover:text-white" to="/products">New arrivals</Link></li>
            <li><Link className="hover:text-white" to="/products">Best sellers</Link></li>
          </ul>
        </div>
        <div>
          <h4 className="mb-3 font-bold text-white">Support</h4>
          <ul className="space-y-2 text-sm text-emerald-100/80">
            <li><Link className="hover:text-white" to="/about">Help center</Link></li>
            <li><Link className="hover:text-white" to="/about">Shipping</Link></li>
            <li><Link className="hover:text-white" to="/about">Returns</Link></li>
          </ul>
        </div>
        <div>
          <h4 className="mb-3 font-bold text-white">Company</h4>
          <ul className="space-y-2 text-sm text-emerald-100/80">
            <li><Link className="hover:text-white" to="/about">About us</Link></li>
            <li><Link className="hover:text-white" to="/about">Careers</Link></li>
            <li><Link className="hover:text-white" to="/about">Contact</Link></li>
          </ul>
        </div>
        <div>
          <h4 className="mb-3 font-bold text-white">Shelfly</h4>
          <p className="text-sm leading-6 text-emerald-100/80">
            Everyday finds, thoughtfully brought together.
          </p>
        </div>
      </div>
      <div className="border-t border-white/10 px-4 py-4 text-center text-xs text-emerald-100/60">
        © {new Date().getFullYear()} Shelfly. All rights reserved.
      </div>
    </footer>
  );
}