import { useState, useEffect } from 'react';
import { BrowserRouter, Routes, Route, useLocation } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import Header from './components/layout/Header';
import Footer from './components/layout/Footer';
import MobileNav from './components/layout/MobileNav';
import LoadingScreen from './components/ui/LoadingScreen';
import CustomCursor from './components/ui/CustomCursor';
import HomePage from './pages/HomePage';
import CatalogPage from './pages/CatalogPage';
import ProductPage from './pages/ProductPage';
import SalePage from './pages/SalePage';
import ReviewsPage from './pages/ReviewsPage';
import ContactsPage from './pages/ContactsPage';
import FAQPage from './pages/FAQPage';
import NotFoundPage from './pages/NotFoundPage';

function PageWrapper({ children }: { children: React.ReactNode }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -8 }}
      transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.div>
  );
}

function AppRoutes() {
  const location = useLocation();

  return (
    <AnimatePresence mode="wait">
      <Routes location={location} key={location.pathname}>
        <Route path="/" element={<PageWrapper><HomePage /></PageWrapper>} />
        <Route path="/catalog" element={<PageWrapper><CatalogPage /></PageWrapper>} />
        <Route path="/catalog/:id" element={<PageWrapper><ProductPage /></PageWrapper>} />
        <Route path="/sale" element={<PageWrapper><SalePage /></PageWrapper>} />
        <Route path="/reviews" element={<PageWrapper><ReviewsPage /></PageWrapper>} />
        <Route path="/contacts" element={<PageWrapper><ContactsPage /></PageWrapper>} />
        <Route path="/faq" element={<PageWrapper><FAQPage /></PageWrapper>} />
        <Route path="*" element={<PageWrapper><NotFoundPage /></PageWrapper>} />
      </Routes>
    </AnimatePresence>
  );
}

export default function App() {
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    // Preload first product image for hero
    const img = new Image();
    img.src = 'https://basket-12.wbbasket.ru/vol1795/part179547/179547019/images/big/1.webp';
  }, []);

  return (
    <>
      <AnimatePresence>
        {isLoading && (
          <LoadingScreen onComplete={() => setIsLoading(false)} />
        )}
      </AnimatePresence>

      {!isLoading && (
        <BrowserRouter>
          <CustomCursor />
          <div className="flex flex-col min-h-screen">
            <Header />
            <main className="flex-1 pb-16 lg:pb-0">
              <AppRoutes />
            </main>
            <Footer />
          </div>
          <MobileNav />
        </BrowserRouter>
      )}
    </>
  );
}
