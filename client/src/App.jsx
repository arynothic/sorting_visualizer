import { Suspense, lazy } from 'react';
import { Routes, Route, useLocation } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import Navbar from './components/Navbar.jsx';

// Lazy-load route pages to keep the initial bundle small.
const Home = lazy(() => import('./pages/Home.jsx'));
const Compare = lazy(() => import('./pages/Compare.jsx'));
const History = lazy(() => import('./pages/History.jsx'));

// Shared page-transition wrapper.
function Page({ children }) {
  return (
    <motion.main
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -12 }}
      transition={{ duration: 0.25, ease: 'easeOut' }}
      className="mx-auto w-full max-w-7xl px-4 pb-16 sm:px-6 lg:px-8"
    >
      {children}
    </motion.main>
  );
}

export default function App() {
  const location = useLocation();
  return (
    <div className="flex min-h-full flex-col">
      <Navbar />
      <Suspense
        fallback={
          <div className="flex flex-1 items-center justify-center text-slate-400">
            Loading…
          </div>
        }
      >
        <AnimatePresence mode="wait">
          <Routes location={location} key={location.pathname}>
            <Route
              path="/"
              element={
                <Page>
                  <Home />
                </Page>
              }
            />
            <Route
              path="/compare"
              element={
                <Page>
                  <Compare />
                </Page>
              }
            />
            <Route
              path="/history"
              element={
                <Page>
                  <History />
                </Page>
              }
            />
            <Route
              path="*"
              element={
                <Page>
                  <div className="py-24 text-center">
                    <h1 className="text-4xl font-bold">404</h1>
                    <p className="mt-2 text-slate-400">Page not found.</p>
                  </div>
                </Page>
              }
            />
          </Routes>
        </AnimatePresence>
      </Suspense>
      <footer className="mt-auto border-t border-white/5 py-6 text-center text-xs text-slate-500">
        Sorting Algorithm Visualizer · Built with React, Express & Framer Motion
      </footer>
    </div>
  );
}
