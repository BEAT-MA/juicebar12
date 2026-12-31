/**
 * ROUTES CONFIGURATION
 *
 * This file defines all routes for the application.
 * Add new routes here if you want to create additional pages.
 *
 * Pages are lazy-loaded so each route is code-split into its own
 * chunk and the initial bundle stays small.
 */

import { lazy } from 'react';
import { createBrowserRouter } from 'react-router';
import Root from './pages/root';

const Home = lazy(() => import('./pages/home'));
const Shop = lazy(() => import('./pages/shop'));
const ProductDetail = lazy(() => import('./pages/product-detail'));
const CartPage = lazy(() => import('./pages/cart-page'));
const Checkout = lazy(() => import('./pages/checkout'));
const About = lazy(() => import('./pages/about'));
const Contact = lazy(() => import('./pages/contact'));
const Admin = lazy(() => import('./pages/admin'));
const NotFound = lazy(() => import('./pages/not-found'));

export const router = createBrowserRouter([
  {
    path: '/',
    Component: Root,
    children: [
      { index: true, Component: Home },
      { path: 'shop', Component: Shop },
      { path: 'product/:id', Component: ProductDetail },
      { path: 'cart', Component: CartPage },
      { path: 'checkout', Component: Checkout },
      { path: 'about', Component: About },
      { path: 'contact', Component: Contact },
      { path: 'admin', Component: Admin },
      { path: '*', Component: NotFound },
    ],
  },
]);
