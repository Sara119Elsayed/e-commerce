import React from 'react';
import { useRouteError } from 'react-router-dom';

export default function ErrorPage() {
  const error = useRouteError();

  return (
    <div className="grid min-h-[60vh] place-items-center p-6">
      <div className="w-full max-w-xl rounded-2xl border border-slate-200 bg-white p-8 text-center shadow-sm sm:p-10">
        <h2 className="mb-3 text-2xl font-bold text-rose-700">Oops! Something went wrong</h2>
        <p className="mb-4 text-slate-600">
          {error?.statusText || error?.message || 'An unexpected error occurred'}
        </p>
        {error?.stack && <pre className="my-4 overflow-x-auto rounded-lg border border-slate-200 bg-slate-50 p-3 text-left text-xs text-slate-700">{error.stack}</pre>}
        <a href="/" className="inline-flex rounded-lg bg-emerald-700 px-4 py-3 font-bold text-white transition-colors hover:bg-emerald-800">
          Go back to home
        </a>
      </div>
    </div>
  );
}
