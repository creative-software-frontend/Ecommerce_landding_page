import { useEffect } from 'react';
import { BrowserRouter, Navigate, Route, Routes, useLocation } from 'react-router-dom';
import Home from './pages/Home';
import LingLongDetails from './pages/LingLongDetails';
import JingsengDetails from './pages/JingsengDetails';
import UltraHotDetails from './pages/UltraHotDetails';
import ProductDetails from './pages/ProductDetails';

function ScrollToTop() {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

  return null;
}

function App() {
  return (
    <BrowserRouter>
      <ScrollToTop />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/products/ling-long" element={<LingLongDetails />} />
        <Route path="/products/jingseng-plus" element={<JingsengDetails />} />
        <Route path="/products/ultra-hot" element={<UltraHotDetails />} />
        <Route path="/product/jingseng-plus" element={<Navigate to="/products/jingseng-plus" replace />} />
        <Route path="/product/:id" element={<ProductDetails />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
