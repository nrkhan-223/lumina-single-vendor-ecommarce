import { useParams, Link } from 'react-router-dom';
import { ProductCard } from '../../components/ProductCard';
import { useProductStore } from '../../stores/productStore';

export function CategoryPage() {
  const { category, subcategory } = useParams<{ category: string; subcategory?: string }>();
  const products = useProductStore((state) => state.products);

  const isAll = category === 'all' || !category;
  
  const currentCategoryProducts = isAll 
    ? products 
    : products.filter(p => p.category.toLowerCase() === (category || '').toLowerCase());

  const filteredProducts = subcategory 
    ? currentCategoryProducts.filter(p => p.subCategory.toLowerCase() === subcategory.toLowerCase())
    : currentCategoryProducts;

  const subcategories = Array.from(new Set(currentCategoryProducts.map(p => p.subCategory)));

  // Helper to determine active state for styling
  const isActiveCategory = (cat: string) => 
    (isAll && cat === 'all') || category === cat;

  return (
    <div className="bg-white dark:bg-zinc-950 transition-colors duration-300">
      {/* Editorial Header */}
      <div className="bg-zinc-50 dark:bg-zinc-900 border-b border-zinc-200 dark:border-zinc-800 transition-colors duration-300">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 md:py-10">
          <div className="max-w-3xl">
            <div className="flex items-center gap-2 text-xs font-bold tracking-[0.2em] uppercase text-zinc-400 mb-4">
              <Link to="/" className="hover:text-black dark:hover:text-white transition-colors">Home</Link>
              <span>/</span>
              <span className="text-black dark:text-white">{isAll ? 'Collection' : category}</span>
              {subcategory && (
                <>
                  <span>/</span>
                  <span className="text-black dark:text-white">{subcategory}</span>
                </>
              )}
            </div>
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-black tracking-tighter text-zinc-900 dark:text-white uppercase leading-[0.9]">
              {subcategory ? subcategory : isAll ? 'The Collection' : category}
            </h1>
            <p className="mt-4 text-base md:text-lg text-zinc-600 dark:text-zinc-400 max-w-xl leading-relaxed">
              {isAll 
                ? 'A curated selection of our finest objects, designed to bring intention and stillness to your daily rituals.' 
                : `Explore our meticulously crafted ${category} collection, featuring raw materials and uncompromising design.`}
            </p>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-16">
        <div className="flex flex-col md:flex-row gap-12 lg:gap-16">
          
          {/* Sticky Sidebar Navigation */}
          <aside className="w-full md:w-40 shrink-0 md:sticky md:top-28 self-start">
            <div className="mb-12">
              <h3 className="text-[10px] font-black tracking-[0.2em] uppercase text-zinc-400 mb-6">Categories</h3>
              <ul className="space-y-4">
                {['all', 'decor', 'kitchen', 'living'].map((cat) => (
                  <li key={cat}>
                    <Link 
                      to={`/category/${cat}`} 
                      className={`group flex items-center justify-between text-xs tracking-widest uppercase transition-all ${
                        isActiveCategory(cat) 
                          ? 'text-black dark:text-white font-black' 
                          : 'text-zinc-500 font-bold hover:text-black dark:hover:text-white'
                      }`}
                    >
                      <span>{cat === 'all' ? 'All Objects' : cat}</span>
                      {isActiveCategory(cat) && <span className="w-1.5 h-1.5 bg-black dark:bg-white rounded-full" />}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {!isAll && subcategories.length > 0 && (
              <div>
                <h3 className="text-[10px] font-black tracking-[0.2em] uppercase text-zinc-400 mb-6">Refine by</h3>
                <ul className="space-y-4">
                  <li>
                    <Link 
                      to={`/category/${category}`}
                      className={`text-xs tracking-widest uppercase transition-all ${
                        !subcategory ? 'text-black dark:text-white font-black' : 'text-zinc-500 font-bold hover:text-black dark:hover:text-white'
                      }`}
                    >
                      View All
                    </Link>
                  </li>
                  {subcategories.map(sub => (
                    <li key={sub}>
                      <Link 
                        to={`/category/${category}/${sub}`}
                        className={`text-xs tracking-widest uppercase transition-all ${
                          subcategory === sub ? 'text-black dark:text-white font-black' : 'text-zinc-500 font-bold hover:text-black dark:hover:text-white'
                        }`}
                      >
                        {sub}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </aside>

          {/* Product Grid */}
          <div className="flex-1">
            {/* Toolbar */}
            <div className="flex justify-between items-center mb-10 pb-4 border-b border-zinc-100 dark:border-zinc-800">
              <span className="text-xs font-bold tracking-widest text-zinc-500 uppercase">
                {filteredProducts.length} {filteredProducts.length === 1 ? 'Object' : 'Objects'}
              </span>
              <div className="flex items-center gap-4">
                <span className="text-xs font-bold tracking-widest text-zinc-400 uppercase hidden sm:inline-block">Sort by</span>
                <select className="text-xs font-bold tracking-widest text-zinc-900 dark:text-zinc-100 uppercase bg-transparent border border-zinc-200 dark:border-zinc-800 rounded-lg px-3 py-2 outline-none cursor-pointer focus:ring-2 focus:ring-black dark:focus:ring-white transition-colors">
                  <option className="bg-white dark:bg-zinc-900 text-zinc-900 dark:text-zinc-100" value="featured">Featured</option>
                  <option className="bg-white dark:bg-zinc-900 text-zinc-900 dark:text-zinc-100" value="price-asc">Price: Low to High</option>
                  <option className="bg-white dark:bg-zinc-900 text-zinc-900 dark:text-zinc-100" value="price-desc">Price: High to Low</option>
                </select>
              </div>
            </div>

            {filteredProducts.length === 0 ? (
              <div className="text-center py-32 rounded-3xl bg-zinc-50 dark:bg-zinc-900 border border-zinc-100 dark:border-zinc-800">
                <p className="text-zinc-500 font-medium">No products found in this selection.</p>
                <Link to="/category/all" className="inline-block mt-6 px-6 py-3 rounded-full text-xs font-bold tracking-widest uppercase bg-black dark:bg-white text-white dark:text-black hover:bg-zinc-800 dark:hover:bg-zinc-200 transition-colors">
                  Clear Filters
                </Link>
              </div>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-16">
                {filteredProducts.map(product => (
                  <ProductCard key={product.id} product={product} />
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
