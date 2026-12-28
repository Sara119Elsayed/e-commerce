import React from 'react';
import Navbar from './components/navbar';
import Footer from './components/footer';
import { Outlet } from 'react-router-dom';
import { ShopProvider } from './Context/ShopContext';

function Layout() {
  return (
    <div className="flex min-h-screen flex-col bg-stone-50 text-slate-800">
      <Navbar />
      <main className="mx-auto w-full max-w-[1440px] flex-1 px-4 py-6 sm:px-8 lg:px-12">
        <Outlet />
      </main>
      <Footer />
    </div>
  );
}

export default function App() {
  return (
    <ShopProvider>
      <Layout />
    </ShopProvider>
  );
}
