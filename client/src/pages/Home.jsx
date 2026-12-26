import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { API_URL } from '../config';
import { PRODUCTS } from '../data/products';

function getProductRoute(productId) {
  if (productId === 'ling-long') return '/products/ling-long';
  if (productId === 'jingseng-plus') return '/products/jingseng-plus';
  if (productId === 'ultra-hot') return '/products/ultra-hot';
  return `/product/${productId}`;
}

function Home() {
  const hasConfiguredApi = Boolean(import.meta.env.VITE_API_URL);
  const isRemoteHost =
    typeof window !== 'undefined' &&
    window.location.hostname !== 'localhost' &&
    window.location.hostname !== '127.0.0.1';
  const shouldFetchApi = hasConfiguredApi || isRemoteHost;

  const [products, setProducts] = useState(shouldFetchApi ? [] : PRODUCTS);
  const [loading, setLoading] = useState(shouldFetchApi);
  const [error, setError] = useState('');

  useEffect(() => {
    if (!shouldFetchApi) {
      return;
    }

    const fetchProducts = async () => {
      try {
        const response = await fetch(`${API_URL}/api/products`);
        const contentType = response.headers.get('content-type') || '';
        if (!response.ok || !contentType.includes('application/json')) {
          throw new Error('Failed to fetch products');
        }
        const data = await response.json();
        setProducts(Array.isArray(data) ? data : PRODUCTS);
      } catch {
        setProducts(PRODUCTS);
        setError('');
      } finally {
        setLoading(false);
      }
    };

    fetchProducts();
  }, [shouldFetchApi]);

  return (
    <div className="min-h-screen bg-[#0a0a0a] text-white flex flex-col items-center px-4 sm:px-6 pt-6 pb-14">
      {/* Top Header */}
      <header className="flex flex-col items-center text-center mb-8 sm:mb-9">
        <img
          src="/images/logo.png"
          alt="Power Zenox Logo"
          className="w-24 h-24 sm:w-28 sm:h-28 rounded-full border-2 border-amber-500/75 object-cover mb-3 shadow-[0_0_24px_rgba(245,158,11,0.18)]"
        />
        <h1 className="text-[22px] sm:text-[28px] font-bold text-white tracking-tight leading-snug mb-2">
          Welcome to Power Zenox
        </h1>
        <span className="bg-[#143883] text-white text-[11px] sm:text-xs font-semibold px-2 py-0.5 rounded-[2px] inline-block leading-tight">
          Explore our premium products
        </span>
      </header>

      {/* Product Grid */}
      <main className="w-full max-w-[780px]">
        {loading && (
          <p className="text-center text-neutral-400 text-sm">Loading products...</p>
        )}

        {error && (
          <p className="text-center text-red-400 text-sm">{error}</p>
        )}

        {!loading && !error && (
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-5 mx-auto">
            {products.map((product) => {
              const route = getProductRoute(product.id);
              return (
                <article
                  key={product.id}
                  className="bg-[#181818] rounded-[14px] overflow-hidden border border-white/[0.04] transition-transform duration-200 hover:-translate-y-0.5"
                >
                  <Link to={route} className="block">
                    <img
                      src={product.image}
                      alt={product.name}
                      className="w-full aspect-[4/3] object-cover object-center"
                    />
                  </Link>
                  <div className="px-4 pt-3.5 pb-4 text-center bg-[#181818]">
                    <h2 className="text-[15px] sm:text-base font-bold text-white leading-snug mb-1.5">
                      <Link to={route} className="hover:text-neutral-200 transition-colors">
                        {product.name}
                      </Link>
                    </h2>
                    <Link
                      to={route}
                      className="text-[#e10b22] text-sm font-semibold inline-block hover:underline"
                    >
                      বিস্তারিত &gt;
                    </Link>
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </main>
    </div>
  );
}

export default Home;
