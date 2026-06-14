import Link from "next/link";
import { GetStaticProps } from "next";
import { Star, ArrowRight } from "lucide-react";
import Image from "next/image";

export interface Product {
  id: number;
  title: string;
  price: number;
  description: string;
  thumbnail: string;
  category: string;
  rating: number;
}

interface ProductsProps {
  products: Product[];
}

export default function Products({ products }: ProductsProps) {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 flex flex-col gap-12">
      <div className="text-center max-w-3xl mx-auto space-y-4">
        <h1 className="text-4xl font-extrabold tracking-tight text-zinc-900 dark:text-white sm:text-5xl">
          Explore Our{" "}
          <span className="block mt-1 bg-linear-to-r from-violet-600 to-indigo-600 bg-clip-text text-transparent">
            Product Showcase
          </span>
        </h1>
        <div className="flex flex-col items-center gap-3">
          <p className="text-zinc-600 dark:text-zinc-400 text-lg">
            All your favorite products in one place.
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
        {products.map((prod) => (
          <div
            key={prod.id}
            className="group flex flex-col justify-between overflow-hidden bg-white dark:bg-zinc-900 border border-zinc-200/50 dark:border-zinc-800/50 rounded-2xl shadow-sm hover:shadow-lg hover:border-zinc-300 dark:hover:border-zinc-700 transition-all duration-200"
          >
            <div className="relative aspect-video w-full bg-zinc-100 dark:bg-zinc-800 overflow-hidden border-b border-zinc-200/50 dark:border-zinc-800/50">
              <Image
                src={prod.thumbnail}
                alt={prod.title}
                fill
                className="object-cover group-hover:scale-105 transition-transform duration-300"
              />
              <span className="absolute top-3 right-3 text-xs font-semibold px-2.5 py-1 rounded-md bg-white/90 dark:bg-zinc-900/90 text-zinc-800 dark:text-zinc-200 shadow-sm backdrop-blur-sm uppercase tracking-wider">
                {prod.category}
              </span>
            </div>

            <div className="p-6 grow flex flex-col justify-between">
              <div>
                <div className="flex justify-between items-center mb-3">
                  <span className="text-lg font-bold text-zinc-900 dark:text-white">
                    ${prod.price.toFixed(2)}
                  </span>
                  
                  <div className="flex items-center gap-1 text-amber-500 font-semibold text-xs">
                    <Star className="w-4 h-4 fill-current" />
                    <span>{prod.rating.toFixed(1)}</span>
                  </div>
                </div>

                <h3 className="text-xl font-bold text-zinc-900 dark:text-white group-hover:text-indigo-600 dark:group-hover:text-indigo-400 transition-colors duration-200 line-clamp-1">
                  {prod.title}
                </h3>
                <p className="mt-2 text-sm text-zinc-600 dark:text-zinc-400 leading-relaxed line-clamp-2">
                  {prod.description}
                </p>
              </div>

              <div className="mt-6 pt-4 border-t border-zinc-100 dark:border-zinc-800">
                <Link
                  href={`/products/${prod.id}`}
                  className="inline-flex items-center gap-1 text-sm font-semibold text-indigo-600 dark:text-indigo-400 group-hover:gap-2 transition-all duration-200"
                >
                  View Details
                  <ArrowRight className="w-4 h-4" strokeWidth={2.5} />
                </Link>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export const getStaticProps: GetStaticProps<ProductsProps> = async () => {
  try {
    const res = await fetch("https://dummyjson.com/products/search?q=sport&limit=9");
    const data = await res.json();
    
    const products: Product[] = (data.products || []); 

    return {
      props: {
        products,
      },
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


