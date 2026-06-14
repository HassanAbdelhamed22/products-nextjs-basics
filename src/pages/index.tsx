import Link from "next/link";
import { Sparkles } from "lucide-react";
import { brandFeatures } from "@/constants";
import { GetServerSideProps } from "next";
import { News } from "@/models/News";

interface HomeProps {
  news: News[];
}

export default function Home({ news }: HomeProps) {
  return (
    <div className="flex flex-col items-center justify-center min-h-[calc(100vh-8rem)] px-4 sm:px-6 lg:px-8 py-12 relative overflow-hidden">
      <div className="text-center max-w-3xl space-y-6">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-semibold bg-indigo-50 dark:bg-indigo-950/50 text-indigo-600 dark:text-indigo-400 border border-indigo-200/50 dark:border-indigo-800/30 mb-2">
          <span className="p-1 rounded-full text-white flex items-center gap-2">
            <Sparkles className="w-6 h-6 text-indigo-500" /> Discover
            HassanMarket Deals
          </span>
        </div>

        <h1 className="text-4xl sm:text-6xl font-black tracking-tight text-text-primary">
          Your Premier Hub for{" "}
          <span className="bg-linear-to-r from-violet-600 via-indigo-600 to-cyan-500 bg-clip-text text-transparent">
            Trending Products
          </span>
        </h1>

        <p className="text-lg sm:text-xl text-text-secondary max-w-2xl mx-auto leading-relaxed">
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
            className="w-full sm:w-auto px-8 py-3.5 text-base font-semibold text-text-secondary bg-surface-card border border-surface-border hover:bg-surface-hover active:scale-98 rounded-xl transition-all duration-200 cursor-pointer"
          >
            Our Store Mission
          </Link>
        </div>
      </div>

      <div className="mt-20 grid grid-cols-1 md:grid-cols-3 gap-6 max-w-6xl w-full">
        {brandFeatures.map((feat, i) => (
          <div
            key={i}
            className="p-6 bg-surface-card border border-surface-border rounded-2xl shadow-sm hover:shadow-md hover:border-surface-border-hover transition-all duration-200 flex flex-col gap-3 group"
          >
            <div className="p-3 bg-surface-input rounded-xl w-fit group-hover:scale-110 transition-transform duration-200">
              {feat.icon}
            </div>
            <h3 className="text-lg font-bold text-text-primary">
              {feat.title}
            </h3>
            <p className="text-sm text-text-secondary leading-relaxed">
              {feat.desc}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}

export const getServerSideProps: GetServerSideProps<HomeProps> = async () => {
  try {
    const res = await fetch("http://localhost:3000/api/news");
    const json = await res.json();
    const news = json.data || [];

    return {
      props: {
        news,
      },
    };
  } catch (error) {
    console.error("Error fetching news in getServerSideProps on Home page:", error);
    return {
      props: {
        news: [],
      },
    };
  }
};
