import { useEffect, useState } from 'react';
import ReactPaginate from 'react-paginate';
import { useStore } from '../store/useStore';
import { ProductCard } from '../components/ProductCard/ProductCard';
import { Skeleton } from '../components/Skeleton/Skeleton';
import './Home.scss';

const PaginationComponent = (ReactPaginate as any).default || ReactPaginate;

export const Home = () => {
  const [skip, setSkip] = useState(0);
  const [sortBy, setSortBy] = useState('title');
  const { products, fetchData, loading, error, searchQuery, setSearchQuery } = useStore();
  const limit = 12;

  // Эффект для загрузки данных с задержкой (Debounce)
  useEffect(() => {
    const delayDebounceFn = setTimeout(() => {
      fetchData(limit, skip, sortBy, searchQuery);
    }, 500);

    return () => clearTimeout(delayDebounceFn);
  }, [skip, sortBy, searchQuery, fetchData]);

  const handlePageChange = (selectedItem: { selected: number }) => {
    setSkip(selectedItem.selected * limit);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="home-page">
      <header className="home-header">
        <h1>Каталог товаров</h1>
        
        <div className="controls">
          <select value={sortBy} onChange={(e) => { setSortBy(e.target.value); setSkip(0); }}>
            <option value="title">По названию</option>
            <option value="price">По цене</option>
            <option value="stock">По наличию</option>
          </select>

          <input 
            type="text" 
            placeholder="Поиск товаров..." 
            value={searchQuery}
            onChange={(e) => { setSearchQuery(e.target.value); setSkip(0); }}
            className="search-input"
          />
        </div>
      </header>

      {error && <p className="error">{error}</p>}

      {loading ? (
        <div className="product-grid">
          {[...Array(limit)].map((_, i) => <Skeleton key={i} />)}
        </div>
      ) : (
        <div className="product-grid">
          {products.length > 0 ? (
            products.map((p) => <ProductCard key={p.id} product={p} />)
          ) : (
            <p>Товары не найдены</p>
          )}
        </div>
      )}

      {!error &&  (
        <PaginationComponent
          previousLabel={'<'}
          nextLabel={'>'}
          pageCount={Math.ceil(100 / limit)}
          onPageChange={handlePageChange}
          containerClassName={'pagination'}
          activeClassName={'active'}
        />
      )}
    </div>
  );
};

export default Home;