import React from 'react';

const benefits = [
  {
    title: 'Easy discovery',
    description: 'Find what you need quickly with simple search and category filters.',
  },
  {
    title: 'Thoughtful picks',
    description: 'Browse a curated-feeling collection of useful everyday products.',
  },
  {
    title: 'Smooth shopping',
    description: 'Keep favorites close and manage your cart in just a few clicks.',
  },
  {
    title: 'Simple by design',
    description: 'Clear product details make it easier to choose what works for you.',
  },
];

export default function AboutPage() {
  return (
    <div className="space-y-10">
      <section className="rounded-3xl bg-emerald-950 px-6 py-14 text-white sm:px-12 sm:py-20">
        <p className="mb-3 text-xs font-bold uppercase tracking-[0.16em] text-emerald-200">Our story</p>
        <h1 className="max-w-3xl text-4xl font-semibold leading-tight sm:text-5xl">
          Everyday shopping, made a little more thoughtful.
        </h1>
        <p className="mt-5 max-w-2xl text-lg leading-8 text-emerald-50/85">
          We&apos;re a small team focused on making it easier to discover products you&apos;ll love.
        </p>
      </section>

      <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8">
        <h2 className="text-2xl font-bold text-slate-900">Our mission</h2>
        <p className="mt-3 max-w-4xl leading-7 text-slate-600">
          We started this store with one goal: make it effortless to find what you need, at a price that feels fair. No clutter, no confusing checkout, no surprises at the end. Just products you&apos;re looking for, organized the way you&apos;d expect.
        </p>
      </section>

      <section id="plant-care" className="scroll-mt-28 rounded-2xl border border-emerald-100 bg-emerald-50/70 p-6 sm:p-8">
        <p className="mb-1 text-xs font-bold uppercase tracking-[0.14em] text-emerald-800">Care guide</p>
        <h2 className="text-2xl font-bold text-emerald-950">Plant care</h2>
        <p className="mt-3 max-w-4xl leading-7 text-emerald-950/75">
          Every plant has its own needs. Check its product details for light, watering, and placement guidance, and introduce new plants to your home gradually.
        </p>
      </section>

      <section className="grid gap-4 sm:grid-cols-3">
        {[
          ['10,000+', 'Products listed'],
          ['50,000+', 'Customers served'],
          ['4.8 / 5', 'Average rating'],
        ].map(([value, label]) => (
          <div key={label} className="rounded-2xl border border-emerald-100 bg-emerald-50/70 p-6">
            <p className="text-2xl font-extrabold text-emerald-900">{value}</p>
            <p className="mt-1 text-sm text-emerald-800/80">{label}</p>
          </div>
        ))}
      </section>

      <section className="space-y-5">
        <div>
          <p className="mb-1 text-xs font-bold uppercase tracking-[0.14em] text-emerald-800">The Shelfly difference</p>
          <h2 className="text-2xl font-bold text-slate-900">What you can expect</h2>
        </div>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {benefits.map((benefit) => (
            <article key={benefit.title} className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
              <h3 className="font-bold text-slate-900">{benefit.title}</h3>
              <p className="mt-2 text-sm leading-6 text-slate-600">{benefit.description}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="rounded-2xl border border-slate-200 bg-white p-6 sm:p-8">
        <h2 className="text-xl font-bold text-slate-900">A note from the team</h2>
        <p className="mt-3 max-w-4xl leading-7 text-slate-600">
          This demo storefront is built on the DummyJSON products API, showcasing product listings, search, category filtering, and a simple cart and login flow. It&apos;s a portfolio piece and a starting point—not a live store—but every interaction works like a real one.
        </p>
      </section>
    </div>
  );
}
