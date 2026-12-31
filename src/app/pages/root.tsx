/**
 * ROOT LAYOUT
 * 
 * This is the main layout component that wraps all pages.
 * It includes the header and footer that appear on every page.
 */

import { Suspense } from 'react';
import { Outlet } from 'react-router';
import { Header } from '../components/header';
import { Footer } from '../components/footer';
import { Loading } from '../components/loading';

export default function Root() {
  return (
    <div className="min-h-screen flex flex-col bg-gradient-to-b from-gray-50 via-white to-green-50">
      <Header />
      <main className="flex-1">
        <Suspense fallback={<Loading />}>
          <Outlet />
        </Suspense>
      </main>
      <Footer />
    </div>
  );
}
