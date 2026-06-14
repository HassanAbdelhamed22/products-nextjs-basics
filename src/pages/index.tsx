import Link from "next/link";
import { Sparkles } from "lucide-react";
import { brandFeatures } from "@/constants";

export default function Home() {
  return (
    <div className="flex flex-col items-center justify-center min-h-[calc(100vh-8rem)] px-4 sm:px-6 lg:px-8 py-12 relative overflow-hidden">
      <div className="text-center max-w-3xl space-y-6">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-semibold bg-indigo-50 dark:bg-indigo-950/50 text-indigo-600 dark:text-indigo-400 border border-indigo-200/50 dark:border-indigo-800/30 mb-2">
          <span className="p-1 rounded-full text-white flex items-center gap-2">
            <Sparkles className="w-6 h-6 text-indigo-500" /> Discover
            HassanMarket Deals
          </span>
        </div>

        <h1 className="text-4xl sm:text-6xl font-black tracking-tight text-zinc-900 dark:text-white">
          Your Premier Hub for{" "}
          <span className="bg-linear-to-r from-violet-600 via-indigo-600 to-cyan-500 bg-clip-text text-transparent">
            Trending Products
          </span>
        </h1>

        <p className="text-lg sm:text-xl text-zinc-600 dark:text-zinc-400 max-w-2xl mx-auto leading-relaxed">
          Browse a handpicked catalogue of premium smartphones, high-performance
          laptops, fragrances, and everyday essentials fetched statically in
          real-time.
        </p>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-4">
          <Link
            href="/products"
            className="w-full sm:w-auto px-8 py-3.5 text-base font-semibold text-white bg-indigo-600 hover:bg-indigo-500 active:scale-98 rounded-xl transition-all duration-200 shadow-lg shadow-indigo-500/20 hover:shadow-indigo-500/30 cursor-pointer"
          >
            Shop All Products
          </Link>
          <Link
            href="/about"
            className="w-full sm:w-auto px-8 py-3.5 text-base font-semibold text-zinc-700 dark:text-zinc-300 bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 hover:bg-zinc-50 dark:hover:bg-zinc-800/50 active:scale-98 rounded-xl transition-all duration-200 cursor-pointer"
          >
            Our Store Mission
          </Link>
        </div>
      </div>

      <div className="mt-20 grid grid-cols-1 md:grid-cols-3 gap-6 max-w-6xl w-full">
        {brandFeatures.map((feat, i) => (
          <div
            key={i}
            className="p-6 bg-white dark:bg-zinc-900 border border-zinc-200/50 dark:border-zinc-800/50 rounded-2xl shadow-sm hover:shadow-md hover:border-zinc-300 dark:hover:border-zinc-700 transition-all duration-200 flex flex-col gap-3 group"
          >
            <div className="p-3 bg-zinc-50 dark:bg-zinc-800/50 rounded-xl w-fit group-hover:scale-110 transition-transform duration-200">
              {feat.icon}
            </div>
            <h3 className="text-lg font-bold text-zinc-900 dark:text-white">
              {feat.title}
            </h3>
            <p className="text-sm text-zinc-600 dark:text-zinc-400 leading-relaxed">
              {feat.desc}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}
