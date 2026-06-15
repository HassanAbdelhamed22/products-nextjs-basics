import Link from "next/link";
import { GetStaticProps } from "next";
import { Star, ArrowRight, ArrowLeft, Plus, Search, Filter, SlidersHorizontal } from "lucide-react";
import Image from "next/image";
import { Product } from "@/models/product";
import { useState, useMemo, useDeferredValue } from "react";
import { useSession } from "next-auth/react";

interface ProductsProps {
  products: Product[];
}

export default function Products({ products }: ProductsProps) {
  const { data: session } = useSession();
  const [searchQuery, setSearchQuery] = useState("");
  const deferredSearchQuery = useDeferredValue(searchQuery);
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [sortBy, setSortBy] = useState("default");

  const categories = useMemo(() => {
    return ["All", ...Array.from(new Set(products.map((p) => p.category)))];
  }, [products]);

  const filteredAndSortedProducts = useMemo(() => {
    let result = [...products];

    // 1. Search Query filter
    if (deferredSearchQuery.trim()) {
      const query = deferredSearchQuery.toLowerCase();
      result = result.filter(
        (p) =>
          p.title.toLowerCase().includes(query) ||
          p.description.toLowerCase().includes(query)
      );
    }

    // 2. Category filter
    if (selectedCategory !== "All") {
      result = result.filter((p) => p.category === selectedCategory);
    }

    // 3. Sort logic
    if (sortBy === "price-asc") {
      result.sort((a, b) => a.price - b.price);
    } else if (sortBy === "price-desc") {
      result.sort((a, b) => b.price - a.price);
    } else if (sortBy === "rating-desc") {
      result.sort((a, b) => b.rating - a.rating);
    }

    return result;
  }, [products, deferredSearchQuery, selectedCategory, sortBy]);

  const displayedProducts = useMemo(() => {
    if (!session) {
      return filteredAndSortedProducts.slice(0, 3);
    }
    return filteredAndSortedProducts;
  }, [filteredAndSortedProducts, session]);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 flex flex-col gap-10">
      <div className="text-center max-w-3xl mx-auto space-y-4">
        <h1 className="text-4xl font-extrabold tracking-tight text-text-primary sm:text-5xl">
          Explore Our{" "}
          <span className="block mt-1 bg-linear-to-r from-violet-600 to-indigo-600 bg-clip-text text-transparent">
            Product Showcase
          </span>
        </h1>
        <div className="flex flex-col items-center gap-3">
          <p className="text-text-secondary text-lg">
            All your favorite products in one place.
          </p>
          {session && (
            <Link
              href="/products/new"
              className="inline-flex items-center gap-2 px-5 py-2.5 mt-2 text-sm font-semibold text-white bg-indigo-600 hover:bg-indigo-500 rounded-xl transition-all shadow-md shadow-indigo-500/10 cursor-pointer"
            >
              <Plus className="w-4 h-4" />
              Add New Product
            </Link>
          )}
        </div>
      </div>

      <div className="flex flex-col md:flex-row gap-4 justify-between items-center bg-surface-card border border-surface-border p-4 rounded-2xl shadow-xs w-full">
        {/* Search */}
        <div className="relative w-full flex items-center">
          <Search className="w-4 h-4 text-text-secondary absolute left-3.5 pointer-events-none" />
          <input
            type="text"
            placeholder="Search products..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="pl-10 pr-4 py-2.5 bg-surface-input border border-surface-border rounded-xl text-text-primary focus:outline-none focus:ring-2 focus:ring-indigo-500/10 focus:border-indigo-500 transition-all text-sm w-full md:w-72"
          />
        </div>

        {/* Filter and Sort */}
        <div className="flex flex-col sm:flex-row gap-3 w-full md:w-auto">
          {/* Category Dropdown */}
          <div className="flex items-center gap-1.5 w-full sm:w-auto">
            <Filter className="w-4 h-4 text-text-secondary shrink-0" />
            <select
              value={selectedCategory}
              onChange={(e) => setSelectedCategory(e.target.value)}
              className="w-full sm:w-auto pl-3 pr-8 py-2.5 bg-surface-input border border-surface-border rounded-xl text-text-primary focus:outline-none focus:ring-2 focus:ring-indigo-500/10 focus:border-indigo-500 transition-all text-sm cursor-pointer outline-none"
            >
              {categories.map((cat) => (
                <option key={cat} value={cat} className="bg-surface-card text-text-primary">
                  {cat === "All"
                    ? "All Categories"
                    : cat.charAt(0).toUpperCase() + cat.slice(1)}
                </option>
              ))}
            </select>
          </div>

          {/* Sort Dropdown */}
          <div className="flex items-center gap-1.5 w-full sm:w-auto">
            <SlidersHorizontal className="w-4 h-4 text-text-secondary shrink-0" />
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              className="w-full sm:w-auto pl-3 pr-8 py-2.5 bg-surface-input border border-surface-border rounded-xl text-text-primary focus:outline-none focus:ring-2 focus:ring-indigo-500/10 focus:border-indigo-500 transition-all text-sm cursor-pointer outline-none"
            >
              <option value="default" className="bg-surface-card text-text-primary">Sort by: Default</option>
              <option value="price-asc" className="bg-surface-card text-text-primary">Price: Low to High</option>
              <option value="price-desc" className="bg-surface-card text-text-primary">Price: High to Low</option>
              <option value="rating-desc" className="bg-surface-card text-text-primary">Rating: Top Rated</option>
            </select>
          </div>
        </div>
      </div>

      <div 
        className={`grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 transition-opacity duration-200 ${
          searchQuery !== deferredSearchQuery ? "opacity-50 pointer-events-none" : "opacity-100"
        }`}
      >
        {displayedProducts.length > 0 ? (
          displayedProducts.map((prod) => (
            <div
              key={prod._id}
              className="group flex flex-col justify-between overflow-hidden bg-surface-card border border-surface-border rounded-2xl shadow-sm hover:shadow-lg hover:border-surface-border-hover transition-all duration-200"
            >
              <div className="relative aspect-video w-full bg-surface-muted overflow-hidden border-b border-surface-border">
                <Image
                  src={prod.thumbnail}
                  alt={prod.title}
                  fill
                  className="object-cover group-hover:scale-105 transition-transform duration-300"
                />
                <span className="absolute top-3 right-3 text-xs font-semibold px-2.5 py-1 rounded-md bg-surface-card/90 text-text-primary shadow-sm backdrop-blur-sm uppercase tracking-wider">
                  {prod.category}
                </span>
              </div>

              <div className="p-6 grow flex flex-col justify-between">
                <div>
                  <div className="flex justify-between items-center mb-3">
                    <span className="text-lg font-bold text-text-primary">
                      ${prod.price.toFixed(2)}
                    </span>

                    <div className="flex items-center gap-1 text-amber-500 font-semibold text-xs">
                      <Star className="w-4 h-4 fill-current" />
                      <span>{prod.rating.toFixed(1)}</span>
                    </div>
                  </div>

                  <h3 className="text-xl font-bold text-text-primary group-hover:text-indigo-600 dark:group-hover:text-indigo-400 transition-colors duration-200 line-clamp-1">
                    {prod.title}
                  </h3>
                  <p className="mt-2 text-sm text-text-secondary leading-relaxed line-clamp-2">
                    {prod.description}
                  </p>
                </div>

                <div className="mt-6 pt-4 border-t border-surface-border">
                  <Link
                    href={`/products/${prod._id}`}
                    className="inline-flex items-center gap-1 text-sm font-semibold text-indigo-600 dark:text-indigo-400 group-hover:gap-2 transition-all duration-200"
                  >
                    View Details
                    <ArrowRight className="w-4 h-4" strokeWidth={2.5} />
                  </Link>
                </div>
              </div>
            </div>
          ))
        ) : (
          <div className="flex items-center justify-center text-center text-zinc-600 dark:text-zinc-400">
            <p className="text-lg font-medium">No Products Found...</p>
          </div>
        )}
      </div>
    </div>
  );
}

export const getStaticProps: GetStaticProps<ProductsProps> = async () => {
  try {
    const res = await fetch("http://localhost:3000/api/products");
    const data = await res.json();
    const products: Product[] = data.data || [];

    return {
      props: {
        products,
      },
      revalidate: 10,
    };
  } catch (error) {
    console.error("Error fetching products inside getStaticProps:", error);
    return {
      props: {
        products: [],
      },
    };
  }
};
