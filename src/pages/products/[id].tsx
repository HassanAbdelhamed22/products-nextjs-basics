import { useRouter } from "next/router";
import Link from "next/link";
import { GetStaticPaths, GetStaticProps } from "next";
import { ArrowLeft, Star } from "lucide-react";
import Image from "next/image";
import { ProductDetails } from "@/models/Product";

interface ProductProps {
  product: ProductDetails | null;
}

export default function Product({ product }: ProductProps) {
  if (!product || product._id === undefined) {
    return (
      <div className="max-w-4xl mx-auto px-4 py-24 text-center">
        <p className="text-red-500 font-semibold text-lg">Product not found</p>
        <Link
          href="/products"
          className="mt-4 inline-flex text-indigo-600 font-medium hover:underline"
        >
          Back to products catalog
        </Link>
      </div>
    );
  }

  const originalPrice = product.discountPercentage
    ? product.price / (1 - product.discountPercentage / 100)
    : product.price;

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-16 w-full flex flex-col gap-6">
      <div>
        <Link
          href="/products"
          className="inline-flex items-center gap-2 text-sm font-semibold text-zinc-600 dark:text-zinc-400 hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors"
        >
          <ArrowLeft className="w-4 h-4" strokeWidth={2.5} />
          Back to products
        </Link>
      </div>

      <div className="bg-white dark:bg-zinc-900 border border-zinc-200/50 dark:border-zinc-800/50 rounded-3xl overflow-hidden shadow-sm flex flex-col md:flex-row">
        <div className="md:w-1/2 aspect-square md:aspect-auto bg-zinc-100 dark:bg-zinc-800 border-b md:border-b-0 md:border-r border-zinc-200/50 dark:border-zinc-800/50 overflow-hidden relative min-h-75">
          <Image
            src={product.thumbnail}
            alt={product.title}
            fill
            className="object-cover"
          />
          {product.discountPercentage && (
            <span className="absolute top-4 left-4 bg-red-500 text-white text-xs font-black px-2.5 py-1 rounded-md shadow-sm">
              -{Math.round(product.discountPercentage)}% OFF
            </span>
          )}
        </div>

        <div className="md:w-1/2 p-8 sm:p-12 flex flex-col justify-between gap-6">
          <div className="space-y-4">
            <div className="flex justify-between items-center">
              <span className="text-xs font-bold text-indigo-600 dark:text-indigo-400 uppercase tracking-widest">
                {product.brand || product.category}
              </span>

              <div className="flex items-center gap-1 text-amber-500 font-semibold text-xs">
                <Star className="w-4 h-4 fill-current" />
                <span>{product.rating.toFixed(1)} / 5.0</span>
              </div>
            </div>

            <h1 className="text-3xl font-extrabold text-zinc-900 dark:text-white capitalize">
              {product.title}
            </h1>

            <p className="text-sm text-zinc-600 dark:text-zinc-400 leading-relaxed">
              {product.description}
            </p>

            <div className="flex items-baseline gap-2 pt-2">
              <span className="text-2xl font-black text-zinc-900 dark:text-white">
                ${product.price.toFixed(2)}
              </span>
              {product.discountPercentage && (
                <span className="text-sm text-zinc-400 line-through">
                  ${originalPrice.toFixed(2)}
                </span>
              )}
            </div>
          </div>

          <div className="h-px bg-zinc-100 dark:bg-zinc-800 w-full" />

          <div className="flex flex-col gap-4">
            <div className="flex justify-between items-center text-xs text-zinc-500">
              <span>
                Status:{" "}
                <span className="font-semibold text-emerald-600 dark:text-emerald-400">
                  In Stock
                </span>
              </span>
              <span>
                Availability:{" "}
                <span className="font-semibold text-zinc-800 dark:text-zinc-200">
                  {product.stock || 20} items left
                </span>
              </span>
            </div>

            <button className="w-full py-3.5 px-4 text-center text-sm font-semibold text-white bg-indigo-600 hover:bg-indigo-500 rounded-xl transition-all duration-200 shadow-md shadow-indigo-500/10 cursor-pointer">
              Add to Shopping Cart
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

// Dynamic SSG
export const getStaticPaths: GetStaticPaths = async () => {
  try {
    const res = await fetch(
      "https://dummyjson.com/products/search?q=sport&limit=9",
    );
    const data = await res.json();
    const products = data.products || [];

    const paths = products.map((prod: any) => ({
      params: { id: String(prod.id) },
    }));

    return {
      paths,
      fallback: "blocking",
    };
  } catch (error) {
    console.error("Error generating static paths:", error);
    return {
      paths: [],
      fallback: "blocking",
    };
  }
};

// ISR
export const getStaticProps: GetStaticProps<ProductProps> = async ({
  params,
}) => {
  try {
    const id = params?.id;
    const res = await fetch(`https://dummyjson.com/products/${id}`);

    if (!res.ok) {
      return {
        props: { product: null },
      };
    }

    const product: ProductDetails = await res.json();

    return {
      props: {
        product,
      },
      revalidate: 60,
    };
  } catch (error) {
    console.error("Error fetching product inside getStaticProps:", error);
    return {
      props: {
        product: null,
      },
    };
  }
};
